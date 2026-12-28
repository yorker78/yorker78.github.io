---
name: 'Weather on AWS'
subtitle: 'Checking How Early a Forecast Can Be Trusted'
skills: [AWS, Terraform, Python, SQL, PostgreSQL, Docker, FastAPI, PyTest, GitHub Actions, Linux, Claude Code]
context: 'Personal Project'
timeFrame: '1 Week'
dates: 'Dec 2026 - Ongoing'
teamSize: 'Solo Project'
role: 'Software & DevOps Engineer'
resumeStack: [AWS, Terraform, Python, PostgreSQL, Docker]
resumeBullets:
  - To see how early a forecast can be trusted, checks National Weather Service forecasts against real readings
  - Deploys to AWS (EC2, S3, IAM) with Terraform and GitHub Actions, with no AWS keys stored in GitHub
  - Emails an alert through CloudWatch and SNS when no data loads for 3 hours, and again when it recovers
  - Loads forecasts hourly into PostgreSQL with Python and Docker Compose, retrying when the API is slow
thumbnail: '/assets/img/weather_thumb.svg'
linkText: 'Live Site'
linkURL: 'https://weather.billyyork.com'
---

A forecast can change dozens of times before the hour it's predicting. This service saves every version of the National Weather Service's forecast for Milwaukee, then checks each one against what the airport's station recorded. The code is on [GitHub](https://github.com/yorker78/weather-on-aws).

## Project Overview

I built this to explore some of the most popular AWS services with something simple but not trivial. A Python loader runs every hour on an EC2 server and stores forecasts and station readings in PostgreSQL. A FastAPI service reads from it, and the [live page](https://weather.billyyork.com) shows how far off the forecasts have been.

## Problem Statement

Everyone knows a forecast gets better as the day gets closer. I wanted to know how much better, and how far ahead it's worth trusting.

## Process & Solution

![Every hour, the National Weather Service API feeds a Python loader on an EC2 server. The loader writes to PostgreSQL, saves the original responses to S3, and checks in with CloudWatch, which emails through SNS after 3 missed hours. FastAPI reads the database with a read-only login, and Caddy serves it to the browser over HTTPS](/assets/img/weather_pipeline.svg)

I was surprised at how easy it was to get everything connected. Terraform's AWS support is robust and well documented, and in classic Python fashion it felt like all I had to do was `import AWS` and it just worked. Adding GitHub Actions was one more basic configuration step: it logs in with a temporary role, so there are no AWS keys to store.

The part that took some thought was the SQL. Forecasts are for the top of the hour, but the station reports whenever it wants, so a plain join on time finds almost nothing. A `JOIN LATERAL` pairs each forecast with the closest reading within 30 minutes instead.

PostgreSQL runs in Docker on the same server as the loader. Amazon's managed version, RDS, would have nearly doubled a bill of about $18 a month.

This was a learning project, so I had Claude explain Terraform to me, with less detail as I went, and I wrote every `.tf` file. I also wrote the loader, the accuracy query, the API and most of the tests. Claude wrote the web page, the server scripts, the table definitions from my description, and the accuracy and edge-case tests. It also stitched this page together from my answers to its questions.

## Results

![The live page on a phone on December 27, 2026: forecasts made 0-6 hours ahead miss by 1.8°F on average, 6-12 hours by 1.8, 12-24 hours by 2.1, 1-2 days by 2.0, and 2 or more days by 2.9](/assets/img/weather_page.png)

As of December 27, 2026, forecasts made less than 6 hours ahead miss by 1.8°F on average, and ones made two or more days ahead miss by 2.9°F. That's only about five days of weather, so expect it to move. The [live page](https://weather.billyyork.com) has the current numbers.

While checking the stored data, I found that 6 of about 100 hourly runs had stopped partway. The alarm waits for three misses in a row, so it never went off. The server log showed the weather API timing out, so the loader now retries.

What changed most is how I see AWS. It isn't an intimidating dashboard of what feels like 200+ tools, it's configuration files and SDKs. When I'd used it for classes, we did everything through the GUI, which felt more brittle than having it all in code.

## What Could Be Improved

The database has no backups yet. The original responses are in S3, but nothing reloads them. Accuracy is also recalculated on every request, which will slow down as the data grows, so scores should be calculated once and stored. After that, I'd add more stations to see whether Milwaukee is typical.
