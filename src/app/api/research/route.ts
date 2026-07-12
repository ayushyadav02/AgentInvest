import { agentGraph } from "@/lib/agent/graph";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { company } = await req.json();

    if (!company) {
      return new Response(JSON.stringify({ error: "Company name is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const stream = new ReadableStream({
      async start(controller) {
        try {
          const eventStream = await agentGraph.stream({ company }, { streamMode: "updates" });

          for await (const chunk of eventStream) {
            const nodeName = Object.keys(chunk)[0];
            const nodeData = (chunk as any)[nodeName];

            // Send progress update
            controller.enqueue(
              new TextEncoder().encode(`data: ${JSON.stringify({ type: "progress", node: nodeName, data: nodeData })}\n\n`)
            );

            // If it's the final node, send the complete event
            if (nodeName === "decide") {
               controller.enqueue(
                 new TextEncoder().encode(`data: ${JSON.stringify({ type: "complete" })}\n\n`)
               );
            }
          }
        } catch (error: any) {
          controller.enqueue(
            new TextEncoder().encode(`data: ${JSON.stringify({ type: "error", message: error.message })}\n\n`)
          );
        } finally {
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
      },
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
