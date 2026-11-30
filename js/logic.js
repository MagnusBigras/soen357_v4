/* SOEN 357 · Meal Planning Assistant V3 · The Vth Division
 * Code separated by responsibility; see README.md and docs/V3/ for provenance.
 */
"use strict";

const esc = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const norm = s => String(s).trim().toLowerCase().replace(/\s+/g," ").replace(/(es|s)$/,'');
const round2 = n => Math.round(n*100)/100;
const fmtQ = n => round2(n).toString();
const qtyU = (q,u) => fmtQ(q)+" "+(u==="units"?(round2(q)===1?"unit":"units"):u);
const toISO = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const parseDate = s => {if(!/^\d{4}-\d{2}-\d{2}$/.test(s||"")) return null;const [y,m,d]=s.split("-").map(Number),z=new Date(y,m-1,d);return z.getFullYear()===y&&z.getMonth()===m-1&&z.getDate()===d?z:null;};
const addDays = (d,n) => {const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()+n);return x;};
const getToday = () => parseDate(sessionStorage.getItem(TEST_DATE_KEY)) || new Date();
const dateDiff = (d1,d2) => Math.round((new Date(d2.getFullYear(),d2.getMonth(),d2.getDate())-new Date(d1.getFullYear(),d1.getMonth(),d1.getDate()))/86400000);
const fmtD = d => d.toLocaleDateString("en-CA",{day:"numeric",month:"short",year:"numeric"});
const rel = n => n===0?"today":n===1?"tomorrow":n===-1?"yesterday":n>1?"in "+n+" days":Math.abs(n)+" days ago";
const status = (it) => {if(!it||it.dtype==="None"||!it.date) return null;const d=parseDate(it.date);if(!d)return null;const n=dateDiff(getToday(),d);return {kind:n<0?"past":n<=3?"soon":"later",n,d};};
const quantityValid = v => v!==""&&Number.isFinite(Number(String(v).replace(",",".")))&&Number(String(v).replace(",","."))>0&&Number(String(v).replace(",","."))<=1000;
const asQuantity = v => Number(String(v).replace(",","."));
function analyse(recipe){const f=S.profile.servings/recipe.servings;const lines=recipe.ing.map(([name,amount,unit])=>{const p=S.pantry.find(x=>norm(x.name)===norm(name));return {name,amount:round2(amount*f),unit,have:!!p,pantryItem:p};});const uses=lines.filter(x=>x.have),missing=lines.filter(x=>!x.have),soon=uses.filter(x=>status(x.pantryItem)?.kind==="soon");return {lines,uses,missing,soon};}
function allowed(recipe){return !S.rejected.includes(recipe.id)&&!recipe.allergens.some(a=>S.profile.allergies.includes(a))&&(S.profile.maxTime==="Any"||recipe.time<=Number(S.profile.maxTime));}
function suggestions(){return RECIPES.filter(allowed).map(recipe=>({recipe,a:analyse(recipe)})).sort((x,y)=>y.a.soon.length-x.a.soon.length||x.a.missing.length-y.a.missing.length||x.recipe.time-y.recipe.time);}
function shortReason(recipe,a){if(a.soon.length)return "Uses "+a.soon.map(x=>x.name).join(", ")+" marked Use soon";if(a.uses.length)return "Uses "+a.uses.map(x=>x.name).join(", ")+" already in your pantry";return a.missing.length+" ingredients needed; fits selected filters";}
/* F1: missing ingredients of a recipe that are not yet on the grocery list, and the single add routine shared by the selection dialog and the Grocery page button. */
function missingToAdd(recipe){return analyse(recipe).missing.filter(x=>!S.grocery.some(g=>norm(g.name)===norm(x.name)));}
function addMissingToGrocery(recipe,missing){for(const x of missing)S.grocery.push({id:S.gNext++,name:x.name,qty:x.amount,unit:x.unit,source:recipe.name,done:false});S.deferred=S.deferred.filter(id=>id!==recipe.id);persist();}
function deferMissing(recipe){if(!S.deferred.includes(recipe.id))S.deferred.push(recipe.id);persist();}
function groceryStep(unit){return unit==="g"||unit==="ml"?50:1;}
