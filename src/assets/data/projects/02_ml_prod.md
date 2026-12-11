---
name: 'Home Price ML Pipeline'
subtitle: 'Self-Retraining Price Model with Drift Tracking'
highlight: 'MAPE held near 4% through a simulated market shift'
skills: [Python, Scikit-Learn, Pandas, Docker, PostgreSQL, SQL, Flask, Jupyter Notebook]
context: 'Class Project'
timeFrame: '11 Weeks'
dates: 'Jun - Aug 2026'
teamSize: 'Solo Project'
role: 'ML Engineer'
thumbnail: '/assets/img/mlops.png'
linkText: 'GitHub'
linkURL: 'https://github.com/yorker78/home-price-ml-pipeline'
---

A home price prediction system that retrains itself on new data, built as a set of Docker services around PostgreSQL. When the simulated market shifted, the original model's error rose from about 3.7% to 4.3%, while the retrained model held steady near 4%.

## Project Overview

![](/assets/img/pipeline.png)

This is a home sale price prediction system I built one piece at a time across seven projects in MSOE's Machine Learning Production Systems course over the summer. My professor provided a simulator that writes synthetic home sale events, based on the King County house sales dataset, into PostgreSQL. Everything downstream of it was mine: a scheduled job that validates and cleans the raw events and joins in population and school data, the model itself, a prediction service, an evaluation job that scores predictions against the actual sale prices, and a training job that retrains the model on new data and stores it in the database. It all ran as Docker containers on a single VM behind the school's firewall.

## Problem Statement

The premise of the course is that a model trained once and deployed doesn't stay accurate, because the world it's predicting keeps changing. The simulator makes that concrete with an economic conditions factor that shifts prices partway through a run. The last project asked for prediction endpoints for both the first model I trained and each retrained model from the training job, which I ran as two services side by side, so their errors could be compared on the same sale events and show whether retraining was actually worth anything.

## Process & Solution


![Pipeline diagram: the simulator writes raw events to PostgreSQL, a cleaning job every 15 minutes adds population and school data, a training job stores new Random Forest models, a dynamic prediction service loads the newest model, and an evaluation pipeline sends batches to both prediction services and records predicted versus actual prices](/assets/img/home_price_pipeline.svg)

I tested five regressors, and a Random Forest won by a wide margin, with an R² of 0.993 and a MAPE around 3.5%. That was too good to be true, and it was: the simulator re-samples the same ~21,000 King County sales, so test records were also showing up in the training data, which my professor confirmed to the class after the second project. It also made feature engineering hard to judge. Converting latitude and longitude to polar coordinates around the center of Seattle, scaling lot and living sizes against the 15 nearest neighbors, and a population to schools ratio all changed the R² somewhere around the sixth significant digit, so I kept all of them with the plan of re-testing once new data came in.

The model and all of its preprocessing are bundled into a single scikit-learn Pipeline, which was the newest concept in the course for me, since I'd expected to write my own functions to transform the data before passing it to `model.predict()`. The pickled pipeline came out to at least 300MB, and Postgres simply rejected it when the training job tried to store it. I trimmed it down through trial and error on the Random Forest's hyperparameters, checking the error metrics and the size of the model after each change. In hindsight I think I may have been hitting a query size limit, since the job hex-encodes the pickle straight into the insert statement, which doubles its size, but I didn't think of that at the time.

The most interesting design problem came after the training job was done. Once there were two models, the old and new evaluation jobs started competing for the same events, since the table of evaluated events only tracked which events had been evaluated, not which model evaluated them. I ended up adding the `model_id` to that table and to every response from the prediction services, plus an endpoint to fetch it, because the evaluation job needs to know which model it's evaluating before it starts filtering out events that model has already seen. The prediction services themselves had to use Flask and `unittest`, which the course required, even though I'm more comfortable with FastAPI and `pytest`.

## Results

![MAPE by day for the first and retrained models, with the first model jumping from about 3.7% to 4.3% in mid-July while the retrained model stays near 4%](/assets/img/mlprod_graph.png)

The first model's MAPE held around 3.6 to 3.8% until the economic conditions shifted in mid-July, then it jumped to around 4.2 to 4.4% and stayed there. The retrained model, evaluated across the same events, stayed around 4% the whole time, a little worse than the original before the shift and noticeably better after it. On the last day both were climbing, which I'm not sure what to make of, but my best guess is it was only a partial day of data from the simulator. It's not a dramatic gap, but it's the thing the course was built around: models don't stay accurate over time and need to be retrained on fresh data as the real-world behavior changes.

## What Could Be Improved

![Illustration comparing batch processing, a stack of data waiting on a clock, with stream processing, records flowing one at a time through a gear](/assets/img/batch_v_stream.png)

The deployment is the weakest part. This course was the direct follow-up to Microservices and Cloud Computing, where we'd deployed to Kubernetes on Cloud Infrastructure, so going back to plain Docker on one VM, with database credentials passed in as environment variables, felt like a step down. Moving it to Kubernetes with real secrets management would be the first thing I'd change. The "dynamic" prediction service also only loads the newest model when it starts, so the only way to put a new model into use is to restart its container, and a scheduled job to pull the latest model each day would fix that. I'd like to have explored streaming as well. Scheduled batch jobs were the right call for getting a working system out the door, and streaming would have been overkill for this project, but it's the part of the course I wish we'd had time to go deeper on.
