/* SOEN 357 · Meal Planning Assistant V3 · The Vth Division
 * Code separated by responsibility; see README.md and docs/V3/ for provenance.
 */
"use strict";

function mealCard(item){const {recipe:r,a}=item;const selected=S.selected.includes(r.id);return `<button class="mealcard" data-meal="${esc(r.id)}"><span class="top"><span class="name"><span aria-hidden="true">${({skillet:"🍳",pasta:"🍝",peanut:"🍜",soup:"🥣"})[r.id]||"🍽️"}</span> ${esc(r.name)}</span><span aria-hidden="true">›</span></span><span class="meta"><span>${r.time} min</span><span>${a.missing.length} missing</span><span>${r.difficulty}</span>${selected?'<span class="badge selected">Selected</span>':''}</span><span class="shopping-preview">${a.missing.length?"To buy: "+a.missing.map(x=>esc(x.name)).join(", "):"Pantry match for every ingredient (by name)"}</span><span class="reason"><b>Why suggested:</b> ${esc(shortReason(r,a))}</span></button>`;}
function meals(){const sug=suggestions();const opt=MAX_TIMES.map(n=>`<option ${S.profile.maxTime===n?'selected':''} value="${esc(n)}">${esc(n==="Any"?"Any time":n+" min")}</option>`).join("");const h=`<section class="section-intro"><div class="eyebrow">WHAT COULD YOU COOK?</div><h2>Find something good.</h2><p>Suggested using your pantry, ingredient dates, cooking time and dietary filters.</p></section><div class="panel filters-panel"><div class="panel-titleline"><strong>Plan your meal</strong><span class="muted">${sug.length} ${sug.length===1?'idea':'ideas'}</span></div><div class="field"><label for="mealserv">Servings</label><select class="input" id="mealserv">${Array.from({length:12},(_,i)=>`<option value="${i+1}" ${S.profile.servings===i+1?'selected':''}>${i+1} ${i===0?'serving':'servings'}</option>`).join("")}</select></div><div class="field"><label for="mealtime">Maximum preparation time</label><select class="input" id="mealtime">${opt}</select></div></div><button class="btn secondary wide" id="search">⌕ Search recipes</button><h2>Suggested for you</h2>${sug.length?`<div class="mealgrid">${sug.map(mealCard).join("")}</div>`:`<div class="panel"><p>No recipes match the selected filters. Change the maximum time or allergies to see more.</p></div>`}${S.rejected.length?`<button class="btn secondary wide" id="unreject">Show ${S.rejected.length} hidden suggestion(s)</button>`:""}`;
  setView("Meals",h,()=>{$("#mealserv").onchange=e=>{S.profile.servings=Number(e.target.value);persist();pendingScrollTop=false;render();};$("#mealtime").onchange=e=>{S.profile.maxTime=e.target.value==="Any"?"Any":Number(e.target.value);persist();pendingScrollTop=false;render();};$("#search").onclick=()=>go("#/meals/search");if($("#unreject"))$("#unreject").onclick=()=>{S.rejected=[];persist();render();};$$('[data-meal]').forEach(b=>b.onclick=()=>go("#/meals/recipe/"+b.dataset.meal));});}
function search(){const h=`<div class="field"><label for="query">Search by meal or ingredient</label><input class="input" id="query" value="${esc(query)}" autocomplete="off"></div><div id="searchresults"></div>`;
  setView("Search recipes",h,()=>{const inp=$("#query"),out=$("#searchresults");const update=()=>{query=inp.value;const q=norm(query);const found=RECIPES.filter(r=>!r.allergens.some(a=>S.profile.allergies.includes(a))&&(!q||norm(r.name).includes(q)||r.ing.some(([n])=>norm(n).includes(q))));out.innerHTML=found.length?`<div class="mealgrid">${found.map(r=>mealCard({recipe:r,a:analyse(r)})).join("")}</div>`:`<p class="muted">No matching recipes.</p>`;out.querySelectorAll('[data-meal]').forEach(b=>b.onclick=()=>go("#/meals/recipe/"+b.dataset.meal));};inp.oninput=update;update();},{back:true});}

