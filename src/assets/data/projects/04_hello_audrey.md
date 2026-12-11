---
name: 'Hello, Audrey!'
subtitle: 'Speech Therapy Browser Game'
highlight: 'Four Python services, deployed to Kubernetes on every merge'
skills: [Phaser, React, Python, FastAPI, SQLModel, SQLAlchemy, PyTest, MySQL, Kubernetes, GitLab CI, TailScale, Flux]
context: 'Senior Design Project'
timeFrame: '1 Year'
dates: 'Jan - Dec 2025'
teamSize: '5 People'
role: 'Architect & DevOps Engineer'
thumbnail: '/assets/img/trt.svg'
linkText: 'GitHub'
linkURL: 'https://github.com/yorker78/hello-audrey'
---

A speech therapy browser game built for a startup sponsor by a team of five. I designed the architecture and handled all of the deployment, a Kubernetes cluster on my own home server that deployed every merge to our development branch automatically.

## Project Overview

![The game's town hub, a cartoon street with buildings labeled Skill Tree, Play, and Practice](/assets/img/audrey_town.png)

Hello, Audrey! is a browser game meant to make speech therapy something kids want to do rather than something they have to do, letting them practice their speech exercises at home, at their own pace, instead of only during appointments. As someone who did speech therapy as a kid, I would have loved something like it. It was our senior design project for a startup sponsor, built by a team of five over two semesters, and I was the only software engineering student on a team of computer science students. I ended up as the team's architect and did all of the deployment work.

## Problem Statement


![kubectl output showing the learning plan service's pod, service, deployment, and replica set running in the cluster](/assets/img/audrey_kubectl.png)

The original scope was only the game. The sponsor was going to provide the speech recognition models and the backend for tracking a student's learning plan, and we would build the game on top of them. At the end of the first semester, the sponsor asked us to take on the backend as well, along with two new kinds of users: speech pathologists who create lessons and review progress, and guardians who could keep an eye on their kid's account. The AWS environment we'd been promised never arrived, and after that meeting the sponsor stopped responding, so we made the remaining product decisions ourselves, on a budget of zero dollars.

## Process & Solution

![Cluster diagram: students, guardians, and pathologists reach a Tailscale Funnel ingress on a home server's Kubernetes cluster, which routes to the frontend and the authentication, learning plan, and audio websocket services backed by MySQL, while Flux and the GitLab agent deploy from the GitLab repository](/assets/img/audrey_cluster.svg)

The first big decision was the game engine. I was in favor of PixiJS, but I was also the only one on the team with web experience, and PixiJS was too JavaScript-forward for everyone else to be productive in. Another team member found Phaser, which the rest of the team was much more comfortable with, so that's what we built on. On the front end I built the player character, with player-controlled movement and walking animations for all four directions plus an idle animation.

With no cloud environment and no budget, I set up a Kubernetes cluster on a home server of mine and used TailScale Funnel to make it reachable from the public internet. It was a single machine, so Kubernetes was more than we strictly needed, and I considered simpler options like a plain VM, Docker Compose, and Docker Swarm. I chose it anyway so the project could move to a cloud provider with minimal changes if it was ever picked back up, and because I'd already worked through most of the Kubernetes learning curve in my Microservices course, so the team wasn't going in blind. I connected GitLab's cluster agent to it, so anything merged into a sprint's development branch deployed automatically, and every backend service could be built, deployed, and scaled on its own.

The backend was three small FastAPI services plus a phoneme recognition service. I wrote the Learning Plan service, one of the three CRUD services, and another team member built the recognition service using the wav2vec2-phoneme model, since the sponsor's models never arrived. We'd planned to put Kafka between the game and several phoneme-specific recognition services, but with only one wav2vec2 service there was nothing for it to coordinate, so we never built it. The three kinds of users share a single front end with role-based access, rather than three separate apps.

## Results

We demoed Hello Audrey publicly to parents, faculty, and other students at the end of the year. The recognition was somewhat accurate, but not reliably so, and the demo being in a loud hall made for a convenient excuse whenever it misheard someone. At the end of the final term, I pushed all of our code to the one repository the sponsor had given us access to, but we never heard anything back.

## What Could Be Improved

Our plan was for the student's game to be the only part built in Phaser, with the pathologist and guardian portals as ordinary React pages. One team member didn't understand that and built the therapist front end in Phaser, which was a lot harder than it needed to be. I think some of that is on how we communicated requirements to each other, and on a team where people come from different backgrounds, it's something I'd check on more deliberately. I'd also have pushed earlier to get the sponsor's commitments, like the recognition models and the AWS environment, in writing and on a schedule, since our scope grew and our resources shrank at the same point in the project.
