import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { AgentState } from "./state";
import { RESEARCH_PROMPT, ANALYZE_PROMPT, DECIDE_PROMPT } from "./prompts";
import { z } from "zod";

// 4 models in priority order — each has its own daily quota bucket
const MODEL_IDS = [
  "gemini-3.5-flash",      // primary   — Stable, most capable (released May 2026)
  "gemini-3.1-flash-lite", // fallback 1 — Stable, frontier-class at lower cost
  "gemini-2.5-flash",      // fallback 2 — Stable, solid price-performance
  "gemini-2.5-flash-lite", // fallback 3 — Stable, fastest & cheapest in 2.5 family
];

function buildModel(modelId: string) {
  return new ChatGoogleGenerativeAI({ model: modelId, temperature: 0 });
}

/** Invoke with automatic fallback across all 4 models */
async function invokeWithFallback(prompt: string): Promise<string> {
  let lastError: unknown;
  for (const modelId of MODEL_IDS) {
    try {
      const model = buildModel(modelId);
      const response = await model.invoke(prompt);
      console.log(`[agent] Used model: ${modelId}`);
      return response.content as string;
    } catch (err: any) {
      console.warn(`[agent] Model ${modelId} failed: ${err?.message?.slice(0, 80)} — trying next`);
      lastError = err;
    }
  }
  throw lastError;
}

/** Invoke structured output with automatic fallback across all 4 models */
async function invokeStructuredWithFallback<T>(
  prompt: string,
  schema: z.ZodType<T>,
  name: string
): Promise<T> {
  let lastError: unknown;
  for (const modelId of MODEL_IDS) {
    try {
      const model = buildModel(modelId).withStructuredOutput(schema, { name });
      const response = await model.invoke(prompt);
      console.log(`[agent] Used model (structured): ${modelId}`);
      return response as T;
    } catch (err: any) {
      console.warn(`[agent] Model ${modelId} (structured) failed: ${err?.message?.slice(0, 80)} — trying next`);
      lastError = err;
    }
  }
  throw lastError;
}

async function searchTavily(query: string) {
  const response = await fetch("https://api.tavily.com/search", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      api_key: process.env.TAVILY_API_KEY,
      query,
      search_depth: "basic",
      include_answer: true,
    }),
  });
  if (!response.ok) return "Search failed";
  const data = await response.json();
  return data.answer || data.results.map((r: any) => `${r.title}: ${r.content}`).join("\n");
}

export const researchNode = async (state: typeof AgentState.State) => {
  let prompt = RESEARCH_PROMPT.replace("{company}", state.company);

  if (process.env.TAVILY_API_KEY) {
    const searchResult = await searchTavily(`Financial and business research on ${state.company} stock`);
    prompt = `${prompt}\n\nSearch Results:\n${searchResult}`;
  }

  const researchData = await invokeWithFallback(prompt);
  return { researchData, logs: ["Research completed."] };
};

export const analyzeNode = async (state: typeof AgentState.State) => {
  const prompt = ANALYZE_PROMPT
    .replace("{company}", state.company)
    .replace("{researchData}", state.researchData);

  const analysisData = await invokeWithFallback(prompt);
  return { analysisData, logs: ["Analysis completed."] };
};

export const decideNode = async (state: typeof AgentState.State) => {
  const schema = z.object({
    decision: z.enum(["INVEST", "PASS"]),
    confidence: z.number().min(0).max(100),
    reasoning: z.array(z.string()),
  });

  const prompt = DECIDE_PROMPT
    .replace("{company}", state.company)
    .replace("{analysisData}", state.analysisData);

  const verdict = await invokeStructuredWithFallback(prompt, schema, "InvestmentDecision");
  return { verdict, logs: ["Decision reached."] };
};
