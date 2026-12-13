import type { ButtonLine, ButtonSettings } from '@/types/buttonSettings'
import { ref } from 'vue'
import { useButtons } from './useButtons'

interface EditOptions {
    onCancelEditing?: () => void
    onSave?: () => void
}

const cloneLines = (lines: ButtonLine[]): ButtonLine[] =>
    lines.map(line => ({
        ...line,
        styles: { ...line.styles },
        buttons: line.buttons.map(b => ({ ...b })),
    }))

const isEditing = ref(false)

const selectedButton = ref<ButtonSettings | null>(null)
const startSettings = ref<ButtonLine[]>([])
const currentSettings = ref<ButtonLine[]>([])

export function useEditButtons(options?: EditOptions) {
    const { buttons, saveButtons } = useButtons()

    const startEditing = () => {
        startSettings.value = cloneLines(buttons.value)
        const working = cloneLines(startSettings.value)
        currentSettings.value = working
        buttons.value = working
        isEditing.value = true
    }

    const updateButton = (
        updates: Omit<Partial<ButtonSettings>, 'action' | 'longPressOptions' | 'longPressDuration'>
    ) => {
        if (!selectedButton.value) return

        for (const [key, value] of Object.entries(updates)) {
            if (value !== undefined) {
                (selectedButton.value as any)[key] = value
            }
        }
    }

    const cancelEditing = () => {
        const restored = cloneLines(startSettings.value)
        currentSettings.value = restored
        buttons.value = restored
        selectedButton.value = null
        isEditing.value = false
        options?.onCancelEditing?.()
    }

    const saveUpdates = () => {
        startSettings.value = cloneLines(currentSettings.value)
        saveButtons()
        selectedButton.value = null
        isEditing.value = false
        options?.onSave?.()
    }

    const toggleEdit = () => {
        if (isEditing.value)
            cancelEditing()
        else
            startEditing()
    }

    const setEditingButton = (settings: ButtonSettings) => {
        selectedButton.value = settings
    }

    return {
        isEditing,
        selectedButton,
        currentSettings,
        startEditing,
        updateButton,
        cancelEditing,
        saveUpdates,
        toggleEdit,
        setEditingButton
    }
}