/* SOEN 357 · Meal Planning Assistant V3 · The Vth Division
 * Code separated by responsibility; see README.md and docs/V3/ for provenance.
 */
"use strict";

const UNITS = ["units","g","kg","ml","L","can","pack"];
const LOCATIONS = ["Fridge","Freezer","Pantry"];
const DATE_TYPES = ["None","Best before","Use by","Personal reminder"];
const ALLERGIES = ["Peanuts","Tree nuts","Milk","Eggs","Wheat","Soy"];
const MAX_TIMES = [15,30,45,60,"Any"];
const RECIPES = [
 {id:"skillet",name:"Zucchini and tomato rice skillet",time:25,servings:2,difficulty:"Easy",allergens:[],ing:[["Zucchini",2,"units"],["Rice",150,"g"],["Canned tomatoes",1,"can"],["Olive oil",15,"ml"]],steps:["Rinse the rice and slice the zucchini.","Heat the olive oil in a large pan and cook the zucchini for 4 minutes.","Add the rice, canned tomatoes and 300 ml water. Stir.","Cover and simmer for about 18 minutes, until rice is tender."]},
 {id:"pasta",name:"Vegetable pasta",time:20,servings:2,difficulty:"Easy",allergens:["Wheat"],ing:[["Pasta",200,"g"],["Zucchini",1,"units"],["Canned tomatoes",1,"can"],["Olive oil",15,"ml"]],steps:["Cook pasta in boiling salted water.","Dice zucchini and cook in olive oil for 5 minutes.","Add canned tomatoes and simmer for 5 minutes.","Drain pasta and toss with sauce."]},
 {id:"peanut",name:"Peanut noodle stir-fry",time:20,servings:2,difficulty:"Easy",allergens:["Peanuts","Soy","Wheat"],ing:[["Noodles",200,"g"],["Peanut butter",40,"g"],["Zucchini",1,"units"],["Soy sauce",20,"ml"]],steps:["Cook noodles.","Stir-fry zucchini.","Stir in peanut butter and soy sauce."]},
 {id:"soup",name:"Tomato rice soup",time:35,servings:2,difficulty:"Easy",allergens:[],ing:[["Rice",100,"g"],["Canned tomatoes",1,"can"],["Onion",1,"units"],["Vegetable stock",500,"ml"]],steps:["Dice onion and soften it for five minutes.","Add canned tomatoes, vegetable stock and rice.","Simmer for about 25 minutes."]}
];
