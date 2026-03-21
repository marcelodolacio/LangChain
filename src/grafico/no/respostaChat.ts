import { AIMessage } from "langchain";
import { type GraphState } from "../grafico.ts";

export function respostaChatNo(state: GraphState): GraphState {

    const textoResposta = state.output
    const aiMensagem = new AIMessage(textoResposta)
    return {
        ...state,
        messages: [
            ...state.messages,
            aiMensagem
        ]
    }
}
