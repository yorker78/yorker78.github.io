---
name: 'Neural Network Library'
subtitle: 'Hand-Written Backpropagation on PyTorch Tensors'
skills: [Python, PyTorch, NumPy, Jupyter Notebook]
context: 'Class Project'
timeFrame: '8 Weeks'
teamSize: 'Solo Project'
role: 'ML Engineer'
thumbnail: '/assets/img/pytorch.svg'
linkText: 'GitHub'
linkURL: 'https://github.com/yorker78/nn-lib'
draft: true
---

## Project Overview

![](/assets/img/deeplearning.jpg)

This is a small neural network library I built over a series of labs in MSOE's Deep Learning course, which was my first real experience with neural networks and with PyTorch. It runs on PyTorch tensors but doesn't use autograd or any of PyTorch's layers. Every layer, including linear, ReLU, MSE loss, L2 regularization, and a combined softmax and cross-entropy loss, implements its own forward and backward pass, and a network class chains them together and trains them with stochastic gradient descent.

## Problem Statement


![Softmax probabilities for three classes, A, B, and C, as A's logit rises from -6 to 6, with B's logit fixed at 1 and C's at 0. A's probability climbs in an S-curve toward 1 while B's and C's fall toward 0, and the three always sum to 1](/assets/img/softmax.svg)

The point of the labs was to understand what autograd is doing by doing it yourself. For each layer I had to derive the gradients, implement them, and test them, and at the end, use the finished library to redo two earlier labs that had originally been built with PyTorch's own tools: a simple network that learns to rotate points in 2D, and an image classifier.

## Process & Solution

![Diagram of a fully connected network with three inputs, hidden layers of four, four, and three nodes, and one output, with an arrow pointing from the output back to the inputs|invert](/assets/img/backprop.png)

I derived each layer's gradients by hand on paper first, then wrote the unit tests from those same derivations, which is why most of the tests use a single sample and small, easy numbers I could work out myself. The library stores samples as columns rather than rows, so every sum and mean has to run along the right axis, and the assignment combined softmax with cross-entropy into one layer, since their derivatives are much simpler together than apart.

## Results


![Training and testing accuracy on Fashion-MNIST over 50 epochs with the fixed library, climbing to about 85% on training data and 83% on test data](/assets/img/nn_fmnist_accuracy.png)

The library worked on the rotation lab. The network's two weight matrices multiplied out to within a few thousandths of the actual rotation matrix. I tried to push it further by tuning hyperparameters, but the only thing that consistently helped was widening the hidden layer, which also scaled the result by 2, so I trained for many more epochs instead.

The image classifier was a different story. On CIFAR-10, the loss started around 5×10¹⁹ and the accuracy sat at exactly 100% for both training and testing across all 1,000 epochs, which isn't something a real model does. I already knew the softmax layer's forward pass was summing across the batch instead of across the classes when I turned it in, and I told my professor at the time. After the class was over, I went back through it with Claude, and it turned out the backward pass was wrong too. It used the raw inputs where it should have used the softmax probabilities, and my tests passed anyway because they came from the same hand derivation as the code. Both are fixed now, with the gradients checked against PyTorch's autograd, but re-running the classifier afterward showed they weren't the whole story. The network was collapsing to the same output for every image. Its weights started at a scale far too large for the number of inputs, so the first few steps blew up the loss and switched off every ReLU, and the accuracy calculation counted the resulting ties as correct, which is where the 100% came from. The layers were also overwriting each other's gradients instead of adding them together, so the regularization never took effect. With all of that fixed, the same network reaches 83% test accuracy on Fashion-MNIST and 49% on CIFAR-10 after 50 epochs.

## What Could Be Improved


![Computation graph of the image classifier: input, linear, ReLU, linear, and softmax with cross-entropy against the labels, summed with L2 regularization into the loss, with dashed arrows carrying gradients backward through each layer](/assets/img/nn_graph.svg)

The tests are what I'd change. Tests I derived by hand from the same math as the implementation could only ever confirm that the code matched my derivation, not that the derivation was right, and single-sample tests with symmetric labels couldn't catch anything that depended on the batch dimension. Checking every layer against autograd or a numerical gradient from the start, with batches of more than one sample and labels that differ between them, would have caught both bugs before the image classifier ever ran.
