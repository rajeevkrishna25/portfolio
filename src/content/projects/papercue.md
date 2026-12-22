---
name: "PaperCue"
description: "Describe the exam paper you need in plain English and get a structured CBSE question paper, ready to edit and export."
category: "AI product"
featured: true
order: 2
skills: ["React", "TypeScript", "FastAPI", "LLMs", "Supabase"]
icon: "paper"
---

## Overview

PaperCue lets teachers describe the exam paper they need in plain English. It generates a fully structured CBSE question paper with an LLM and opens it in a Word-like editor.

## What I built

- Section A–E CBSE papers with correct marks, difficulty distribution and sub-questions
- Inline LaTeX equations and chemical formulas rendered with KaTeX
- Bring Your Own Key through OpenRouter: switch models without restarting the backend
- Pydantic-validated structured output, with automatic retries when the model returns bad data
- Papers saved automatically and exportable to DOCX

## Stack

React, TypeScript, Vite, TipTap, Tailwind CSS and shadcn/ui on the front end; FastAPI, SQLAlchemy, Alembic and Pydantic v2 on the back end; Supabase auth; SQLite in development and PostgreSQL with pgvector in production. Models via OpenRouter, local Ollama or Anthropic Claude.