/* F3: "Why this meal?" = one headline sentence + four short rows (time, allergy, items to purchase, already in pantry). Recommendation/calculation rules are unchanged. */
const joinList=l=>l.length>1?l.slice(0,-1).join(", ")+" and "+l[l.length-1]:l.join("");
function whyHeadline(r,a){const sel=S.profile.allergies,hit=r.allergens.filter(x=>sel.includes(x)),n=a.missing.length;
  const allergy=hit.length?"contains "+joinList(hit):sel.length?"free of "+joinList(sel):"no allergies selected";
  const buy=n?`only ${n} ingredient${n===1?'':'s'} to buy`:"nothing to buy";
  return `Ready in ${r.time} minutes, ${allergy}, and ${buy}.`;}
function whyRows(r,a){const sel=S.profile.allergies,hit=r.allergens.filter(x=>sel.includes(x));
  const row=(ico,title,text)=>`<li><div class="reason-ico" aria-hidden="true">${ico}</div><div><strong>${title}</strong><span>${text}</span></div></li>`;
  const time=S.profile.maxTime==="Any"?'No maximum cooking time is selected.':r.time<=S.profile.maxTime?'Within your '+S.profile.maxTime+'-minute limit.':'Longer than your '+S.profile.maxTime+'-minute preference; this recipe was opened via search.';
  const allergy=hit.length?'Contains '+esc(joinList(hit))+', which you marked as an allergy in Profile. Check before cooking.':sel.length?'No '+esc(sel.join(', '))+' allergen is listed for this recipe. Always verify ingredients and packaging.':'No allergies selected in Profile. Always verify ingredients and packaging.';
  const buy=a.missing.length?a.missing.map(x=>esc(x.name)).join(", ")+'.':'Nothing to buy. Every ingredient is in your pantry.';
  const have=a.uses.length?a.uses.map(x=>{const st=status(x.pantryItem);return esc(x.name)+(st?.kind==="soon"?` (Use soon: ${esc(x.pantryItem.dtype==="Personal reminder"?"Reminder":x.pantryItem.dtype)} ${esc(fmtD(st.d))})`:"");}).join(", ")+'. Matched by ingredient name, not quantity.':'None of the ingredients are in your pantry yet.';
  return row("◷",`Time taken: ${r.time} minutes`,time)+row("♡","Allergy filter",allergy)+row("☑","Items to purchase",buy)+row("▦","Already in your pantry",have);
}
function ingredientLines(a){return a.lines.map(x=>`<li><span class="q">${esc(x.name)} · <strong>${esc(qtyU(x.amount,x.unit))}</strong></span><span class="badge ${x.have?'have':'missing'}">${x.have?'✓ Have':'+ Missing'}</span></li>`).join("");}
function changeServings(next,focusId){if(next<1||next>12)return;S.profile.servings=next;persist();pendingScrollTop=false;render();const target=$("#"+focusId);if(target)target.focus();const live=$("#servlive");if(live)live.textContent=`Updated to ${next} serving${next===1?'':'s'}. Ingredient quantities recalculated.`;}
/* V2 selection-confirmation interaction, retained in V3.
 * Users can add missing groceries or choose Not now without losing the selection.
 */
