import { buildUrl } from "@/helpers/buildUrl";
import { apiService } from "@/services/apiService";
import type { Action } from "@/types/enums";

export function useHandleAction() {
    const executeAction = async (action: Action) => {
        const url = buildUrl(action);
        const response = await apiService.sendCommand(url.toString())
        return response
    }
    return { executeAction }
}