---
layout: page
title: CMS
description: Machine-learning based anomaly detection and real-time trigger pipelines for the CMS experiment at CERN.
img: assets/img/cms-logo.png
importance: 1
category: work
related_publications: false
---

The [CMS experiment](https://home.cern/science/experiments/cms) at the CERN Large Hadron Collider records proton-proton collisions at a rate of 40 MHz. Only a tiny fraction of these events can be stored, so the Level-1 trigger, implemented in FPGAs, has to decide within a few microseconds which events to keep.

At ETH Zurich I work on bringing **machine learning into this real-time decision**:

- **Anomaly detection in the Level-1 trigger.** Neural networks that flag unusual collision events without being trained on a specific new-physics signal, running with nanosecond-scale latency on FPGAs.
- **Quantization-aware training.** Tools such as [QKerasV3](/projects/qkerasv3/) to compress networks so that they fit the latency and resource budget of trigger hardware.
- **CMS Machine Learning community.** Contributions to the CMS Machine Learning knowledge group.
