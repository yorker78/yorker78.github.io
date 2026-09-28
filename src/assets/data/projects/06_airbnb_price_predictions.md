---
name: 'Airbnb Price Predictions'
subtitle: 'Using Machine Learning to Predict Prices of Airbnbs in NYC'
skills: [Python, Scikit-Learn, Pandas, NumPy, MatPlotLib, Jupyter Notebook]
context: 'Class Project'
timeFrame: '3 Weeks'
teamSize: '3 Students'
role: 'Feature Engineer'
thumbnail: '../assets/img/airbnb.svg'
linkText: 'GitHub'
linkURL: ''
draft: true
---

## Summary

A team project predicting Airbnb listing prices in New York City, split across three roles - Baseline (which also covered gathering external data), Feature Engineering, and Model Comparison. Feature engineering was mine specifically: I built polar-coordinate transforms, converting each listing's latitude and longitude into distance and angle from both the city's center and its borough's center (the borough-center version turned out measurably worse), along with a reviews-per-stay metric built from the existing review fields, though that one required enough assumptions that it wasn't a particularly strong feature. The external data - NYPD complaint data and EPA walkability metrics - was gathered by a teammate as part of the Baseline role, not something I engineered myself, and the final model comparison and metrics were a different teammate's work as well.

## Analysis

![](../assets/img/rfr_diagram.png)

The most interesting part had nothing to do with modeling, really - figuring out "the center of the city" turned into a genuine rabbit hole once I asked my roommate, who's from Brooklyn, where he thought Brooklyn's center was, and got a completely different answer than what I'd assumed. It was less an engineering problem and more an unexpected crash course in how disputed that kind of "obvious" geography actually is. This was also the first time my team had to manage a Jupyter notebook in version control, which was its own small adjustment - a lot of diffs were just re-running cells, not actual changes, and it took a while to get a feel for which commits mattered.

## Where I Could Improve

![](../assets/img/walkable.png)

The reviews-per-stay feature I built required enough assumptions on my part that it never turned out to be a particularly strong feature, and the external datasets a teammate gathered - NYPD complaint data and EPA walkability metrics - added less than the team expected going in. If I revisited the feature engineering, I'd want to validate an assumption-heavy feature like that earlier, before it's baked into the pipeline.

## What I Learned

![](../assets/img/feature_engineering.png)

Honestly, there wasn't much project-specific to learn here beyond proving I could apply what the class taught - it was a fairly direct extension of the homework we'd already done. What I actually got out of it was from the class as a whole: this was my first time touching machine learning at all, and it was taught well enough that I came out of it confident I could take on a traditional ML project on my own.