function confirmMealSelection(recipe, analysis){
  const missing=missingToAdd(recipe);
  S.selected=[...new Set([...S.selected,recipe.id])];
  persist();
  if(!missing.length){go("#/grocery");announce("Meal selected. No new missing ingredients.");return;}
  const overlay=document.createElement('div');
  overlay.className='selection-overlay';
  overlay.innerHTML=`<div class="selection-dialog" role="dialog" aria-modal="true" aria-labelledby="grocery-confirm-title" aria-describedby="grocery-confirm-body"><div class="dialog-symbol" aria-hidden="true">✓</div><h2 id="grocery-confirm-title">Meal selected</h2><p id="grocery-confirm-body">Add ${missing.length} missing ingredient${missing.length===1?'':'s'} to your grocery list?</p><p class="muted">You can adjust quantities on the Grocery page.</p><div class="dialog-actions"><button type="button" class="btn secondary" id="not-now">Not now</button><button type="button" class="btn primary" id="add-missing">Add to grocery list</button></div></div>`;
  document.body.appendChild(overlay);
  const previousFocus=document.activeElement;
  const close=()=>{document.removeEventListener('keydown',onKey);overlay.remove();};
  const onKey=e=>{if(e.key==='Escape'){e.preventDefault();deferMissing(recipe);close();render();const selected=$('#select');if(selected)selected.focus();}};
  document.addEventListener('keydown',onKey);
  $('#not-now').onclick=()=>{deferMissing(recipe);close();render();announce('Meal selected. Grocery list unchanged.');};
  $('#add-missing').onclick=()=>{
    addMissingToGrocery(recipe,missing);
    close();go('#/grocery');announce(`${missing.length} missing ingredient${missing.length===1?'':'s'} added.`);
  };
  $('#add-missing').focus();
}
function details(id){const r=RECIPES.find(x=>x.id===id);if(!r)return setView("Recipe not found",'<button id="goMeals" class="btn primary">Back to Meals</button>',()=>$("#goMeals").onclick=()=>go("#/meals"),{back:true});const a=analyse(r),serv=S.profile.servings,selected=S.selected.includes(r.id);const head=`<button class="btn secondary detailback" id="backMeals">← Back to Meals</button><div class="detailhead"><div><div class="eyebrow">Recipe details</div><h2>${esc(r.name)}</h2><p class="muted">${r.time} min · ${esc(r.difficulty)}</p></div>${selected?'<span class="badge selected">✓ Selected</span>':''}</div>`;
  const servings=`<section class="panel servpanel" aria-labelledby="servtitle"><div class="eyebrow">Adjust your recipe</div><h2 id="servtitle">How many servings?</h2><div class="servrow"><button id="servminus" class="control" aria-label="Decrease servings" ${serv<=1?'disabled':''}>−</button><output id="servvalue" class="servnumber" aria-label="Number of servings">${serv} ${serv===1?'serving':'servings'}</output><button id="servplus" class="control" aria-label="Increase servings" ${serv>=12?'disabled':''}>＋</button></div><p class="servhelp">Tap + or − to change portions. The ingredient quantities below update automatically.</p><div id="servlive" class="applied" aria-live="polite" aria-atomic="true"></div></section>`;
  const rationale=`<section class="panel rationale" aria-labelledby="whytitle"><h2 id="whytitle">Why this meal?</h2><p class="lede">${esc(whyHeadline(r,a))}</p><ul class="reasons">${whyRows(r,a)}</ul></section>`;
  const other=`<div class="detail-grid"><section class="panel"><h2>Ingredients for ${serv} ${serv===1?'serving':'servings'}</h2><ul class="inglist" id="ingredients">${ingredientLines(a)}</ul></section><section class="panel"><h2>Preparation steps</h2><ol class="steps">${r.steps.map(x=>`<li>${esc(x)}</li>`).join("")}</ol></section></div>`;
  const actions=`<div class="btnrow"><button class="btn secondary" id="reject">Not this meal</button><button class="btn primary" id="select">${selected?'Selected — view grocery':'Select Meal'}</button></div>`;
  setView("Recipe",head+servings+rationale+other+actions,()=>{$("#backMeals").onclick=()=>go("#/meals");$("#servminus").onclick=()=>changeServings(serv-1,"servminus");$("#servplus").onclick=()=>changeServings(serv+1,"servplus");$("#reject").onclick=()=>{S.rejected=[...new Set([...S.rejected,r.id])];persist();go("#/meals");announce("Meal hidden. You can show it again on Meals.");};$("#select").onclick=()=>{if(selected){go("#/grocery");return;}confirmMealSelection(r,a);};},{back:true});}

