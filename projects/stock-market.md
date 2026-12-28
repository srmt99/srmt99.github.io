---
layout: project
title: Stock Market Predictor
eyebrow: Research project
description: Stock Market Predictor — RNN/LSTM models forecasting next-day prices on the Iranian stock market, exploiting cross-stock correlations.
permalink: /projects/stock-market.html
---

A research project on predicting next-day stock prices on the Iranian stock market with recurrent neural networks.

<img class="detail-img" src="{{ '/data/stock.jpg' | relative_url }}" alt="Stock market predictor">

- Built features from each stock's recent price window (OHLCV with daily returns, normalized per window) from cleaned daily data of many listed symbols and market indices.
- Extended the inputs with each stock's rolling correlations to the whole market (40-day correlation windows, top-10 markets retained), comparing correlation-aware inputs against single-stock windows.
- Experimented systematically with linear models and 1&ndash;2-layer LSTM architectures, history windows, feature sets, regularization and hyperparameters; the best models predicted some stocks' next-day prices to ~5% error.
