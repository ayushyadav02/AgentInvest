import { StateGraph, START, END } from "@langchain/langgraph";
import { AgentState } from "./state";
import { researchNode, analyzeNode, decideNode } from "./nodes";

const workflow = new StateGraph(AgentState)
  .addNode("research", researchNode)
  .addNode("analyze", analyzeNode)
  .addNode("decide", decideNode)
  .addEdge(START, "research")
  .addEdge("research", "analyze")
  .addEdge("analyze", "decide")
  .addEdge("decide", END);

export const agentGraph = workflow.compile();
