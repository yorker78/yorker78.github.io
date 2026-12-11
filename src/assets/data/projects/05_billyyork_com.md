---
name: 'billyyork.com'
subtitle: 'This Portfolio, Rebuilt in React with Material Design 3'
skills: [React, TypeScript, Vite, BeerCSS, HTML, CSS, ESLint, Prettier, npm, GitHub Actions, Claude Code]
context: 'Personal Project'
timeFrame: 'Ongoing'
dates: 'Mar 2026 - Ongoing'
teamSize: 'Solo Project'
role: 'Developer & Designer'
thumbnail: '/assets/img/beercss_card.png'
linkText: 'GitHub'
linkURL: 'https://github.com/yorker78/yorker78.github.io'
---

## Project Overview

![GitHub logo|invert|96](/assets/img/logo_github.svg)

This is the site you're on. The first version was a class project built with Jekyll and a custom theme on Materialize.css, since GitHub recommends Jekyll for static sites like a portfolio. This version is a React and TypeScript app on Vite, styled with BeerCSS, and deployed to GitHub Pages through GitHub Actions.

## Problem Statement

![Jekyll logo|invert|96](/assets/img/logo_jekyll.svg)

I wanted to move the site to Material Design 3 for a more modern look, but the how was the issue. Google put its own web components for Material Design into maintenance mode in June 2024, so I had to find another library or build the pieces myself.

## Process & Solution

![MUI logo|96](/assets/img/logo_materialui.svg)

I went down a few paths first. One was making my own components with Tailwind and React, which felt like a lot of effort for a payoff that didn't match it. I also made a little progress with MUI, but between it not being Material Design 3 and having to learn its own hangups, I kept looking. BeerCSS was the first option where it felt like I was making real progress, and the only one that added more functionality than complexity, so that's what the site uses today.

For the resume page I didn't want a plain `<embed>`, since it looked ugly as sin, so I looked around for better PDF viewers and found Adobe's PDF Embed API. It's easy to hook up once you know about it. The one catch is that Adobe ties each client ID to a single domain, so the site needs two, one for the dev server on localhost and one for the live site, and picks between them by hostname.

I built most of the site before using Claude at all. I brought it in when I got stuck writing the project write-ups for these cards, and after that I had it add some site features, like moving the project data from JSON to Markdown files with frontmatter, read by a small hand-written parser, and a custom router.

## Results

![Markdown logo|invert|96](/assets/img/logo_markdown.svg)

The site is live at billyyork.com, with the project cards, work history, and resume all coming from data files in the repo, so adding a project means adding one Markdown file.

## What Could Be Improved

![Site icon|96](/favicon-192.png)

I want to add a carousel for the projects, maybe on the About page, and a way for a card to have more than one preview link. I'd also like a section for things outside of work, like pictures of recent cooks, my board game library and what I think of the games, hikes I've done, keyboard builds, and where my weekly trivia team placed. The homelab got its own project card, but I think of it more as a hobby than a profession.
