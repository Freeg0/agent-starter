# agent-starter

Prototype of an autonomous AI agent pipeline designed to **formulate** hypotheses from a corpus, **verify** their novelty (via web or arXiv search), and **document** the results.

## Repository Structure

- `backend/` — Node.js + TypeScript API orchestrating the agents (execution, retrieval, verification)  
- `agent/` — Core agent logic (prompting, hypothesis → verification loop)  
- `frontend/` — Minimal React UI to launch a session and visualize evidence  
- `examples/` — Scripts for extracting arXiv articles and minimal scraping utilities  

**Tech stack:** Node.js, TypeScript, Express, LangChain (or compatible), Pinecone/Chroma (vector DB), React, Vite

---

## Goal

Demonstrate, within 1–2 days, an agent capable of:

1. Reading a corpus (e.g., arXiv abstracts)  
2. Generating 3 original hypotheses  
3. Verifying that they do not appear in arXiv through automated search  
4. Producing a short report (hypothesis + evidence + novelty score)

---

## Quick Local Setup

1. Clone the repository  
2. `cd backend` → `pnpm install` (or `npm install`)  
3. Configure environment variables (`OPENAI_API_KEY`, `VECTOR_DB_KEY`, etc.)  
4. Run `pnpm dev` for the backend, and `pnpm dev` in `frontend` for the UI

---

## License

MIT — feel free to fork, adapt, and experiment.