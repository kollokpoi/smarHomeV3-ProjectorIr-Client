import { onUnmounted } from 'vue'

interface LongPressOptions {
    duration?: number
    onLongPress: () => void
    onShortPress?: () => void
    onCancel?: () => void
}

export function useLongPress(
    options: LongPressOptions
) {
    const duration = options.duration ?? 600

    let timer: ReturnType<typeof setTimeout> | null = null
    let triggered = false

    const clear = () => {
        if (timer) {
            clearTimeout(timer)
            timer = null
        }
    }

    const onPointerDown = (e: PointerEvent) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return
        triggered = false
        
        timer = setTimeout(() => {
            triggered = true
            options.onLongPress()
        }, duration)
    }

    const onPointerUp = () => {
        const wasLong = triggered
        clear()
        triggered = false

        if (!wasLong) {
            options.onShortPress?.()
        }
    }

    const onPointerLeave = () => {
        clear()
        triggered = false
        options.onCancel?.()
    }

    const onPointerCancel = () => {
        clear()
        triggered = false
        options.onCancel?.()
    }

    onUnmounted(clear)

    return {
        handlers: {
            pointerdown: onPointerDown,
            pointerup: onPointerUp,
            pointerleave: onPointerLeave,
            pointercancel: onPointerCancel,
        },
    }
}