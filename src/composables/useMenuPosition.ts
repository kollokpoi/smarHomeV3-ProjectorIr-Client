// composables/useMenuPosition.ts
import { ref, type Ref } from 'vue'

interface MenuPositionOptions {
    menuWidth?: number
    itemHeight?: number
    margin?: number
}

export function useMenuPosition(
    anchorRef: Ref<HTMLElement | null>,
    itemCount: () => number,
    options: MenuPositionOptions = {}
) {
    const menuWidth = options.menuWidth ?? 180
    const itemHeight = options.itemHeight ?? 44
    const margin = options.margin ?? 8

    const style = ref<Record<string, string>>({})

    const compute = () => {
        const el = anchorRef.value
        if (!el) return

        const rect = el.getBoundingClientRect()

        let left = rect.left
        if (left + menuWidth > window.innerWidth - margin) {
            left = window.innerWidth - menuWidth - margin
        }
        if (left < margin) left = margin

        const estimatedHeight = itemCount() * itemHeight + 8
        let top = rect.top - estimatedHeight - margin

        if (top < margin) {
            top = rect.bottom + margin
        }

        style.value = {
            position: 'fixed',
            left: `${left}px`,
            top: `${top}px`,
            width: `${menuWidth}px`,
            zIndex: '9999',
        }
    }

    return { style, compute }
}