import { MessagesZodMeta, StateGraph, START, END } from "@langchain/langgraph";
import { withLangGraph } from "@langchain/langgraph/zod";
import { BaseMessage } from "langchain";
import { z } from "zod/v3";
import { identificadorIntensaoNo } from "./no/identificadorIntensaoNo.ts";
import { respostaChatNo } from "./no/respostaChat.ts";
import { maiusculoNo } from "./no/maiusculoNo.ts";
import { minusculoNo } from "./no/minusculoNo.ts";
import { fallbackNo } from "./no/fallbackNo.ts";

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

        // .addNode("identificarIntencao", (state: GraphState) => {

        //     return { ...state }
        // })

        .addNode("identificarIntencao", identificadorIntensaoNo)
        .addNode("respostaChat", respostaChatNo)
        .addNode("maiusculo", maiusculoNo)
        .addNode("minusculo", minusculoNo)
        .addNode("fallback", fallbackNo)

        .addEdge(START, "identificarIntencao")
        .addConditionalEdges(
            "identificarIntencao",
            (state: GraphState) => state.command,
            {
                "upper": "maiusculo",
                "lower": "minusculo",
                "unknown": "fallback"
            }
        )
        .addEdge("maiusculo", "respostaChat")
        .addEdge("minusculo", "respostaChat")
        .addEdge("fallback", "respostaChat")
        .addEdge("respostaChat", END)

    return workflow.compile()
}