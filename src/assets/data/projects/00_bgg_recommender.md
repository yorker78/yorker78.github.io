---
name: 'Board Game Recommender'
subtitle: 'A Two-Tower Recommender in PyTorch, Running in the Browser'
highlight: '1.8x the liked games of a popularity baseline, from 18.9M ratings'
skills: [PyTorch, Python, NumPy, Polars, Scikit-Learn, PyTest, JavaScript, GitHub Actions, HTML, CSS, Claude Code]
context: 'Personal Project'
timeFrame: '1 Month'
dates: 'Oct - Nov 2026'
teamSize: 'Solo Project'
role: 'ML Engineer'
thumbnail: '/assets/img/bgg_gem.svg'
linkText: 'Demo'
linkURL: 'https://www.billyyork.com/bgg-recommender/'
---

A two-tower recommender for board games, trained in PyTorch on about 19 million BoardGameGeek ratings. You pick a few games you like and it recommends others, running entirely in your browser. The code and report are on [GitHub](https://github.com/yorker78/bgg-recommender).

## Project Overview

This is a board game recommendation system using a two-tower deep learning architecture to form the recommendations. I had previously attempted a simpler MLP based recommender for my graduate study on this topic, in [Traditional Recommenders](https://github.com/yorker78/traditional-recommenders), but during the course I sidetracked myself chasing down a memory leak in Polars and ran out of time. This project picks up where that one stopped, on the same data.

![Two-tower diagram: a user's rated games go through the user tower to an "ideal game" vector, every game goes through the game tower to a game vector, and cosine similarity with a learned temperature picks the top 10 closest games](/assets/img/bgg_two_tower.svg)

## Problem Statement

Recommending games well is hard. Ratings are sparse, with only about 0.2% of user-game pairs rated, and people mostly rate games they already found, so simply recommending the most popular games is a strong baseline that's hard to beat. Beating it is what gets a recommender to find users for games in the long tail instead of handing everyone the same top 100. It also has to work for someone it has never seen, like a visitor to the demo who picks only a few games.

To test that honestly, I held a fifth of the users out of both training and validation. For each of them the model is given 70% of their ratings and judged on the other 30%, and no model ever sees a user id, so a user is nothing more than the games they have rated.

## Process & Solution

The first step was a model that predicts how a user will rate a given game. A game vector is an embedding of the game's metadata that the model tunes as part of training, and a user vector is an average of the game vectors for everything the user has rated. I built it up in stages and compared each one by R², and an attention layer and the games' designers, artists, and publishers each earned their place. Running every change on three seeds became a rule after one configuration looked like a big win on a lucky seed and fell apart on the other two.

The rating model got to an R² of 0.498, almost double the kNN from my course project, but when I ranked games by their predicted rating, it placed 0.078 liked games in the top 10, against 0.613 for recommending popular games on the same users. Predicting game ratings and recommending games are two different tasks. A rating predictor is only trained on games a user chose to rate, while a recommender has to find liked games from the whole catalog, so the recommender became a separate model trained to rank.

The "ideal game" idea came from my recommender systems class, where we read YouTube's 2016 recommendation paper the same week I was building the kNN project. Games embedded in a vector space sit near similar games, so a user's rated games can be combined into a single "ideal game" in that same space, and the recommendations are the games closest to it. The model has two halves, or towers: the game tower turns each game's features into a vector, and the user tower turns the games a user has rated into their ideal game.

Training pushes a user's liked games above negatives, games drawn from the catalog at random. Drawn uniformly, most negatives are obscure games, so the model can score well just by preferring popular ones. Drawing them in proportion to popularity means well-known games also turn up as examples of what a user didn't pick, which forces the model to learn taste instead, and it was the biggest single jump after the two-tower itself.

Flattening the model's game vectors to 2D shows what it treats as similar. Categories are one of the game tower's inputs, so the neighborhoods aren't a discovery, but they show the vectors keep them while learning taste.

![A map of 3,000 board games, each dot placed by the model's game vector and colored by category: war games cluster at the top, strategy games on the right, family games in the middle and party games at the bottom, with Codenames and Dixit side by side](/assets/img/bgg_game_map.svg)

The model went from PyTorch to the browser by exporting it. Since it's all just linear algebra under the hood, it's a matter of translating the math, not the library. I wrote an export script that writes the user tower's weights and the game vectors to two files, about 5 MB together, and the scoring in JavaScript, with tests checking it gives the same results as PyTorch on a small model.

I wrote the various models, the export script, and the in-browser scoring system. Claude built the training and evaluation systems around them. We both contributed to feature engineering efforts. I felt this was fine as I have written training loops, scorers, experimentation setups, and other deep learning support systems in a few of my classes, but I wanted to focus on the model itself and the decisions which go into its architecture. Claude and I collaborated and brainstormed about the choices, with it providing a few ideas that worked, a few that didn't, as well as helping with debugging dimensionality mismatches along the way. As the architecture became more complex, I leaned on Claude more for help with designs unfamiliar to me. Claude also wrote the tests and the demo page, and prototyped ideas in a separate sandbox before I built the ones worth building. The [report](https://github.com/yorker78/bgg-recommender/blob/main/report/report.md) is built from my written answers to about 25 questions about the project. Claude arranged them under headings, added some connecting text, and reviewed it for accuracy.

## Results

The final recommender finds 1.14 liked games in each user's top 10 against 0.635 for popularity, about 1.8 times as many, and a third of a hit per user comes from outside the 100 best-known games, where popularity can never score. Tuning first bought accuracy at some cost in variety, but a wider user tower trained for longer won it back, recommending 3,256 different games. The [report](https://github.com/yorker78/bgg-recommender/blob/main/report/report.md) has the full results and what didn't work.

![Liked games in the top 10 at each step: most popular games 0.635, two-tower 0.898, plus descriptions and ratios 0.920, plus popularity-drawn negatives 0.996, plus a game family vector 1.032, tuned 1.088, and a wider tower with longer training 1.136](/assets/img/bgg_results.svg)

The demo gives recommendations as soon as you pick the first game. Those first few lean heavily on the top 100, but at 3 picks the model starts to beat popularity, and about 10 seems to be the sweet spot between asking someone to enter every game they've played and having enough to go on.

I had two people from my board game group try it, and the first round surfaced some usability problems: the search bar and suggested picks seemed to conflict, the starter sets cleared their picks without them noticing, the "hidden gem" was an edition of a top 100 game, and the ending felt flat. All four are fixed.

## What Could Be Improved

The main limitation is the age of the dataset. It's a 2021 dataset licensed under CC BY-SA 3.0, from before BoardGameGeek disallowed model training on their data, and the people who tried the demo went looking for newer games straight away. It also still leans on the top 100 games, which make up about 67% of what it recommends. And it needs a few picks to go on: with 3, it finds about 16% fewer liked games than with 10. To measure that, I gave the model 3 to 20 picks from each of 5,000 held-out users with at least 30 liked games and counted all their other liked games, so these numbers run higher than the ones above.

![Liked games in the top 10 by number of games picked: the two-tower model finds 2.85 at 3 picks, 3.09 at 5, 3.41 at 10 and 3.66 at 20, against 2.16 for the most popular games](/assets/img/bgg_few_picks.svg)

For the few-picks problem, my next experiment is grokking, a model generalizing long after it memorizes its training data. It has been shown on synthetic matrix completion but not, as far as I could find, on real ratings, and it would most likely help where data is thin, like a user having a low number of ratings. Beyond that, the next steps would be signals beyond ratings, like wishlists and "I've played this but never rated it", and trying the same architecture on books or movies.
