---
name: 'On-Disk B-Tree'
subtitle: 'B-Tree Storage Engine in C++'
skills: [C++, CMake, GTest, CLion]
context: 'Class Project (Distributed Storage Systems)'
timeFrame: '13 Weeks'
teamSize: 'Solo Project'
role: 'Developer'
thumbnail: '../assets/img/btree.png'
linkText: 'GitHub'
linkURL: ''
draft: true
---

## Summary

A solo project for a Distributed Storage Systems course: an on-disk B-Tree storage engine written in C++, with configurable page size and node width from the command line, a full GTest suite, and a GraphViz export for inspecting the tree structure. My last experience writing "real" C++ was almost a decade prior, so getting even basic pointer logic to compile cleanly took longer than expected - enough that partway through I switched to Java to make faster progress, before switching back to C++ once I found that forcing the JVM to flush every write to disk for accurate performance testing pushed test runs well past two hours.

## Analysis

![](../assets/img/btree-analysis.png)

The part I find most interesting looking back is the performance testing harness - reads and writes benchmarked from 100 up to 1,000,000 operations, across two page sizes, with a full system restart between the write and read passes of each trial so the OS disk cache wasn't quietly making the numbers look better than they'd be in practice.

## Where I Could Improve

![](../assets/img/c++.svg)

The GraphViz export only really holds up at a small scale - past roughly a hundred records it quickly becomes illegible, since GraphViz downscales the whole image rather than letting you inspect part of the tree. It was more of an honest footnote than something I set out to fix, but worth knowing if you try to visualize a larger tree yourself.

## What I Learned

The biggest lesson was how big the gap is between thinking you understand a data structure and actually implementing it. I felt like I already understood B-Trees going in - they're really just binary trees with array-like nodes - but actually writing one, including relearning the difference between a stack pointer and a heap pointer along the way, turned out to be enough of a headache that I never got past the storage layer to the distributed key-value store the rest of the assignment called for. That's why this project is framed as an on-disk B-Tree implementation rather than a distributed store: the B-Tree is genuinely the whole thing I finished.
