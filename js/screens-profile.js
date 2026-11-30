/* SOEN 357 · Meal Planning Assistant V3 · The Vth Division
 * Code separated by responsibility; see README.md and docs/V3/ for provenance.
 */
"use strict";

function profile(){let p=S.profile;const h=`<section class="section-intro"><div class="eyebrow">MAKE IT YOURS</div><h2>Preferences & settings</h2><p>Personalize recipes and make the app comfortable to use. Changes are stored in this browser.</p></section><form id="profile"><div class="panel"><h2>Allergy filters</h2><p class="muted">Always check ingredient labels and packaging, especially if you have allergies.</p><fieldset><legend class="visuallyhidden">Allergy filters</legend><div class="chips">${ALLERGIES.map(a=>`<label class="chip"><input type="checkbox" name="allergy" value="${esc(a)}" ${p.allergies.includes(a)?'checked':''}>${esc(a)}</label>`).join("")}</div></fieldset></div><div class="panel"><h2>Planning preferences</h2><div class="field"><label for="ps">Default servings</label><select class="input" id="ps">${Array.from({length:12},(_,i)=>`<option value="${i+1}" ${i+1===p.servings?'selected':''}>${i+1}</option>`).join("")}</select></div><div class="field"><label for="pt">Maximum cooking time</label><select class="input" id="pt">${MAX_TIMES.map(n=>`<option value="${n}" ${n===p.maxTime?'selected':''}>${n==='Any'?'Any time':n+' min'}</option>`).join("")}</select></div><div class="field"><label for="px">Text size</label><select class="input" id="px">${[[1,"Standard"],[1.15,"Large"],[1.3,"Extra large"]].map(([n,t])=>`<option value="${n}" ${p.scale===n?'selected':''}>${t}</option>`).join("")}</select></div></div><button class="btn primary wide" type="submit">Save preferences</button></form><section class="panel settings-help"><div class="panel-titleline"><h2>Need a hand?</h2><span class="mini-pill">3-minute guide</span></div><p class="muted">Learn how to add ingredients, choose a meal and prepare your grocery list.</p><button class="btn secondary wide" id="profilehelp" type="button">View How It Works</button></section><hr><section class="panel"><h2>About your data</h2><p class="muted">Your pantry and preferences are saved in this browser. There is no account or cloud sync.</p></section>`;
  setView("Profile",h,()=>{$("#profilehelp").onclick=openHelp;$("#profile").onsubmit=e=>{e.preventDefault();p.allergies=$$('input[name="allergy"]:checked').map(x=>x.value);p.servings=Number($("#ps").value);p.maxTime=$("#pt").value==="Any"?"Any":Number($("#pt").value);p.scale=Number($("#px").value);persist();render();announce("Preferences saved");};});}

/* Optional orientation guide. Does not alter the 3 standard task flows or the Pantry start route. */
function helpPage(){
  const h=`<section class="guide-hero"><div class="eyebrow">GETTING STARTED</div><h2>Good meals, fewer extra groceries.</h2><p>Here's the simple routine behind Meal Planning Assistant.</p></section>
  <div class="guide-list" aria-label="How this app works">
    <section class="guide-step"><div class="guide-number">01</div><div><h3>Stock your pantry</h3><p>Add what you have, where it's stored, and an optional date. Items due within three days are marked <strong>Use soon</strong>.</p><button class="text-action" id="help-pantry">Go to Pantry →</button></div></section>
    <section class="guide-step"><div class="guide-number">02</div><div><h3>Choose a meal</h3><p>Browse recipe ideas based on pantry matches, use-soon ingredients, cooking time and selected allergy filters. Tap a recipe for details and adjust servings.</p><button class="text-action" id="help-meals">Explore Meals →</button></div></section>
    <section class="guide-step"><div class="guide-number">03</div><div><h3>Build a grocery list</h3><p>Select a recipe to add ingredients missing from your pantry. Edit the amounts, then mark items as purchased.</p><button class="text-action" id="help-grocery">Open Grocery →</button></div></section>
  </div>
  <section class="panel"><h2>What does “Use soon” mean?</h2><p>A reminder is shown when an item's listed date is today or within the next three days. It is <strong>not a food-safety decision</strong>. Follow labels, storage guidance and your own judgment.</p></section>
  <section class="panel"><h2>Your preferences</h2><p>Visit Profile to choose serving size, maximum cooking time, allergy exclusions and text size. Always double-check ingredient labels, especially for allergies.</p><button class="btn secondary wide" id="help-settings">Open Profile settings</button></section>
  <button class="btn primary wide" id="help-done">${'Continue planning'}</button>`;
  setView("How it works",h,()=>{
    $("#help-pantry").onclick=()=>go("#/pantry");
    $("#help-meals").onclick=()=>go("#/meals");
    $("#help-grocery").onclick=()=>go("#/grocery");
    $("#help-settings").onclick=()=>go("#/profile");
    $("#help-done").onclick=back;
  },{back:true});
}
