---
name: 'Fill My Fridge'
subtitle: 'Requirements Engineering for a Meal-Planning App'
skills: [React Native, SQLite, SQL, Expo Router, TypeScript]
context: 'Class Project'
timeFrame: '14 Weeks'
dates: 'Sep - Dec 2024'
teamSize: '4 People'
role: 'Requirements Engineer & Developer'
thumbnail: '/assets/img/nutrition.jpg'
linkText: 'GitHub'
linkURL: 'https://github.com/yorker78/fill-my-fridge'
---

## Project Overview


![Phone mockup of the meal plan screen, listing planned meals by day|180](/assets/img/fmf_mealplan.png)

Fill My Fridge is a recipe storage, meal planning, and grocery list app that my team of four specified from scratch for MSOE's software requirements course. The product idea was mine, though another teammate had a similar one that was more focused on sharing recipes than on planning meals. For most of the semester the deliverables were the requirements themselves: a vision and scope document, a software requirements specification, use cases and business rules, a data dictionary, and a design document, with a working prototype built against them at the very end.

## Problem Statement


![Data flow diagram showing a user tracking nutrition, saving recipes, adding recipes to a meal plan, generating a grocery list, and tracking a pantry, and the data stores each process reads and writes](/assets/img/fmf_dfd.png)

The course was structured as a waterfall project, with every requirements artifact finished and approved before any code was written. We technically could have chosen an agile process instead, but then our first milestone would have had to go all the way to a working prototype and been graded as though we'd already been taught the entire course. The real goal was to describe the app well enough that someone who had never talked to us could build it.

## Process & Solution


![Exploded diagram of the recipe form, tilted to show each field component feeding its section and the finished recipe being saved to local storage|invert|240](/assets/img/fmf_recipe_form.png)

We started with elicitation, interviewing a professor acting as a stakeholder, for which I wrote the agenda, and building personas of the people who would use the app, including the private chef persona I wrote. From there, most of my work was on the data side of the specification. I built the data dictionary and the data diagrams, an entity relationship diagram, a logical data model, a data flow diagram, and a CRUD matrix, and I worked on revisions of the SRS and the design document. Writing requirements in a strict, templated format of "shall" statements was new to me, and so was module decomposition, which was a different way of looking at software architecture than anything I'd done before.

A lot of the design came out of that process rather than being planned up front. The clearest example came during the workshops on quality attributes, when our professor asked whether we thought safety was something we needed to consider for a recipe app. We said no, and he asked about allergies, which none of us had thought of. It went from there into our requirements, and by the time we decomposed the app into modules, it had its own allergen identifier and allergen database.

## Results


![Phone mockup of the add recipe form, with fields for the title, description, servings, ingredients, and instructions|180](/assets/img/fmf_recipe.png)

Our vision and scope document and SRS were both approved. For the prototype, we had about two weeks, and we chose React Native with Expo on the reasoning that it's still essentially React, so how hard could it be? I set up the app and built the recipe form, including the ingredient and tag fields. We started out storing everything in SQLite, but ran into an issue with it late enough that we switched to the browser's local storage just to have a working prototype. By the end, it could add and view recipes, but features like importing recipes from websites never got built.

## What Could Be Improved

We should have built the prototype as a web app. React Native turned out to be different enough from React that learning it ate into the only two weeks we had for implementation, even though we ended up running it in a browser anyway. A web app would have let us spend that time building more of what we'd spent the semester specifying.
