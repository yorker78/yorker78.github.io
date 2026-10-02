---
name: 'On-Disk B-Tree'
subtitle: 'B-Tree Storage Engine in C++'
skills: [C++, CMake, GTest, CLion]
context: 'Class Project'
timeFrame: '6 Weeks'
teamSize: 'Solo Project'
role: 'Developer'
thumbnail: '/assets/img/btree.png'
linkText: 'GitHub'
linkURL: 'https://github.com/yorker78/on-disk-b-tree'
draft: true
---

## Project Overview


![GraphViz render of a tree built from 30 random keys, three levels deep, with each node's keys between the pointers to its children|invert](/assets/img/btree_tree.svg)

This is an on-disk B-tree storage engine I wrote in C++ for MSOE's Distributed Storage Systems course. It stores key/value pairs in fixed-size pages of a single file, with the page size and node width configurable from the command line, and it comes with a GTest unit test suite, a randomized read and write benchmark harness, and a GraphViz export for seeing the shape of the tree.

## Problem Statement

B-trees are how databases keep data on disk searchable without reading the whole file, and the assignment was to build one where every node is a page on disk rather than an object in memory. The standard page size is 4KB, but my laptop uses a 16KB page size, so I was also asked to find out whether there was a measurable difference in performance between the two.

## Process & Solution


![Page layout to scale for a 4 KB page: page 0 holds the root page index and node count, and each node page holds 12 bytes of index, occupancy, and leaf flag, 30 child page indices, and 29 key/value pairs of 64 bytes each, with the rest padding](/assets/img/btree_page.svg)

Each node takes up exactly one page. The file starts with a header page that was only supposed to hold the index of the root node, but I also stored the number of nodes there, since the rest of the page was going unused and it made allocating new nodes simple. The spec also called for each node to store its parent's index. I stored the node's own index instead, first for debugging and then because it was convenient, followed by its occupancy, whether it's a leaf, the indices of its children, and its key/value pairs.

I kept all of the recursion inside the tree class rather than the nodes, so that file I/O happens in exactly one place. It also helps with memory, since each node is a full page of data and walking the tree can end up holding a lot of it. Both recursive operations are tail-recursive, so if my understanding of the C++ runtime is right, each call reuses the same stack frame instead of stacking up nodes. Splitting a node was the hardest part. I first tried to do it while only holding one node in memory at a time, which turned out to be more than I could manage, so I allowed myself three: the parent, the child being split, and the new node.

Testing happened three ways. GTest covers serializing nodes to and from binary against the expected bytes, which I had to write out by hand for every test case and was tedious in its own right, inserting into and splitting nodes, and reading and writing the tree itself, though those tree tests aren't fully independent since I didn't have time to mock out the filesystem. GraphViz renderings of the tree caught a number of bugs by letting me see whether the structure made sense, but generating them was slow enough that I had to pull them out of the benchmarks after they ran out of memory at a million writes on 16KB pages. The slowest method was comparing the raw files against what I expected byte by byte with `hexdump -C`, which was also the most helpful when I asked for help.

My roommate, an embedded engineer, found most of my C++ issues almost immediately and helped me read the binary files much faster than I could on my own. I also leaned on a GeeksforGeeks walkthrough of B-tree insertion after my own version, which binary searched within each node, kept breaking, though I later realized most of those errors were poor programming practice rather than the approach itself.

## Results

![Histogram of write times with 4 KB and 16 KB pages. The 4 KB writes cluster tightly around 0.18 to 0.20 milliseconds, while the 16 KB writes split into two peaks near 0.17 and 0.23 milliseconds](/assets/img/btree-analysis.png)

The benchmark harness runs random reads and writes with unique keys at sizes from 100 up to 1,000,000, and I did a full system restart between the write and read passes of each trial so the disk cache couldn't make the reads look better than they really were. As the data grew, reads pulled further ahead of writes, and at a million operations on 4KB pages the most common write took about three times as long as the most common read. Between page sizes, 16KB writes were faster on average but less consistent, while 4KB writes almost always stayed under 0.2ms. Reads were clearer, with 4KB consistently faster. My best explanation is that on a machine with 16KB pages, reading one 4KB node pulls the next three nodes in the file into the cache without being asked.

## What Could Be Improved

![|120](/assets/img/c++.svg)

My C++ was a lot rustier than I expected. I'd taken MSOE's object-oriented C++ course a year or two before, but going back to my notes from it didn't help much, and most of my trouble came down to pointers. Odd node widths like 31 kept causing off-by-one errors, and rather than track them down I forced the width to always be even, which wastes some space in every page. The tree also isn't crash safe. Splitting a node takes four separate writes, for the parent, the child, the new node, and the header, so a crash partway through could leave the file corrupted. A GraphViz render would probably show the damage, but there's nothing in place to recover from it.

I also wanted to use `mmap` instead of `fstream` for the file access, but I was far enough behind by then that I couldn't afford another detour. And since the page size affects reads that much, I'd like to try laying out the file so a node's likely children sit right next to it, which should mean fewer trips to the disk on the way down the tree.
