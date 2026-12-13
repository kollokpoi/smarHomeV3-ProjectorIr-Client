export const ButtonSize = {
    SMALL: 50,
    MEDIUM: 70,
    LARGE: 150,
} as const

export type ButtonSize = typeof ButtonSize[keyof typeof ButtonSize]

export const AspectRatio = {
    RATIO_3_4: '3:4',
    RATIO_1_4: '1:4',
    RATIO_1_3: '1:3',
    RATIO_1_2: '1:2',
    RATIO_4_3: '4:3',
    RATIO_4_1: '4:1',
    RATIO_3_1: '3:1',
    RATIO_2_1: '2:1',
    RATIO_1_1: '1:1',
} as const

export type AspectRatio = typeof AspectRatio[keyof typeof AspectRatio]

export const Applications = {
    IVI: 'ivi',
    KINOPOISK: 'kinopoisk',
    KODI: 'kodi',
    YOUTUBE: 'youtube',
    VLC: 'vlc',
    WINK: 'wink',
    YOUTUBE_KIDS: 'youtubekids',
    KION: 'kion',
    SETTINGS: 'settings',
    AIRSCREEN: 'airscreen',
    OKKO: 'okko',
    YANDEX_BROWSER: 'yandexbrowser',
    APK_INSTALL: 'apkinstall',
    APK_INSTALL_2: 'apkinstall2',
    MIRACAST: 'miracast',
    MEMORY_CLEAR: 'memoryclear',
    GOOGLE_PLAY: 'googleplay',
    HIFIFILE: 'hififile',
    BROWSER: 'browser',
    NASHSTORE: 'nashstore',
    RUSTORE: 'rustore',
} as const

export type Application = typeof Applications[keyof typeof Applications]

export const Inputs = {
    AV: 'av',
    VGA: 'vga',
    HDMI1: 'hdmi1',
    HDMI2: 'hdmi2',
    USB: 'usb',
    HOME: 'home',
} as const

export type Input = typeof Inputs[keyof typeof Inputs]

export const IrCommand = {
    TURN_ON: 'turnOn',
    MUTE: 'mute',
    PAUSE: 'pause',
    PAST: 'past',
    NEXT: 'next',
    VIDEO: 'video',
    PICTURE: 'picture',
    SCROLL_LEFT: 'scrollLeft',
    SCROLL_RIGHT: 'scrollRight',
    ROTATE: 'rotate',
    INPUT: 'input',
    HOME: 'home',
    TOP: 'top',
    LEFT: 'left',
    OK: 'ok',
    RIGHT: 'right',
    BOTTOM: 'bottom',
    MENU: 'menu',
    BACK: 'back',
    DIGIT_1: '1',
    DIGIT_2: '2',
    DIGIT_3: '3',
    DIGIT_4: '4',
    DIGIT_5: '5',
    DIGIT_6: '6',
    DIGIT_7: '7',
    DIGIT_8: '8',
    DIGIT_9: '9',
    MINUS_VOLUME: 'minusvolume',
    DIGIT_0: '0',
    PLUS_VOLUME: 'plusvolume',
} as const

export type IrCommand = typeof IrCommand[keyof typeof IrCommand]


export type Action =
    | { type: 'ir'; command: IrCommand }
    | { type: 'input'; input: Input }
    | { type: 'app'; application: Application }
    | { type: 'delay'; ms: number }
    | { type: 'script'; steps: Action[] }

export type Script = {

}