---
name: 'Hunt the Xenomorph'
subtitle: 'Alien-Themed Hunt the Wumpus in C++'
skills: [C++, CMake, CLion]
context: 'Class Project'
timeFrame: '3 Weeks'
teamSize: '2 People'
role: 'Character & Controller Developer'
thumbnail: '/assets/img/xeno.png'
linkText: 'GitHub'
linkURL: 'https://github.com/yorker78/hunt-the-xenomorph'
draft: true
---

## Project Overview


![The game's help screen in a terminal, introducing Ripley as the last survivor of the Nostromo trying to escape the Xenomorph](/assets/img/xeno_intro.png)

This is a text-based take on the classic Hunt the Wumpus, reskinned around the Alien movies, that a classmate and I built for MSOE's procedural and object-oriented C++ course. You play Ripley, working your way through a ship to track down a Xenomorph using clues from the rooms around you, with items like a flamethrower, a loader suit, and a motion tracker, and hazards like airlocks to avoid.

## Problem Statement

The assignment had a lot of specific rules. The map had to have between 25 and 60 rooms without being a simple rectangle, the game had to be winnable through logic using clues from neighboring rooms rather than luck, and both the hazards and the weapons had to be built with inheritance. Every game object also had to be created and passed around through pointers, with exactly one `delete` for every `new`, to give us practice managing memory by hand.

## Process & Solution


![Class diagram of the Command pattern: the game controller maps each typed letter or word to one of 12 commands, all derived from an abstract Command with isAllowed, execute, and printCommand, grouped into movement, items, and game controls](/assets/img/xeno_commands.svg)

I wrote the characters, Ripley and the Alien, and the game controller that runs the turn loop, while my classmate built the rooms and items. The map was the hardest part to get right. We wanted it to be essentially a 5x5 square, but with each row offset from the ones next to it, so a room's neighbors aren't the ones you'd expect from a normal grid. Generating that turned out to be more difficult than it needed to be, and I think the way we framed it is a big part of why.

For handling input, I used the command pattern. Every action the player can take, from moving in each direction to firing the flamethrower or opening an airlock, is its own command class, and the controller just figures out which one the player typed and runs it. That meant adding a new action was a matter of writing one new class rather than growing a giant conditional in the game loop.

## Results


![A terminal session in debug mode: after each move the game prints the full ship map, with R for Ripley and A for the Alien, along with clues like hearing a rush of air to the east](/assets/img/xeno_debug.png)

The game worked, including the debug mode the assignment required, which shows the full map of the ship and updates it with every action. The Alien also moved toward the player every turn. The problem is that the spec said the monster wasn't supposed to move, and both of us missed that when we read it.

## What Could Be Improved

The moving Alien was the most fun part to build, and it was against the rules. I'd read the spec more carefully before building anything, and hold the cool ideas up against it before committing to them.
