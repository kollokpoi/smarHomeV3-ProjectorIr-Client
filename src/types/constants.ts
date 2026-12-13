import { PowerIcon, SpeakerXMarkIcon, PlayPauseIcon, ForwardIcon, BackwardIcon, FilmIcon, ArrowRightEndOnRectangleIcon, HomeIcon, ArrowUturnLeftIcon, ListBulletIcon, MinusIcon, PlusIcon } from "@heroicons/vue/24/outline";
import type { ButtonLine } from "./buttonSettings";
import { AspectRatio, ButtonSize, Inputs, IrCommand } from "./enums";
import { ArrowLeftCircleIcon, ArrowRightCircleIcon, ArrowUpCircleIcon, StopIcon, ArrowDownCircleIcon } from "@heroicons/vue/24/solid";
import { repeatWithDelay } from "@/helpers/actions";

export const baseButtons: ButtonLine[] = [
    {
        buttons: [
            {
                size: ButtonSize.MEDIUM,
                icon: PowerIcon,
                background: 'red',
                aspectRatio: AspectRatio.RATIO_2_1,
                action: { type: 'ir', command: IrCommand.TURN_ON }
            },
            {
                size: ButtonSize.MEDIUM,
                icon: SpeakerXMarkIcon,
                background: 'green',
                aspectRatio: AspectRatio.RATIO_2_1,
                action: { type: 'ir', command: IrCommand.MUTE }
            }
        ],
        styles: {
            justify: 'justify-between',
            width: 'w-full',
            marginBottom: 'mb-3'
        }
    },
    {
        buttons: [
            {
                size: ButtonSize.MEDIUM,
                icon: PlayPauseIcon,
                background: 'aqua',
                aspectRatio: AspectRatio.RATIO_2_1,
                action: { type: 'ir', command: IrCommand.PAUSE }
            },
            {
                size: ButtonSize.MEDIUM,
                icon: BackwardIcon,
                background: 'aqua',
                aspectRatio: AspectRatio.RATIO_2_1,
                action: { type: 'ir', command: IrCommand.PAST }
            },
            {
                size: ButtonSize.MEDIUM,
                icon: ForwardIcon,
                background: 'aqua',
                aspectRatio: AspectRatio.RATIO_2_1,
                action: { type: 'ir', command: IrCommand.NEXT }
            },
            {
                size: ButtonSize.MEDIUM,
                icon: FilmIcon,
                background: 'aqua',
                aspectRatio: AspectRatio.RATIO_2_1,
                action: { type: 'ir', command: IrCommand.PICTURE }
            },
        ],
        styles: {
            justify: 'justify-between',
            width: 'w-full',
            marginBottom: 'mb-3'
        }
    },
    {
        buttons: [
            {
                size: ButtonSize.MEDIUM,
                icon: ArrowRightEndOnRectangleIcon,
                background: 'aqua',
                aspectRatio: AspectRatio.RATIO_2_1,
                action: { type: 'ir', command: IrCommand.INPUT },
                longPressOptions: [
                    {
                        label: 'HDMI1',
                        action: { type: 'input', input: Inputs.HDMI1 },
                    },
                    {
                        label: 'HDMI2',
                        action: { type: 'input', input: Inputs.HDMI2 },
                    },
                ],
            },
            {
                size: ButtonSize.MEDIUM,
                icon: HomeIcon,
                background: 'aqua',
                aspectRatio: AspectRatio.RATIO_2_1,
                action: { type: 'ir', command: IrCommand.HOME }
            },
        ],
        styles: {
            justify: 'justify-between',
            width: 'w-full',
            marginBottom: 'mb-3'
        }
    },
    {
        buttons: [
            {
                size: ButtonSize.MEDIUM,
                icon: ArrowUpCircleIcon,
                background: 'transparent',
                aspectRatio: AspectRatio.RATIO_1_1,
                action: { type: 'ir', command: IrCommand.TOP },
                iconFill: true
            },
        ],
        styles: {
            justify: 'justify-center',
            width: 'w-full',
            marginBottom: 'mb-0'
        }
    },
    {
        buttons: [
            {
                size: ButtonSize.MEDIUM,
                icon: ArrowLeftCircleIcon,
                background: 'transparent',
                aspectRatio: AspectRatio.RATIO_1_1,
                action: { type: 'ir', command: IrCommand.LEFT },
                iconFill: true
            },
            {
                size: ButtonSize.MEDIUM,
                icon: StopIcon,
                background: 'transparent',
                aspectRatio: AspectRatio.RATIO_1_1,
                action: { type: 'ir', command: IrCommand.OK },
                iconFill: true
            },
            {
                size: ButtonSize.MEDIUM,
                icon: ArrowRightCircleIcon,
                background: 'transparent',
                aspectRatio: AspectRatio.RATIO_1_1,
                action: { type: 'ir', command: IrCommand.RIGHT },
                iconFill: true
            },
        ],
        styles: {
            justify: 'justify-center',
            width: 'w-full',
            marginBottom: 'mb-0'
        }
    },
    {
        buttons: [
            {
                size: ButtonSize.MEDIUM,
                icon: ArrowDownCircleIcon,
                background: 'transparent',
                aspectRatio: AspectRatio.RATIO_1_1,
                action: { type: 'ir', command: IrCommand.BOTTOM },
                iconFill: true
            },
        ],
        styles: {
            justify: 'justify-center',
            width: 'w-full',
            marginBottom: 'mb-3'
        }
    },
    {
        buttons: [
            {
                size: ButtonSize.MEDIUM,
                icon: ListBulletIcon,
                background: 'aqua',
                aspectRatio: AspectRatio.RATIO_2_1,
                action: { type: 'ir', command: IrCommand.MENU },
            },
            {
                size: ButtonSize.MEDIUM,
                icon: ArrowUturnLeftIcon,
                background: 'aqua',
                aspectRatio: AspectRatio.RATIO_2_1,
                action: { type: 'ir', command: IrCommand.BACK },
            },
        ],
        styles: {
            justify: 'justify-between',
            width: 'w-full',
            marginBottom: 'mb-3'
        }
    },
    {
        buttons: [
            {
                size: ButtonSize.MEDIUM,
                text: '1',
                background: 'aqua',
                aspectRatio: AspectRatio.RATIO_2_1,
                action: { type: 'ir', command: IrCommand.DIGIT_1 },
            },
            {
                size: ButtonSize.MEDIUM,
                text: '2',
                background: 'aqua',
                aspectRatio: AspectRatio.RATIO_2_1,
                action: { type: 'ir', command: IrCommand.DIGIT_2 },
            },
            {
                size: ButtonSize.MEDIUM,
                text: '3',
                background: 'aqua',
                aspectRatio: AspectRatio.RATIO_2_1,
                action: { type: 'ir', command: IrCommand.DIGIT_3 },
            },
        ],
        styles: {
            justify: 'justify-between',
            width: 'w-full',
            marginBottom: 'mb-3'
        }
    },
    {
        buttons: [
            {
                size: ButtonSize.MEDIUM,
                text: '4',
                background: 'aqua',
                aspectRatio: AspectRatio.RATIO_2_1,
                action: { type: 'ir', command: IrCommand.DIGIT_4 },
            },
            {
                size: ButtonSize.MEDIUM,
                text: '5',
                background: 'aqua',
                aspectRatio: AspectRatio.RATIO_2_1,
                action: { type: 'ir', command: IrCommand.DIGIT_5 },
            },
            {
                size: ButtonSize.MEDIUM,
                text: '6',
                background: 'aqua',
                aspectRatio: AspectRatio.RATIO_2_1,
                action: { type: 'ir', command: IrCommand.DIGIT_6 },
            },
        ],
        styles: {
            justify: 'justify-between',
            width: 'w-full',
            marginBottom: 'mb-3'
        }
    },
    {
        buttons: [
            {
                size: ButtonSize.MEDIUM,
                text: '7',
                background: 'aqua',
                aspectRatio: AspectRatio.RATIO_2_1,
                action: { type: 'ir', command: IrCommand.DIGIT_7 },
            },
            {
                size: ButtonSize.MEDIUM,
                text: '8',
                background: 'aqua',
                aspectRatio: AspectRatio.RATIO_2_1,
                action: { type: 'ir', command: IrCommand.DIGIT_8 },
            },
            {
                size: ButtonSize.MEDIUM,
                text: '9',
                background: 'aqua',
                aspectRatio: AspectRatio.RATIO_2_1,
                action: { type: 'ir', command: IrCommand.DIGIT_9 },
            },
        ],
        styles: {
            justify: 'justify-between',
            width: 'w-full',
            marginBottom: 'mb-3'
        }
    },
    {
        buttons: [
            {
                size: ButtonSize.MEDIUM,
                icon: MinusIcon,
                background: 'aqua',
                aspectRatio: AspectRatio.RATIO_2_1,
                action: { type: 'ir', command: IrCommand.MINUS_VOLUME },
                longPressOptions: [
                    {
                        label: '−5',
                        action: repeatWithDelay(IrCommand.MINUS_VOLUME, 5, 5),
                    },
                    {
                        label: '−10',
                        action: repeatWithDelay(IrCommand.MINUS_VOLUME, 10, 5),
                    },
                    {
                        label: '−20',
                        action: repeatWithDelay(IrCommand.MINUS_VOLUME, 20, 5),
                    },
                ],
            },
            {
                size: ButtonSize.MEDIUM,
                text: '0',
                background: 'aqua',
                aspectRatio: AspectRatio.RATIO_2_1,
                action: { type: 'ir', command: IrCommand.DIGIT_0 },
            },
            {
                size: ButtonSize.MEDIUM,
                icon: PlusIcon,
                background: 'aqua',
                aspectRatio: AspectRatio.RATIO_2_1,
                action: { type: 'ir', command: IrCommand.PLUS_VOLUME },
                longPressOptions: [
                    {
                        label: '+5',
                        action: repeatWithDelay(IrCommand.PLUS_VOLUME, 5, 5),
                    },
                    {
                        label: '+10',
                        action: repeatWithDelay(IrCommand.PLUS_VOLUME, 10, 5),
                    },
                    {
                        label: '+20',
                        action: repeatWithDelay(IrCommand.PLUS_VOLUME, 20, 5),
                    },
                ],
            },
        ],
        styles: {
            justify: 'justify-between',
            width: 'w-full',
            marginBottom: 'mb-3'
        }
    },
]