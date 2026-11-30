/* SOEN 357 · Meal Planning Assistant V3 · The Vth Division
 * Code separated by responsibility; see README.md and docs/V3/ for provenance.
 */
"use strict";

let query = "", pendingScrollTop=true, toastTimer, helpReturn="#/pantry";
function go(path){if(location.hash===path){render();return;}location.hash=path;}
function tab(name){go("#/"+name);}
function back(){const path=location.hash||"#/pantry";if(path==="#/help")return go(helpReturn);if(path.includes("/recipe/")||path.startsWith("#/meals/search"))return go("#/meals");if(path.startsWith("#/pantry/"))return go("#/pantry");return tab("pantry");}
function current(){return (location.hash||"#/pantry").slice(1);}
function render(){document.documentElement.style.setProperty("--scale",S.profile.scale||1);const p=current();if(p==="/pantry")return pantry();if(p==="/pantry/add")return ingredientForm(null);if(p.startsWith("/pantry/item/"))return ingredientForm(Number(p.split("/").pop()));if(p==="/meals")return meals();if(p==="/meals/search")return search();if(p.startsWith("/meals/recipe/"))return details(p.split("/").pop());if(p==="/grocery")return grocery();if(p==="/profile")return profile();if(p==="/help")return helpPage();go("#/pantry");}
window.addEventListener("hashchange",render);
