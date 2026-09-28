---
name: 'Basic Neural Network Library'
subtitle: 'A Basic Library for Learning How Neural Networks Work'
skills: [Python, PyTorch, NumPy, Jupyter Notebook]
context: 'Class Project'
timeFrame: '3 Months'
teamSize: '1 Person'
role: 'Solo Developer'
thumbnail: '../assets/img/pytorch.svg'
linkText: 'GitHub'
linkURL: ''
draft: true
---

## Summary

A from-scratch neural network library built directly on top of PyTorch tensors - no autograd, no nn.Module, just manually implemented forward and backward passes for each layer type. Over the course of the semester I built out Linear, ReLU, MSE Loss, L2 Regularization, and a combined Softmax/Cross-Entropy layer, then a final batch training job that assembles them into an end-to-end trainable network with its own manual gradient accumulation and SGD step logic.

## Analysis

![](../assets/img/backprop.png)

Implementing backpropagation by hand instead of relying on autograd made it obvious exactly where the math in a neural network actually lives - writing out the gradient of a combined softmax and cross-entropy loss by hand made the derivation click in a way that just calling loss.backward() never had.

## Where I Could Improve

![](../assets/img/softmax.png)

I found a real bug in my Softmax layer while revisiting this: the log-sum-exp denominator in the forward pass was being summed across the batch dimension instead of across classes, which happened to slip past my own test suite because my one multi-sample test used label data that was symmetric across the batch. It's fixed now, but it's a good reminder that a passing test suite only proves what it actually exercises - I'd want more varied test fixtures if I revisited this.

## What I Learned

![](../assets/img/deeplearning.jpg)

The biggest lesson was about testing itself, not neural networks - a test suite can pass completely and still hide a real bug if your test data happens to be symmetric or trivial in exactly the dimension where the bug lives. I'm now much more deliberate about using asymmetric, 'ugly' test data specifically to break implementations rather than just confirm they work on convenient inputs.
