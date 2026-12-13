<!-- components/LongPressMenu.vue -->
<template>
    <Teleport to="body">
        <div v-if="visible" class="long-press-menu" :style="style" @pointerdown.stop>
            <button
                v-for="(opt, i) in options"
                :key="i"
                type="button"
                class="long-press-menu__item"
                @click="$emit('select', opt)"
            >
                <component v-if="opt.icon" :is="opt.icon" class="long-press-menu__icon" />
                <span>{{ opt.label }}</span>
            </button>
        </div>
        <div v-if="visible" class="long-press-overlay" @click="$emit('close')" @contextmenu.prevent />
    </Teleport>
</template>

<script setup lang="ts">
import type { LongPressOption } from '@/types/buttonSettings'

defineProps<{
    visible: boolean
    options: LongPressOption[]
    style: Record<string, string>
}>()

defineEmits<{
    (e: 'select', opt: LongPressOption): void
    (e: 'close'): void
}>()
</script>

<style>
.long-press-menu {
    background: #fff;
    border-radius: 10px;
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.15);
    padding: 4px;
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.long-press-menu__item {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    border: none;
    background: transparent;
    border-radius: 6px;
    cursor: pointer;
    font-size: 14px;
    text-align: left;
    transition: background 0.15s;
}

.long-press-menu__item:hover,
.long-press-menu__item:active {
    background: #f3f4f6;
}

.long-press-menu__icon {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
}

.long-press-overlay {
    position: fixed;
    inset: 0;
    z-index: 9998;
    background: transparent;
}
</style>