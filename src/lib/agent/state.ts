import { BaseMessage } from "@langchain/core/messages";
import { Annotation } from "@langchain/langgraph";

// Define the state for the investment research agent
export const AgentState = Annotation.Root({
  company: Annotation<string>(),
  researchData: Annotation<string>({
    reducer: (x, y) => (y ? y : x),
    default: () => "",
  }),
  analysisData: Annotation<string>({
    reducer: (x, y) => (y ? y : x),
    default: () => "",
  }),
  verdict: Annotation<{
    decision: "INVEST" | "PASS";
    confidence: number;
    reasoning: string[];
  } | null>({
    reducer: (x, y) => (y ? y : x),
    default: () => null,
  }),
  messages: Annotation<BaseMessage[]>({
    reducer: (x, y) => x.concat(y),
    default: () => [],
  }),
  logs: Annotation<string[]>({
    reducer: (x, y) => x.concat(y),
    default: () => [],
  }),
});
