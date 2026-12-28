---
layout: project
title: Portal CAPTCHA Solver
eyebrow: Personal project
description: Portal CAPTCHA Solver — a Keras CNN classifying single CAPTCHA letters (99.7% test accuracy) and assembling full CAPTCHA strings.
permalink: /projects/captcha-solver.html
---

A convolutional neural network that reads the individual letters of a portal's CAPTCHA images.

<img class="detail-img" src="{{ '/data/CAPTCHA_solver.jpg' | relative_url }}" alt="Portal CAPTCHA solver">

- Trained on 46,000 labeled single-character images (24 letter classes, 40&times;30 pixels), normalized and split 70/30 into train/test with a validation split during fitting.
- Keras/TensorFlow CNN — three convolution/pooling blocks (16/32/32 filters), a 128-unit dense layer and a 24-way softmax, Adam optimizer, 12 epochs with TensorBoard logging — reaching 99.7% per-character test accuracy.
- At inference, a full CAPTCHA image is sliced into five letter tiles, each classified independently and concatenated into the recognized string.

Code: [GitHub](https://github.com/srmt99/machine-learning/tree/master/captcha-conv){: target="_blank" rel="noopener"}.
