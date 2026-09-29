---
name: 'MySQL vs. MongoDB'
subtitle: 'SQL vs. NoSQL Database Performance'
skills: [Java, MySQL, MongoDB, Spring Boot]
context: 'Class Project'
timeFrame: '1 Month'
teamSize: 'Solo Project'
role: 'Developer'
thumbnail: '../assets/img/databases.jpg'
linkText: 'GitHub'
linkURL: 'https://github.com/yorkwmsoe/db-final-project'
---

## Project Overview

This was a class project for my Databases course at MSOE, comparing the speed and data complexity of SQL and NoSQL databases. We were required to create a MySQL instance, load it with a given dataset of movies, and write queries in Java to answer specific questions about the dataset, then repeat the process for MongoDB.

## Problem Statement

The MySQL portion felt incredibly easy, and it's mostly supposed to be simple, since the purpose of the project is to compare two systems rather than fully test our knowledge of writing queries. There was a small "gotcha" so students wouldn't just implement the first idea that came to mind, and I luckily thought ahead to account for the case that a director can also be an actor, so the entity to make was a "person" who has a "role" in a movie, rather than separate "actor" and "director" entities. One of the questions was exactly that case: finding the directors who had cameos in their own movies.

## Process & Solution

![](../assets/img/mysql.png)

MongoDB was the real challenge. The project instructions were a little out of date, giving tips for MongoDB's Map/Reduce framework, which had since been deprecated in favor of its Aggregation Pipeline. For the data model, each person kept a list of their acting and directing credits, and I added a genres collection holding the movies in each genre, which made the pipeline much more useful. My first working solution took more than five minutes per query. Some optimization got that down to about 15 seconds, and I was stuck there for a while until I found good documentation for using the pipeline from Java, since most of what I could find favored JavaScript.

The two functions that made it work were `match()`, a simple filter, and `lookup()`, which builds a virtual collection similar to an SQL join, replacing each id in a person's credits with the full movie or genre document it points to. Once I had that figured out, the rest of the project was fairly easy. There were still a few limits in the Java driver I couldn't get around. I wanted to use `$setIntersection`, but I couldn't find a way to call it natively from the Java library, and while there were third-party packages that implemented it, I wanted to stick with what we were given.

## Results

![](../assets/img/mongodb.png)

My solution showed the expected results. It's possible to get both databases to be efficient, with every MongoDB query finishing in under half a second, but the SQL solution will be much faster until the dataset requires horizontal scaling. We weren't working with a dataset that large, so SQL was the clear winner, with simpler queries finishing in under a hundredth of a second. The Aggregation Pipeline was easily the most interesting part of the project for me, and I was surprised at how much faster the database worked once I was using it, though part of me still wonders if a less obtuse API could achieve most of the same functionality without creating a whole DSL.

## What Could Be Improved

I needed to pivot my thinking sooner on this project and accept that the information I was given was a little out of date, and that I would need to adapt to do well with it. Most of the time I lost went into trying to make the approach from the class lecture work before I committed to learning the pipeline. The dataset was also too small to show where NoSQL actually pays off, so a version of this comparison on data big enough to need horizontal scaling would say a lot more about the trade-off.
