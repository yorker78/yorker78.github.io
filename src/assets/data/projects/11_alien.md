---
name: 'Hunt the Xenomorph'
subtitle: 'CLI Game Hunting the Alien instead of the Wumpus'
skills: [C++, CMake, CLion]
context: 'Class Project'
timeFrame: '3 Weeks'
teamSize: '2 People'
role: 'Character & Controller Developer'
thumbnail: '../assets/img/xeno.png'
linkText: ''
linkURL: ''
draft: true
---

## Summary

A two-person take on the classic 'Hunt the Wumpus' game, reskinned around the Alien movies: you play Ripley, exploring a randomly generated cave system to hunt a Xenomorph while avoiding hazards, using items like a flamethrower, a loader suit, and a tracker. The assignment required heavy use of inheritance - we built out class hierarchies for hazards and for usable items so that adding a new hazard or weapon type meant writing one new subclass, not touching existing code.

## Analysis

I focused on the Character and GameController classes - the core loop that tracks Ripley's position, the Alien's pathing toward the player, and dispatches player commands. Structuring the Alien's movement as its own subclass of Character (with its own room-tracking and pathing logic) made it straightforward to give the alien differently-behaved AI without duplicating the movement code Ripley uses.

## Where I Could Improve

Being a from-scratch C++ project with raw pointers for all game objects (a requirement of the assignment), memory management took real discipline - if I did this again outside of an academic setting I'd reach for smart pointers instead of manually pairing every new with a delete.

## What I Learned

This was one of my first real experiences designing a class hierarchy before writing implementation code, rather than growing structure organically - the assignment required a UML diagram before any code, and having that up front made dividing work between two people much cleaner than it would have been otherwise.
