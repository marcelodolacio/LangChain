import { MessagesZodMeta, StateGraph, START, END } from "@langchain/langgraph";
import { withLangGraph } from "@langchain/langgraph/zod";
import { BaseMessage } from "langchain";
import { z } from "zod/v3";

const GraphState = z.object({
    messages: withLangGraph(
        z.custom<BaseMessage[]>(),
        MessagesZodMeta
    ),
    output: z.string(),
    command: z.enum(['upper', 'lower', 'unknown'])
})

export type GraphState = z.infer<typeof GraphState>

export function buildGraph() {
    const workflow = new StateGraph({
        stateSchema: GraphState
    })

        .addNode("identificarIntencao", (state: GraphState) => {

            return { ...state }
        })

        .addEdge(START, "identificarIntencao")
        .addEdge("identificarIntencao", END)

    return workflow.compile()
}