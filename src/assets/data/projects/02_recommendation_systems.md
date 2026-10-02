---
name: 'Traditional Recommenders'
subtitle: 'kNN and SVD on Four Large Rating Datasets'
skills: [Python, Polars, Scikit-Learn, NumPy, Jupyter Notebook]
context: 'Class Project'
timeFrame: '15 Weeks'
teamSize: 'Solo Project'
role: 'ML Engineer'
thumbnail: '/assets/img/recsys_thumb.svg'
linkText: 'GitHub'
linkURL: 'https://github.com/yorker78/traditional-recommenders'
draft: true
---

kNN and SVD recommenders built and evaluated on four rating datasets of up to 76 million ratings. Getting kNN to run at that scale meant tracking down a memory problem that reached 360GB on MSOE's supercomputer, which I eventually solved with batching.

## Project Overview

This was a series of projects for MSOE's Recommendation Systems course, each one building a different kind of traditional recommender, as opposed to the deep learning ones that have taken over recently, and evaluating it on the same four rating datasets: MovieLens, the Netflix Prize, Yahoo! Music R2, and BoardGameGeek. Between them they range from about 160,000 to 470,000 users and from 19 to 76 million ratings. The projects started with non-personalized baselines, moved on to k-nearest neighbors collaborative filtering and then SVD, and were meant to finish with a content-based model for BoardGameGeek.

## Problem Statement


![Two bar charts comparing the four datasets: ratings in millions (MovieLens 24.9, Netflix 51.0, Yahoo! Music 76.3, BoardGameGeek 18.9) and the share of each user-item matrix that has a rating (0.63%, 1.16%, 0.28%, and 0.21%)](/assets/img/recsys_datasets.svg)

Each project asked the same question of a different approach: how well does it reproduce the ratings users actually gave, measured by the R² between predicted and true ratings for users held out of training. The problem underneath that was scale. These datasets are big enough that the straightforward way to implement some of these approaches, kNN in particular, doesn't fit in memory, even on Rosie, MSOE's supercomputer.

## Process & Solution

The baselines were the average rating for an item, how many ratings it has as a stand-in for awareness, and how many positive ratings it has for popularity. The average rating was the best of the three on every dataset, with an R² between 0.11 and 0.26, though I'd still want a minimum number of ratings before recommending anything that way, since a handful of high ratings could just as easily be a cult classic that most people wouldn't enjoy.

kNN is where most of the semester went. Finding each user's neighbors with scikit-learn was the easy part. Joining those neighbors back to their ratings in the training set produced DataFrames well over 100GB, which crashed the Python kernel and a few times my whole computer, and on Rosie I got up to about 360GB even with a full T4 node reserved to myself. Since it was a memory problem and not a GPU problem, there wasn't much point in trying for time on the DGX nodes either, so I started looking for another way. Part of that was my own implementation, and part of it was Polars' memory allocator, which is configured to hold onto memory so it can reuse it but won't reuse memory it considers fragmented, so it just keeps allocating more. I tried configuring the allocator to release memory immediately, running Polars in subprocesses, using lazy frames with the streaming engine to spill to disk, and restructuring the runs to finish one dataset before starting the next. What actually fixed it was batching, which took me three attempts to get right, because I was batching on the training user's id instead of the query user's. It ended up being the story of my time in that class, even though it had very little to do with recommendation systems.

![R² by number of SVD components for each dataset, with MovieLens peaking near 50, Yahoo! Music still rising at 450, and Netflix Prize and BoardGameGeek falling almost from the start](/assets/img/recsys_svd_r2.png)

SVD was much cheaper to compute. I used scikit-learn's truncated SVD with anywhere from 5 to 500 components, and the best number of components varied wildly between datasets: Netflix peaked at 5, while Yahoo! Music was still improving at 450. My best guess at the time was that it comes down to how dense each dataset's user-item matrix is. Netflix is the densest, so reducing it loses more information than the latent features add, while Yahoo! Music is the sparsest and has much less to lose.

## Results

![kNN R² by number of neighbors for each dataset, rising quickly until about 100 neighbors and flattening out toward 500](/assets/img/recsys_knn_r2.png)

kNN beat every baseline on every dataset, with its best R² between 0.22 and 0.27 at 500 neighbors, though the improvement flattened out around 100. SVD had the best result of anything on MovieLens at 0.287 and did well on Yahoo! Music at 0.242, but kNN beat it on Netflix and BoardGameGeek, and on BoardGameGeek SVD did worse than simply predicting the average rating. It's also limited in what it can offer, since my SVD models only produced about 100 predicted ratings per user.

The content-based project didn't get finished. I designed features for BoardGameGeek around how people actually choose board games, like whether a user rates games above or below their own average, whether they chase new releases or stick to older games, and what player counts they prefer, since my own group is five people and it's tough to see so many good games top out at four. But kNN had taken so much of the semester that I ran out of time before the course ended, and the model never trained.

## What Could Be Improved


![Bar chart of the maximum player count for BoardGameGeek's top 100 games: 58 stop at four players, 23 at five, 10 at six, 6 at two, and only a few go higher](/assets/img/bgg_players.svg)

The obvious one is finishing the content-based model, since the features are designed and the data is joined, but there's no result to show for it. For kNN, I'd like to try weighting each neighbor's rating by how close they are instead of a flat average, and to push k past 500, since at some point more neighbors should start hurting the model as it gets closer to just averaging the whole dataset. I'd also think about how big an intermediate result is going to be before writing the join rather than after it crashes, since most of the time I lost on kNN came from building the whole thing in memory first and working out how to break it up afterwards.
