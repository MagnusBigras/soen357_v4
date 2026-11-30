/* SOEN 357 · Meal Planning Assistant V3 · The Vth Division
 * Code separated by responsibility; see README.md and docs/V3/ for provenance.
 */
"use strict";

const KEY = "soen357-v3-state";
const TEST_DATE_KEY = "soen357-v3-test-date";
function seed(){const today=getToday();return {v:3,nextId:10,pantry:[{id:1,name:"Rice",qty:500,unit:"g",loc:"Pantry",dtype:"None",date:""},{id:2,name:"Canned tomatoes",qty:1,unit:"can",loc:"Pantry",dtype:"Best before",date:toISO(addDays(today,40))},{id:3,name:"Olive oil",qty:100,unit:"ml",loc:"Pantry",dtype:"None",date:""}],profile:{allergies:["Peanuts"],servings:2,maxTime:30,scale:1},rejected:[],selected:[],deferred:[],grocery:[],gNext:1};}
const params = new URLSearchParams(location.search);
if(params.has("today")){const d=params.get("today");if(parseDate(d))sessionStorage.setItem(TEST_DATE_KEY,d);}
if(params.has("reset")){localStorage.removeItem(KEY);}
let S;try{S=JSON.parse(localStorage.getItem(KEY));}catch(e){S=null;}
if(!S||!Array.isArray(S.pantry)||!S.profile)S=seed();
S.rejected=Array.isArray(S.rejected)?S.rejected:[];S.selected=Array.isArray(S.selected)?S.selected:[];S.grocery=Array.isArray(S.grocery)?S.grocery:[];S.deferred=Array.isArray(S.deferred)?S.deferred:[];
function persist(){localStorage.setItem(KEY,JSON.stringify(S));}
persist();
if(params.has("reset")||params.has("today")){try{history.replaceState(null,"",location.pathname+(location.hash||"#/pantry"));}catch(e){/* local file URL restrictions: query flags remain harmless */}}
