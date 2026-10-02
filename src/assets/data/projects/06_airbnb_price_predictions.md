---
name: 'Airbnb Price Predictions'
subtitle: 'NYC Listing Price Regression'
skills: [Python, Scikit-Learn, Pandas, NumPy, MatPlotLib, Jupyter Notebook]
context: 'Class Project'
timeFrame: '3 Weeks'
teamSize: '3 People'
role: 'Feature Engineer'
thumbnail: '/assets/img/airbnb.svg'
linkText: 'GitHub'
linkURL: 'https://github.com/yorker78/airbnb-price-prediction'
draft: true
---

## Project Overview


![Map of 21,328 New York City Airbnb listings colored by nightly price, with Manhattan the brightest and most expensive and the outer boroughs mostly under $150](/assets/img/airbnb_map.png)

This was the final project for my first machine learning course, predicting the nightly price of Airbnb listings in New York City from the data Airbnb publishes about them. The work was split across three roles: one teammate built the baseline model and gathered outside data, another compared model types and tuned the final model, and I did the feature engineering.

## Problem Statement


![Histogram of nightly prices up to $1,000 in $25 bins, peaking around $75 with a long tail to the right and a median of $154; 2.8% of listings above $1,000 are not shown](/assets/img/airbnb_prices.svg)

Airbnb's rental market is young enough that pricing is still pretty inconsistent, so the question was how much of a listing's price can be predicted from where it is and how it's listed. The dataset is large even limited to New York City, and location is obviously a big part of price, but raw latitude and longitude aren't a very useful way to hand location to a model.

## Process & Solution

![](/assets/img/feature_engineering.png)

My main idea was to convert each listing's coordinates into polar coordinates, a distance and an angle from the center of the city, so that "how far from the middle of things is this" becomes a single feature. That immediately raised the question of where the center of New York City actually is, which turned out to be a much more debated topic than I expected. The closest thing to an official answer puts it in Queens, at a point nobody seems to know the origin of. So I also tried a second version measured from the center of each borough instead, and for those I asked my roommate, who's from Brooklyn, where she'd put them. Her answers were the Concourse for the Bronx, Downtown Brooklyn, Times Square for Manhattan, Flushing for Queens, and New Dorp for Staten Island, and her answer for Brooklyn was completely different from what I'd assumed.

I also built a reviews-per-stay feature, estimating how often a guest leaves a review by combining reviews per month with the listing's minimum stay. It required enough assumptions that I never fully trusted it.

## Results

![Diagram of a random forest: one input feeds three decision trees, each takes its own path to a leaf, and their outputs combine into a single prediction](/assets/img/rfr_diagram.png)

The team's final model roughly halved the error of the baseline, going from a mean absolute percentage error of about 63% down to 31% and raising the R² from 0.41 to 0.54. Most of that came from my teammates' work, switching to a tuned Random Forest and adding NYPD complaint data around each listing. My own features added much less. Against the linear regression baseline, which had an R² of 0.410, polar coordinates from the city's center actually made it slightly worse at 0.405, the borough-center version was slightly better at 0.415, and reviews per stay barely changed anything. Polar coordinates did look more useful once they were reintroduced alongside the Random Forest.

## What Could Be Improved

![Illustration of a walkable neighborhood, with shops, parks, a school, a doctor, and transit all a short walk or bike ride from home](/assets/img/walkable.png)

I tested every feature against the linear regression baseline, but the model we actually ended up using was a Random Forest, which can pick up on location in ways a linear model can't. Given more time, I'd have re-run the feature experiments against the final model type and tuned it alongside them. The reviews-per-stay feature is the other thing I'd revisit. It rested on enough assumptions that I should have validated it on its own before adding it to the combined feature set.
