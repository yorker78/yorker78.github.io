---
name: 'OneView'
subtitle: 'Equifax Modular Credit Report'
skills: [Java, Spring Boot, React, Storybook, Google Cloud, HTML, CSS, JUnit, Cucumber]
context: 'Professional Project'
timeFrame: '6 Months'
teamSize: '1 PM & 3 Devs'
role: 'API & React Developer'
thumbnail: '/assets/img/oneview.png'
linkText: 'Equifax'
linkURL: 'https://www.equifax.com/business/product/oneview/'
---

## Project Overview

OneView is a customizable consumer credit report that, as far as I can tell, Equifax still sells today, though it's been iterated on since I worked on it. I started at Equifax on the API Product team, maintaining the JSON and XML API offered for automated credit reporting, and shortly after, my team lead offered me a spot on a new team being spun up to build a new product. I'd only been on the API team for about a month, so moving me was the least disruptive option, and despite being the newest member of the new team, I was the only one with any front-end experience.

## Problem Statement

We were tasked with making a "Customizable Consumer Credit Report", letting the user drag and drop the different sections of a credit report into whatever order they wanted. The data behind it came from an old C mainframe, and the customer also needed to be able to print a "pretty-printed" PDF of their report to see if they liked how it looked on paper.

## Process & Solution

![OneView's report builder: a list of available report sections on the left that can be added to the report layout on the right](/assets/img/oneview_learned.jpg)

We started by working on three separate parts. The other backend developer started the API the front end would use, the front-end developer started the drag-and-drop framework so that by the time we finished the backend we could contribute by implementing individual modules for the report, and I worked on a translation layer for the data coming from the mainframe. The mainframe team uploaded their output files to a GCP bucket, and my layer pulled them in whenever it restarted or every 24 hours and translated them into the data models the rest of OneView used. With those initial parts completed, everyone on the team moved on to finishing the modules.

The final piece was the printable PDF. A teammate came up with the idea of a new micro API that took in the ordering of the modules, rendered the report in a headless Chromium browser, and sent back the print view of the page as a PDF, and I remember doing at least some of the implementation. It guaranteed every PDF would look the same regardless of the customer's browser. We also used Storybook to mock and stub out unfinished sections, so we could show the product team how the project was coming along before every piece was ready.

## Results

![Sample OneView credit report for a fictional consumer, with sections for identity details, alerts, bankruptcies, collections, and an account overview pie chart](/assets/img/oneview_analysis.png)

We had a small team that formed and stormed fairly quickly and moved on to performing for the majority of the project's run time. We were able to push multiple builds per day, essentially getting work out as soon as we'd QA'd each other's changes, so it could be integrated with the cloud platform and that team could start running full integration simulations and usability tests sooner. OneView is still the project I'm proudest of, because it's the one where I can point at a real product and say "I did that", rather than a string of smaller tasks like upgrading Java versions or fixing a specific bug. Once the product was complete, I stayed on to hand the codebase over to the team taking it over.

## What Could Be Improved

![](/assets/img/oneview_improvement.png)

The original front-end developer left midway through for a better offer elsewhere, and we needed to bring in someone new. Getting them up to speed while I was still learning React myself was a challenge. That experience led me to try to understand more than just the immediate codebase I'm working in, and to document what I do so that the knowledge isn't only in my head. It paid off when it came time to train the team taking over OneView. Before this project I'd only done minimal enterprise-level API work in Java, and my front-end experience was patchy, since I'd always learned just enough to finish whatever I was working on, so I decided to dedicate myself to learning React properly for the rest of the project and beyond.
