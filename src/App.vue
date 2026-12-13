<template>
    <div class="relative overflow-hidden w-full h-full">
        <div class="p-2 sm:w-1/2 w-full mx-auto flex flex-col justify-center items-center">
            <div class="flex w-full justify-between items-center flex-col">
                <div v-for="(line, i) in buttonLines" :key="i"
                    :class="[line.styles.width, line.styles.justify, line.styles.marginBottom, 'flex', 'items-center']">
                    <Button v-for="(button, j) in line.buttons" :key="j" v-bind="button"
                        :selected="selectedButton === button"
                        @click="(action) => onButtonClick(action, button)" />
                </div>
            </div>
        </div>
        <Drawer v-model="isEditing" @onClose="cancelEditing">
            <ButtonEditor v-model="selectedButton" />
        </Drawer>
        <div class="absolute h-10 w-10 top-2 right-2 cursor-pointer rounded hover:bg-gray-700 shadow transition text-white p-2"
            @click="toggleEdit">
            <PencilIcon class="text-white" />
        </div>
    </div>
</template>

<script setup lang="ts">
import { PencilIcon } from '@heroicons/vue/24/outline'
import Button from './components/Button.vue'
import { useButtons } from './composables/useButtons.ts'
import { useHandleAction } from './composables/useCallAction.ts'
import { useEditButtons } from './composables/useEditButtons.ts'
import Drawer from './components/Drawer.vue'
import ButtonEditor from './components/ButtonEditor.vue'
import type { Action } from './types/enums.ts'
import type { ButtonSettings } from './types/buttonSettings.ts'

const { buttons: buttonLines } = useButtons()
const { executeAction } = useHandleAction()
const { isEditing, selectedButton, toggleEdit, setEditingButton, cancelEditing } = useEditButtons()

const onButtonClick = (action: Action, button: ButtonSettings) => {
    if (isEditing.value) {
        setEditingButton(button)
    } else {
        executeAction(action)
    }
}
</script>