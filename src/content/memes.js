/**
 * memes.js — Semi-meme moment definitions.
 * Only shown when Meme Mode is enabled.
 * Each has a trigger condition, bilingual text, and display style.
 */

export const memes = [
    {
        id: 'scroll-start',
        trigger: 'scene2-enter',
        textId: 'Aku scroll bukan karena kepo… tapi karena kangen.',
        textEn: 'Scrolling… totally not because I miss you.',
        style: 'toast',
    },
    {
        id: 'bloom-50',
        trigger: 'bloom-halfway',
        textId: 'Loading… kupu-kupu di perut (99%)',
        textEn: 'Loading… butterflies in stomach (99%)',
        style: 'toast',
    },
    {
        id: 'petal-click',
        trigger: 'petal-interaction',
        textId: 'POV: kamu baca ini sambil senyum-senyum sendiri.',
        textEn: 'POV: you\'re reading this and smiling.',
        style: 'toast',
    },
    {
        id: 'gift-open',
        trigger: 'gift-opened',
        textId: 'Achievement unlocked: +1 Heart Collected 💖',
        textEn: 'Achievement unlocked: +1 Heart Collected 💖',
        style: 'achievement',
    },
    {
        id: 'scroll-fast',
        trigger: 'fast-scroll',
        textId: 'Pelan… biar romantisnya nggak buffering.',
        textEn: 'Slow down… let the romance buffer.',
        style: 'toast',
    },
]
