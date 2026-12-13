<template>
    <div class="button-wrapper" ref="wrapperRef">
        <button type="button" class="device-button" :class="[layoutClass, selected ? 'border-2' : '']"
            :style="buttonStyle" v-on="handlers" @contextmenu.prevent>
            <slot>
                <template v-if="icon && !iconFill">
                    <component :is="icon" class="button-icon" />
                    <span v-if="text" class="button-text">{{ text }}</span>
                </template>
                <component v-else-if="icon && iconFill" :is="icon" class="button-icon button-icon--only" />
                <span v-else-if="text" class="button-text">{{ text }}</span>
            </slot>
        </button>

        <LongPressMenu v-if="longPressOptions?.length" :visible="menuVisible" :options="longPressOptions"
            :style="menuStyle" @select="onSelectOption" @close="menuVisible = false" />
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ButtonSettings, LongPressOption } from '@/types/buttonSettings'
import type { Action } from '@/types/enums'
import { useLongPress } from '@/composables/useLongPress'
import { useMenuPosition } from '@/composables/useMenuPosition'
import LongPressMenu from './LongPressMenu.vue'

const props = withDefaults(defineProps<ButtonSettings & { selected?: boolean }>(), {
    iconPosition: 'left',
    longPressDuration: 200,
    selected: false,
})

const emit = defineEmits<{
    (e: 'click', action: Action): void
}>()

const ratio = computed(() => {
    const [w, h] = props.aspectRatio.split(':').map(Number)
    return { w, h }
})

const buttonStyle = computed(() => ({
    width: `${props.size}px`,
    height: `${(props.size * ratio.value.h) / ratio.value.w}px`,
    background: props.background ?? 'aqua',
}))

const layoutClass = computed(() => {
    if (props.iconFill || !props.text || !props.icon) return 'layout--icon-only'
    switch (props.iconPosition) {
        case 'right': return 'layout--row-reverse'
        case 'top': return 'layout--column'
        case 'bottom': return 'layout--column-reverse'
        default: return 'layout--row'
    }
})

const wrapperRef = ref<HTMLDivElement | null>(null)
const menuVisible = ref(false)

const { style: menuStyle, compute: computeMenu } = useMenuPosition(
    wrapperRef,
    () => props.longPressOptions?.length ?? 0
)

const { handlers } = useLongPress({
    duration: props.longPressDuration,
    onLongPress: () => {
        if (!props.longPressOptions?.length) return
        computeMenu()
        menuVisible.value = true
        if (navigator.vibrate) navigator.vibrate(10)
    },
    onShortPress: () => {
        if (props.longPressOptions?.length) {
            emit('click', props.action)
        } else {
            emit('click', props.action)
        }
    },
})

const onSelectOption = (opt: LongPressOption) => {
    menuVisible.value = false
    emit('click', opt.action)
}

</script>
<style scoped>
.button-wrapper {
    position: relative;
    display: inline-block;
}

.device-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    cursor: pointer;
    padding: 0;
    gap: 4px;
    transition: background-color 0.2s, transform 0.1s;
    touch-action: manipulation;
    user-select: none;
    -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
}

.device-button:active {
    transform: scale(0.97);
}

.layout--row {
    flex-direction: row;
}

.layout--row-reverse {
    flex-direction: row-reverse;
}

.layout--column {
    flex-direction: column;
}

.layout--column-reverse {
    flex-direction: column-reverse;
}

.button-icon {
    width: 40%;
    height: 40%;
    flex-shrink: 0;
}

.button-icon--only {
    width: 100%;
    height: 100%;
}

.button-text {
    font-size: 0.85em;
    line-height: 1.1;
    text-align: center;
    overflow: hidden;
    text-overflow: ellipsis;
}
</style>
