---
title: SensAI
year: 2025 – now
role: AI Product Manager & UX Lead
tags: [AI product, LLM pipeline, Conversational UX, Shipped]
---

## The problem

Most high school and college students pick a career path with very little to go on. Career advice is either generic or locked behind a counselor's calendar. SensAI is an AI career advisor that takes a student from "I have no idea" to a personal roadmap they can act on.

## What I owned

Everything from discovery to launch: roadmap, OKRs, user research, UX/UI design, and the build itself, over 5 agile sprints.

## The journey

I designed a 5-stage flow (the Signal Scan) that moves a student through:

- **Strengths discovery**: what they're good at and drawn to
- **Option mapping**: careers that fit, shown as a mind map
- **Skill planning**: where to invest time first
- **Roadmap**: a personalized plan grounded in real job data
- **Interview readiness**: checkpoints before they apply

## Under the hood

A stateful LLM pipeline with three steps: a turn interpreter that classifies what the student means, a response composer, and a memory updater that keeps a persistent student profile. The guidance gets more personal the longer a student uses it. Recommendations draw on O*NET labor market data, with regional fallback datasets for the US, India, Saudi Arabia and Japan.

The design challenge was making that memory visible without making it creepy or overwhelming, so the student profile shows *what SensAI has learned* in plain language.

## Iterating from beta

Beta feedback drove v2: I reordered the conversation flow, restructured the LLM API calls, cut features that weren't pulling their weight, and fixed the UI spots where students were dropping off.

## Shipping without an engineering team

I built it myself in Next.js, React and TypeScript, with authentication, persistence and offline sync, deployed on Vercel.

## Outcome

- First institutional pilot live at a school in India, with active student users
- 3 more school pilots targeted for Fall 2026
