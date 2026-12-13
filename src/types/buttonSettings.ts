import { type Action, type AspectRatio, type ButtonSize } from "./enums";
import type { Component } from 'vue'

export interface ButtonSettings {
    size: ButtonSize
    aspectRatio: AspectRatio
    action: Action
    text?: string
    icon?: Component
    background?: string
    iconPosition?: 'left' | 'right' | 'top' | 'bottom'
    iconFill?: boolean
    longPressOptions?: LongPressOption[]
    longPressDuration?: number
}

export interface LongPressOption {
    action: Action
    label: string
    icon?: Component
}

export interface ButtonLine {
    buttons: ButtonSettings[]
    styles: ButtonLineStyleSettings
}

export interface ButtonLineStyleSettings {
    width: 'w-full' | 'auto' | 'w-20'
    justify: 'space-around' | 'justify-between' | 'justify-center'
    marginBottom: 'mb-0' | 'mb-1' | 'mb-2' | 'mb-3' | 'mb-4'
}