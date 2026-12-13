import type { Action } from "@/types/enums";

export function buildUrl(action: Action): URLSearchParams {
    const params = new URLSearchParams()

    switch (action.type) {
        case 'ir':
            params.append(action.command, '')
            break
        case 'input':
            params.append('input', action.input)
            break
        case 'app':
            params.append('openApp', action.application)
            break
        case 'delay':
            params.append('delay', action.ms.toString())
            break
        case 'script':
            for (const step of action.steps) {
                const stepParams = buildUrl(step)
                for (const [key, value] of stepParams) {
                    params.append(key, value)
                }
            }
            break
    }

    return params
}