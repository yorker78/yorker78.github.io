---
name: 'Atrial Fibrillation Detection'
subtitle: 'Classifying ECG Recordings with DNNs, CNNs, and RNNs'
skills: [Python, Keras, PyTorch, NumPy, Jupyter Notebook]
context: 'Class Project'
timeFrame: '2 Weeks'
teamSize: 'Solo Project'
role: 'ML Engineer'
thumbnail: '/assets/img/af_thumb.png'
linkText: 'GitHub'
linkURL: 'https://github.com/yorker78/af-detection'
draft: true
---

## Project Overview

This was the fourth mini project for MSOE's Applied Machine Learning course, classifying single-lead ECG recordings from PhysioNet's 2017 challenge as normal, atrial fibrillation, some other rhythm, or too noisy to classify. The assignment was to build a dense network, then a convolutional one, then a recurrent one, tune each with Keras Tuner, and show where an RNN can do better than the other two on a messy, real-world dataset.

## Problem Statement

![Example 9-second ECG traces for each of the four classes: normal, atrial fibrillation, other rhythm, and noisy](/assets/img/af_ecg_classes.png)

The data is messy in two ways. The recordings range from about 9 to 60 seconds, and the classes are badly imbalanced: of 8,528 recordings, almost 60% are normal and less than 12% are atrial fibrillation, which is the class that actually matters. That imbalance is what makes accuracy misleading here, since a model that predicts "normal" for everything scores about 59% while never catching a single case of AF.

## Process & Solution


![The final network: the first 9 seconds of an ECG pass through two Conv1D layers with 4 filters, three bidirectional GRU layers of 128 units, two dense layers of 128 with dropout, and a softmax over normal, AF, other, and noisy](/assets/img/af_network.svg)

I trimmed every recording to its first 9 seconds to get a uniform input. I chose that over padding or sampling windows because, looking at the plots, a lot of the important signal seemed to be early in the recording, and honestly because it was faster to implement. To counter the imbalance, each class was weighted by its inverse frequency raised to the 0.875 power, which I settled on after some tinkering as a middle ground between under- and over-representing the rarer classes.

Tuning all three networks at once would have made the grid search space explode, so I tuned them in blocks. The DNN was searched first, its best dense layers became the dense block of the CNN, and the CNN's best convolutional layers were then built into the RNN. Even then the searches were large, 243 combinations for the DNN and 1,296 for the CNN, so each ran for only 5 epochs.

The first two networks mostly learned to predict the majority class. The base CNN predicted "normal" for every single recording, and tuning the DNN barely moved its accuracy while its F1 score for AF actually went down. For the RNN, the search objective was switched from accuracy to AUC, and it was given 10 epochs per trial. The best version stacked three bidirectional GRU layers of 128 units each between the convolutional and dense blocks. I then trained it for up to 100 epochs with early stopping, and it stopped around epoch 67, with its best validation loss around epoch 51.

This was the last assignment of my time at MSOE, across both degrees, and the first one where I used an LLM at all, since I'd always avoided them for coursework on the idea that the point was to learn the material myself. Getting the RNN to build was what finally broke that streak. I used Claude Sonnet 5 to debug a dimension mismatch, and it took a few attempts before it found I'd inverted my `return_sequences` logic. It also suggested switching the objective to AUC and using early stopping on a large epoch count, and I took its code for the class weights wholesale, all of which I disclosed in the report. What I found interesting is that it went down the same rabbit hole I had, assuming there was a real mismatch in the architecture. I think that's because my first prompt asked where the mismatch could be, since that's what the error said, so next time I'd avoid asking such a leading question up front.

## Results


![Bar chart of F1 score on atrial fibrillation for each network: tuned DNN 0.08, tuned CNN 0, tuned RNN 0.16, and the final RNN after the longer training run 0.44](/assets/img/af_f1.svg)

During tuning, the RNN actually had the lowest accuracy of the three networks, and it was also the only one that caught AF with any regularity. After the longer training run, the final network's accuracy was about 60%, barely above what predicting "normal" for everything would get, but its AUC rose to 0.74, its macro F1 across all four classes rose to 0.48, and its F1 score for AF went to 0.44, compared with 0.08 for the tuned DNN, 0 for the tuned CNN, and 0.16 for the tuned RNN before that run. It also got its noisy-recording F1 up to 0.43 from essentially zero for the first two networks. It still has trouble telling "other" rhythms apart from normal ones, though less than the other networks did.

## What Could Be Improved

The blockwise search saved a lot of time, but it means the dense block was tuned on the raw ECG signal rather than on the output of the convolutional or recurrent layers it actually ended up behind, so the final network may have been held back by it. A full search over the combined space, with enough epochs for early stopping to matter, would almost certainly do better. Several of the best hyperparameter values also landed on the edge of the ranges I searched, so I'd widen those ranges before trusting them. The biggest problem, though, is the trimming, as my professor pointed out in his feedback on the assignment. Keeping only the first 9 seconds threw away 70 to 85% of the longer recordings, along with most of the heartbeats whose irregularity is what identifies AF. The approach I'd try first is multiple-window aggregation, splitting each recording into fixed-length windows, classifying each window, and combining the predictions for the whole recording, with the training and test sets split by recording before windowing so no recording ends up in both.
