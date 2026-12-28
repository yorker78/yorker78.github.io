---
name: 'Project Name'
subtitle: 'One-line subtitle shown under the name'
highlight: 'Optional headline number shown on the card, e.g. 1.8x a baseline'
skills: [Python, Docker, PostgreSQL]
context: 'Class Project'
timeFrame: '12 Weeks'
dates: 'Sep - Dec 2024'
teamSize: 'Solo Project'
role: 'Your Role'
thumbnail: '/assets/img/placeholder.png'
linkText: 'GitHub'
linkURL: 'https://github.com/yorker78/example'
draft: true
---

Files are named 00_name.md, 01_name.md, ... and the number sets the order on
the page. Anything starting with _ (like this file) is ignored. draft: true
shows the project under `npm run dev` but leaves it out of production builds.

dates is optional: the month range the project ran, used by the resume builder.

Skill names are looked up in skills.json (case doesn't matter) for their icon.

Anything written here, before the first heading, is an optional intro shown
above the first section.

## Project Overview

Plain paragraphs, separated by a blank line. Supports **bold**, *italic*,
`inline code`, and [links](https://example.com).

![Alt text](/assets/img/example.png)

A paragraph that is only an image, like the one above, floats beside the
section text at up to 288px wide. Sides alternate from section to section.
Add a width in pixels after a pipe, the same as Obsidian, to make one
smaller, like ![Alt text|120](/assets/img/example.png) for a logo. Leave the
alt text empty (![|120](...)) for an image that's only decoration.

## Problem Statement

Headings are free-form: anything on a "## " line starts a section.

## Process & Solution

A heading with nothing under it is skipped, so a section you haven't written
yet won't show up blank.

## Results

## What Could Be Improved
