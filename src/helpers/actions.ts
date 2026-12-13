import { IrCommand, type Action } from '@/types/enums'

export function repeatWithDelay(
    command: IrCommand,
    count: number,
    delayMs = 100
): Action {
    const steps: Action[] = []
    for (let i = 0; i < count; i++) {
        steps.push({ type: 'ir', command })
        if (i < count - 1) {
            steps.push({ type: 'delay', ms: delayMs })
        }
    }
    return { type: 'script', steps }
}