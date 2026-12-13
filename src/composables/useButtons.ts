import type { ButtonLine } from '@/types/buttonSettings'
import { baseButtons } from '@/types/constants'
import { ref } from 'vue'

const cloneLines = (lines: ButtonLine[]): ButtonLine[] =>
    lines.map(line => ({
        ...line,
        styles: { ...line.styles },
        buttons: line.buttons.map(b => ({ ...b })),
    }))

const loadButtons = (): ButtonLine[] => {
    const stored = localStorage.getItem('buttons')
    if (!stored) return cloneLines(baseButtons)

    try {
        const lines = JSON.parse(stored) as ButtonLine[]

        for (let lineIndex = 0; lineIndex < lines.length && lineIndex < baseButtons.length; lineIndex++) {
            const baseLine = baseButtons[lineIndex]
            const storeLine = lines[lineIndex]

            for (let buttonIndex = 0; buttonIndex < baseLine.buttons.length && buttonIndex < storeLine.buttons.length; buttonIndex++) {
                const baseButton = baseLine.buttons[buttonIndex]
                const storeButton = storeLine.buttons[buttonIndex]

                storeLine.buttons[buttonIndex] = {
                    ...baseButton,
                    ...storeButton,
                }
            }

            storeLine.styles = baseLine.styles
        }

        return lines
    } catch (e) {
        console.error('Failed to load buttons:', e)
        return cloneLines(baseButtons)
    }
}

const saveButtons = () => {
    const items = buttons.value.map(line => ({
        buttons: line.buttons.map(button => ({
            size: button.size,
            aspectRatio: button.aspectRatio,
            background: button.background,
        })),
        styles: line.styles,
    }))

    try {
        localStorage.setItem('buttons', JSON.stringify(items))
    } catch (e) {
        console.error('Failed to save buttons:', e)
    }
}

const buttons = ref<ButtonLine[]>(loadButtons())

export function useButtons() {
    return { buttons, saveButtons, loadButtons }
}