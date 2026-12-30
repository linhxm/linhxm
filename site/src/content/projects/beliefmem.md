---
kind: "research"
date: "2026-11"
when: "Dec 2026"
title: "BeliefMem: Memory for Hidden Objects in Self-Driving"
url: "https://github.com/linhxm/BeliefMem_AD"
tools: ["PyTorch","Numba","nuScenes","CenterPoint"]
summary: "When a pedestrian disappears behind a truck, the car has to remember where they probably are. BeliefMem is a small learned filter for that. For objects hidden at least one second, its position error is **1.33 m against 1.62 m** for GRU, Transformer and Mamba, with 5 to 6 times fewer parameters."
---

#### The problem

A self-driving car loses sight of people and vehicles all the time. For each hidden object it needs three answers: where it probably is, how sure that guess is, and whether it is still there.

#### The idea

BeliefMem keeps the structure of a classical tracking filter with three motion modes: standing still, moving steadily and manoeuvring. A small network reads the context and sets the filter's parameters. The physics stays readable and the network stays small.

A second version rewrites the filter as a parallel scan. It trains in parallel and gives exactly the same answer as the step-by-step version. Running live, it takes 6 to 9 microseconds per object per frame.

#### Results

nuScenes validation set with real CenterPoint detections, on frames where the object has been hidden for at least one second. Average of three seeds.

| Model | Parameters | Position error | NLL |
|---|---|---|---|
| **BeliefMem** | 10,969 | **1.33 m** | **1.98** |
| GRU | 51,270 | 1.62 m | 3.04 |
| Transformer | 68,294 | 1.62 m | 3.23 |
| Mamba | 66,184 | 1.63 m | 3.27 |

#### What it taught me

I also measured how much each extra source of information could help: maps, lanes, traffic, raw LiDAR and messages from other cars. What remains of the error comes from what the car's own sensors cannot see, so a bigger model would not remove it. On whether an object is still there, BeliefMem is level with the deep models (0.933 against 0.941 AUROC).
