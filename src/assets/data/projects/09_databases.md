---
name: 'MySQL vs. MongoDB'
subtitle: 'SQL vs. NoSQL Database Performance'
skills: [Java, MySQL, MongoDB, Spring Boot]
context: 'Class Project'
timeFrame: '1 Month'
teamSize: '1 Person'
role: 'Solo Developer'
thumbnail: '../assets/img/databases.jpg'
linkText: 'GitHub'
linkURL: 'https://github.com/yorkwmsoe/db-final-project'
---

## Summary

This was a class project at MSOE for my Databases course to compare speed and data complexity of SQL and NoSQL Databases. We were required to create a MySQL instance, load it with the given dataset, and create queries to answer specific questions about the dataset, then repeat the process for MongoDB. My solution showed the expected results, it's possible to get both to be efficient with timings under a tenth of a second, but the SQL solution will be much faster until the dataset requires horizontal scaling for processing. We were not working with a dataset that large so SQL was the clear winner with timings under a hundredth of a second with less complex queries. The biggest challenge of the project was learning the Aggregate Function Pipeline for MongoDB. The instructions for the project were a little out of date, giving tips for how to use MongoDB's now deprecated Map/Reduce framework.

## Analysis

![](../assets/img/mysql.png)

The MySQL portion of this felt incredibly easy, and it's mostly supposed to be simple given that the purpose of the project is for comparison of two systems rather than fully testing our knowledge of how to write the queries. There was a small "gotcha" so students wouldn't just implement the first idea that came to mind, and I luckily thought ahead to account for the case that a director can also be an actor and so the entity to make was a "person" who has a "role" in a movie, rather than "actor" and "director" entities.

## Where I Could Improve

![](../assets/img/mongodb.png)

I struggled to fully understand what the Aggregate Function Pipeline was, how to use it, and why the Map/Reduce API was deprecated. I needed to pivot my thinking sooner on this project and accept that the information I was given was a little out of date and that I would need to adapt in order to do well with the project.

## What I Learned

While I've had some experience with NoSQL Databases before this project, I had not delved into the world of MongoDB yet and the Aggregation Function Pipeline used to build queries for it was easily the most fascinating part of this project. I was surprised at how much faster the database worked when using the pipeline, however there is a part of me that also wonders if a less obtuse API could be developed to achieve a lot of the same functionality without necessarily creating a DSL.
