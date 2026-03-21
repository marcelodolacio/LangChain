import { AIMessage } from "langchain";
import { type GraphState } from "../grafico.ts";

export function maiusculoNo(state: GraphState): GraphState {

    const textoResposta = state.output.toUpperCase()
    return {
        ...state,
        output: textoResposta,
    }
}
