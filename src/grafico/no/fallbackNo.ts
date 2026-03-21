import { AIMessage } from "langchain";
import { type GraphState } from "../grafico.ts";

export function fallbackNo(state: GraphState): GraphState {
    const mensagem = "Comando não identificado";
    const textoResposta = new AIMessage(mensagem)

    return {
        ...state,
        output: mensagem,
        messages: [
            ...state.messages,
            textoResposta
        ]
    }
}
