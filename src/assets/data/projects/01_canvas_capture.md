---
name: 'Canvas Capture'
subtitle: 'Canvas Course Reports, Rebuilt as Microservices'
highlight: 'Backend rebuilt solo in about two weeks'
skills: [Electron, React, TypeScript, Node Express, GraphQL, Prisma, PostgreSQL, SQL, Docker, Kubernetes, GitLab CI, HTML, CSS, Vite, Vitest, Stryker]
context: 'Multi-Class Project'
timeFrame: '9 Months'
dates: 'Sep 2024 - May 2025'
teamSize: '4 People'
role: 'DevOps Engineer & Backend Developer'
thumbnail: '/assets/img/canvascapture.png'
linkText: 'GitHub'
linkURL: 'https://github.com/yorker78/canvas-capture'
---

A desktop app that turns a professor's Canvas course data into reports, used by a few MSOE professors. I was the team's DevOps engineer and Canvas API expert, then rebuilt its backend on my own as TypeScript microservices with GraphQL and PostgreSQL.

## Project Overview


![The Canvas Capture desktop app's home screen, with a field to name a new report and a list of previously generated reports](/assets/img/canvascapture_app.png)

Canvas Capture is an Electron and React desktop app that pulls a professor's courses, assignments, quizzes, and submissions out of Canvas, the learning management system MSOE uses, and turns them into reports, originally meant for end-of-year course reviews and possibly ABET accreditation. It was already a working app when my team was assigned it for MSOE's year-long Software Development Lab, since a previous team had been building it since 2023, so a good part of the first semester was spent just learning a pnpm monorepo none of us had written. There were four of us each semester, with one member of the original team staying on through the first. I took the DevOps role, which also turned into being the person the team came to with Canvas API questions. In the spring I rebuilt the backend on my own as a set of microservices for my Microservices and Cloud Computing course, which I've included here because it's where most of my ideas for the project actually got built.

## Problem Statement


![Architecture of the original app: the desktop client and the Canvas Capture library both talk to the Canvas instance directly, so every report is generated on the professor's machine|invert](/assets/img/canvascapture_v1.png)

We were only given two tasks by the previous team: obtain quiz question comments and automate Mac builds. However, the biggest problem I saw with the app we inherited was how long reports took to generate. Every time a professor generated one, the app polled every resource it needed from the Canvas API from their own machine, which adds up quickly for a course with a semester's worth of assignments and submissions. Canvas has a Live Events service that sends webhooks when resources change. My idea was to stand up a server that pulled everything once when a professor signed up, subscribed to their events, and kept a database current, so the app would only ever need to ask for what had changed. That raised a second problem I spent a lot of time on: the server would have to hold each professor's Canvas token, and every student on the team had sudo on our VMs. I needed a way for the service to use the tokens without any of us, myself included, being able to read them.

## Process & Solution


![Architecture of the microservices rebuild: a React app calls a report service, which draws on user, course, assignment, quiz, stats, and third-party retrieval services, with a secrets manager behind the user service|invert](/assets/img/canvascapture_v2.png)

In the fall I set up a Travis-CI job so that tagging a commit gave us a Mac release and stood up our own Canvas instance so the team could do manual testing without touching real course data. I also started on the event handler in Spring Boot, though by the end of the semester its endpoints still only printed to the console. For the token problem I wrote the spike and worked on a HashiCorp Vault prototype, but it took too long to get working, so it never made it into the final demo.

The spring semester is where things went sideways for me. Over Christmas break, Travis cancelled my student license and dropped Mac builds entirely. Then, when I upgraded our packages back into LTS support, the Windows builds coming out of our GitLab pipeline stopped working. As best I can tell, the code was being transpiled for something other than the target architecture, but I still don't really understand why it started failing when it did. I spent from the end of Sprint 2 to about the middle of Sprint 4 trying to fix it and never did, so our final releases ended up being built by hand on my laptop. In between, I got Stryker mutation testing running again, added hyperlink navigation within quiz reports, and tracked down where in the API a quiz's additional comments live and how they link back to the submissions, so a teammate could add them to the reports.

For the microservices course I rebuilt it solo, copying only the types file from the original project, since writing those by hand is tedious and there's nothing interesting about it. I started with a Spring Boot monolith and split it into TypeScript services on Express as the pieces became clearer: a Canvas client that reshapes Canvas's data into the hierarchy the reports need, a statistics service, a user service so professors can only see their own courses, and GraphQL over PostgreSQL with Prisma as the data layer. I also published a shared package to GitHub's package registry so the services weren't duplicating types. The statistics service covers the usual mean, median, and quartiles, along with a few I carried over from the team's app, like "mental load": the average number of assignments due per day over a semester, as well as how long assignments take to grade. All told it was close to 60 hours over about two weeks.

## Results


![A generated quiz report with quiz details and, for each question, its points, type, and answer weights](/assets/img/canvascapture_report.png)

A few professors used Canvas Capture. This past school year was meant to be a larger release to get it in front of more of them for testing and feedback, with no development planned so it could get real use first. My rebuild got to a working state, including a front end the course didn't require. I ran into a networking issue right before the demo, though, so I switched its Canvas client over to sample data, which is how I demoed it and how it still runs. It also never reached feature parity with the team's app, still missing quizzes, GitHub README's, and charts. I meant to return to it, but my grad schoolwork took time priority over it.

## What Could Be Improved


![CI diagram: every push runs a GitLab pipeline that builds Docker images, installs with pnpm, checks formatting, linting, and types, and runs Vitest with coverage; tags also build Windows, Linux, and documentation releases and run Stryker mutation tests, while Travis CI builds the macOS release and publishes the .dmg to GitHub](/assets/img/canvascapture_ci.svg)

The pipeline is the thing I'd do differently. I'd been offered a Mac Mini to use as a local GitLab runner, but I went with the "official" and "recommended" tools instead. By the time I understood how much time Travis and the hosted runners were going to cost me, the Mac Mini wasn't available anymore. I think the bigger mistake was not giving myself a point where I'd stop trying to fix it and switch to manual releases, since that's where we ended up anyway, just a sprint and a half later. I'd also spend more time early on learning the tooling we inherited, since pnpm and the monorepo slowed down my first semester more than they should have. And I'd get the token storage solved before building on top of it, because without it the server-side version can't really be handed to a professor to connect to MSOE's Canvas.
