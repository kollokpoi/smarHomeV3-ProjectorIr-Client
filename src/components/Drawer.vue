<template>
    <div class="absolute top-0 right-0 h-full w-100 bg-back-secondary transition-transform duration-300 z-10 p-2"
        :class="model ? 'translate-x-0' : 'translate-x-full'">
        <div class="flex justify-end">
            <div class="h-10 w-10 top-2 right-2 cursor-pointer rounded hover:bg-gray-700 shadow transition text-white p-2"
                @click="onCloseClick">
                <XMarkIcon class="text-white" />
            </div>
        </div>
        <slot> </slot>
    </div>
</template>
<script setup lang="ts">
import { XMarkIcon } from '@heroicons/vue/24/outline'
const model = defineModel<boolean>()
const emit = defineEmits(['onClose'])
const onCloseClick = () => {
    emit('onClose')
    model.value = false
}
</script>