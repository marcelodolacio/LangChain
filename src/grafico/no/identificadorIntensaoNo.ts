import { type GraphState } from "../grafico.ts";

export function identificadorIntensaoNo(state: GraphState): GraphState {

    const input = state.messages.at(-1)?.text ?? ""

    const inputLower = input.toLowerCase();

    let command: GraphState["command"] = "unknown";

    if (inputLower.includes("upper")) {
        command = "upper";
    }

    if (inputLower.includes("lower")) {
        command = "lower";
    }

    return {
        ...state,
        command,
        output: input
    }
}
