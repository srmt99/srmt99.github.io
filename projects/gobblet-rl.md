---
layout: project
title: Learning the Game of Gobblet (BSc Thesis)
eyebrow: Reinforcement learning
description: "Learning the Game of Gobblet with reinforcement learning — BSc thesis project: self-play Monte-Carlo training, MCTS/minimax search and a pygame GUI."
permalink: /projects/gobblet-rl.html
---

My BSc thesis project: an agent that learns to play Gobblet from scratch through reinforcement learning.

<img class="detail-img" src="{{ '/data/RL_gobblet.jpg' | relative_url }}" alt="Learning the game of Gobblet with reinforcement learning">

- Implemented the full game — rules, legal moves and terminal-state detection for the nested-piece board — with a pygame GUI for playing and watching the agent.
- Generated Monte-Carlo self-play episodes to train a neural-network value function, and used it inside MCTS/minimax alpha–beta search to pick moves despite a branching factor of ~40.
- The agent learns purely from self-play, without hand-coded rules or strategy; the trained model is loaded in the GUI to play games.

Code: [GitHub](https://github.com/srmt99/Gobblet-RL){: target="_blank" rel="noopener"}.
