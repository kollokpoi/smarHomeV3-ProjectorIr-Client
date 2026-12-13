<template>
    <template v-if="model === null">
        <div class="h-full flex flex-col justify-center">
            <p class="text-center text-white font-bold">Кнопка не выбрана</p>
        </div>

    </template>
    <template v-else>
        <div class="flex flex-col gap-2 text-white">
            <div class="w-full">
                <p class="mb-2">Размер:</p>
                <div class="w-full flex justify-between">
                    <button class="h-10 cursor-pointer rounded  px-2 text-xs transition-colors" v-for="(value, key) in ButtonSize"
                        @click="updateButton({ size: value })"
                        :class="model && model.size === value ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-800 hover:bg-gray-700'">
                        {{ key }}
                    </button>
                </div>
            </div>
            <div class="w-full">
                <p class="mb-2">Aspect:</p>
                <div class="w-full grid grid-cols-3 gap-1 justify-between">
                    <button class="h-10 cursor-pointer rounded px-2 text-xs transition-colors" v-for="(value, key) in AspectRatio"
                        @click="updateButton({ aspectRatio: value })"
                        :class="model && model.aspectRatio === value ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-800 hover:bg-gray-700'">
                        {{ key }}
                    </button>
                </div>
            </div>
            <button class="h-10 w-full cursor-pointer rounded px-2 text-xs bg-gray-800 hover:bg-gray-700 transition-colors" 
                @click="saveUpdates">
                Сохранить
            </button>
        </div>
    </template>
</template>
<script setup lang="ts">
import { useEditButtons } from '@/composables/useEditButtons';
import type { ButtonSettings } from '@/types/buttonSettings';
import { AspectRatio, ButtonSize } from '@/types/enums';

const model = defineModel<ButtonSettings | null>()
const { updateButton, saveUpdates } = useEditButtons()

</script>