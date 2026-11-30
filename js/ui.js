/* SOEN 357 · Meal Planning Assistant V3 · The Vth Division
 * Code separated by responsibility; see README.md and docs/V3/ for provenance.
 */
"use strict";

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
function openHelp(){if(current()!=="/help")helpReturn=location.hash||"#/pantry";go("#/help");}
function announce(msg,action){const el=$("#toast");clearTimeout(toastTimer);
  if(!action){el.innerHTML=`<div class="toast" role="status">${esc(msg)}</div>`;toastTimer=setTimeout(()=>el.innerHTML="",3900);return;}
  /* Toast with an action (e.g. Undo): stays longer and pauses while the button has keyboard focus. */
  el.innerHTML=`<div class="toast has-action" role="status"><span>${esc(msg)}</span><button type="button" class="toast-action" id="toast-action">${esc(action.label)}</button></div>`;
  const arm=()=>{clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.innerHTML="",8000);};arm();
  const b=$("#toast-action");b.onfocus=()=>clearTimeout(toastTimer);b.onblur=arm;
  b.onclick=()=>{b.onblur=null;clearTimeout(toastTimer);el.innerHTML="";action.onClick();};}
function setView(title,html,binder,opts={}){
  const isSub=opts.back;
  $("#header").innerHTML=`<div class="wrap header-layout">${isSub?`<button class="back" id="headerback" aria-label="Go back">← Back</button>`:""}<div class="brandmark" aria-hidden="true"><svg viewBox="0 0 48 48" width="32" height="32" fill="none"><path d="M24 41c-9-4-14-11-14-20 0-9 8-15 23-14 1 15-3 25-9 34Z" fill="#DFF0D7" stroke="#1B5E20" stroke-width="2.3"/><path d="M15 32c7-9 14-14 21-19M24 25l-8-4" stroke="#1B5E20" stroke-width="2.3" stroke-linecap="round"/></svg></div><div class="brand-block"><h1 class="brand-name">Meal Planning Assistant</h1><span class="brand-tagline">Plan with what you have</span></div><span class="page-context">${esc(title)}</span>${current()==="/help"?"":`<button type="button" class="help-shortcut" id="headhelp" aria-label="Open help and how it works" title="How it works">?</button>`}</div>`;
  $("#content").innerHTML=html;
  const route=current();const active=route.startsWith("/pantry")?"pantry":route.startsWith("/meals")?"meals":route.startsWith("/grocery")?"grocery":route.startsWith("/profile")?"profile":"";
  $("#tabs").innerHTML=`<div class="wrap">${[["pantry","▦","Pantry"],["meals","♨","Meals"],["grocery","☑","Grocery"],["profile","⚙","Profile"]].map(([id,icon,label])=>`<button class="tab" data-tab="${id}" ${active===id?'aria-current="page"':''}><span class="emoji" aria-hidden="true">${icon}</span>${label}</button>`).join("")}</div>`;
  $$('[data-tab]').forEach(b=>b.onclick=()=>tab(b.dataset.tab));
  if(isSub)$("#headerback").onclick=back;
  if($("#headhelp"))$("#headhelp").onclick=openHelp;
  if(pendingScrollTop)$("#main").scrollTop=0;
  pendingScrollTop=true;
  if(binder)binder();
}
