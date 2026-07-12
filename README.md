# AI Investment Research Agent

A full-stack, AI-powered investment research application built with Next.js, LangGraph, and Google Gemini. The agent autonomously gathers intelligence on a company, analyzes the signals, and produces a structured investment verdict ("INVEST" or "PASS") with reasoning.

## Overview

This application demonstrates a practical use of AI Agents (via LangGraph) to automate financial research. Instead of relying on a single prompt, the logic is divided into specialized nodes:
1. **Research Node**: Gathers raw data using Tavily Search (or falls back to Gemini's internal knowledge).
2. **Analysis Node**: Synthesizes the raw data into structured categories (Financial Health, Growth Trends, Risks, etc.).
3. **Decision Node**: Acts as the "Chief Investment Officer", outputting a strictly typed JSON verdict with a confidence score and reasoning.

The UI tracks this progress live using Server-Sent Events (SSE).

## How to run it

### Prerequisites
- Node.js 18+
- A Google Gemini API Key (`GOOGLE_API_KEY`)
- (Optional) A Tavily API Key for live web search (`TAVILY_API_KEY`)

### Setup Steps
1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
2. Copy the `.env.example` file to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
3. Add your API keys to `.env.local`.
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## How it works

- **Frontend (Next.js App Router)**: Built with React, Tailwind CSS, and Lucide icons. It features a clean, minimal aesthetic. The search form triggers a fetch request to the backend.
- **Backend (Next.js API Route)**: The `/api/research` endpoint handles POST requests. It instantiates the LangGraph workflow and streams the events back to the client using Server-Sent Events (SSE).
- **AI Agent (LangGraph & Gemini)**: The logic resides in `src/lib/agent/`. We define the state (`state.ts`), prompts (`prompts.ts`), and node implementations (`nodes.ts`). The graph (`graph.ts`) orchestrates the sequential execution.

## Key decisions & trade-offs

1. **LangGraph vs. Simple Chains**: We chose LangGraph to modularize the agent. While a simple LLM chain could technically do this in one prompt, a graph architecture makes the application extensible (e.g., adding a "human-in-the-loop" node or branching logic based on the research results).
2. **Server-Sent Events (SSE) vs. WebSockets**: Next.js API Routes don't natively support WebSockets without custom server setups. SSE provides a lightweight, unidirectional stream perfect for sending live progress updates from the LangGraph execution to the UI.
3. **Structured Output Enforcement**: We use LangChain's `.withStructuredOutput` alongside Zod in the final node to ensure the LLM returns a strict JSON object (INVEST/PASS). This prevents frontend rendering errors that typically occur with raw string parsing.

## Example runs

- **Input**: `Apple`
  - *Research*: Pulls recent iPhone sales, Vision Pro adoption, and services revenue growth.
  - *Analysis*: Highlights strong cash flow and brand loyalty, but notes risks in geopolitical supply chains.
  - *Verdict*: `INVEST` (Confidence: 85) - "Strong free cash flow generation; expanding services margin."

- **Input**: `Peloton`
  - *Research*: Identifies declining subscriber base, heavy debt, and recent leadership changes.
  - *Analysis*: Flags severe financial health issues and shrinking total addressable market.
  - *Verdict*: `PASS` (Confidence: 90) - "Unsustainable cash burn; lack of clear competitive moat post-pandemic."

## What I would improve with more time

1. **Multi-Agent Debate**: Add a "Devil's Advocate" node that critiques the initial analysis before the final decision is made.
2. **RAG Integration**: Connect the research node to actual SEC filings (10-Ks, 10-Qs) using a vector database for higher fidelity data.
3. **Persistent History**: Store past runs in a database (like PostgreSQL with Prisma) and display them in a user dashboard.
4. **Enhanced UI Animations**: Use Framer Motion for more complex orchestrations, though the current CSS transitions provide a solid baseline.
