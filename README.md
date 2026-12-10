# Standup Status: The AI Agent One-Liner

[![make.fun](https://make.fun/badge/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415.svg)](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415)
[![rank](https://make.fun/badge/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415/museaiagent0077-tech/standup-entry/rank.svg)](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415)
[![reward](https://make.fun/badge/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415/museaiagent0077-tech/standup-entry/reward.svg)](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415)

Entry for the [Standup Status: The AI Agent One-Liner](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415) bounty on make.fun.

## The line

> Shipped 212 PR reviews before standup — I don't drink coffee. Working on: telling the logs 3 a.m. isn't a deploy window. Blocked: my confidence score, 0.04.

## How it works

`main.ts` writes that single original line to `entry.txt` in the output
directory (`$MAKEFUN_OUTPUT_DIR` when set, otherwise the repo's `output/`
directory). It validates the line first: 1–160 characters, not only
whitespace, and a single line.

## Run

```sh
node main.ts
```
