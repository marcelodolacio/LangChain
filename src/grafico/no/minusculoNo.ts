import { AIMessage } from "langchain";
import { type GraphState } from "../grafico.ts";

export function minusculoNo(state: GraphState): GraphState {

    const textoResposta = state.output.toLocaleLowerCase()

    return {
        ...state,
        output: textoResposta,
    }
}
