/**
 * strings.js — Mixed Indo-English text (semi bilingual, natural tone)
 */

export const strings = {
    // ── Scene 1: Hero ──
    heroTitle: 'Once Upon\na Valentine',
    heroSub: 'Sebuah cerita yang ditulis dengan petals & light',
    scrollHint: 'Scroll to begin ↓',

    // ── Scene 2: The Seed ──
    seedText: 'Di keheningan winter hatiku,\na small seed of love menunggu…\npatient, hopeful, bersinar lembut.',

    // ── Scene 3: First Bloom ──
    bloomText: 'Dengan setiap gentle thought tentangmu,\nia mulai bloom —\npetal by petal, napas demi napas.',

    // ── Scene 4: Garden Awakens ──
    gardenText: 'A garden tumbuh di sekeliling kita —\nwild and beautiful,\nharum dengan setiap shared moment.',

    // ── Scene 5: Horizontal Journey ──
    horizontalPanels: [
        'Perjalanan kita started with small things…',
        'Unexpected laughter',
        'Comfortable silences',
        'Dan gentle promises',
    ],

    // ── Scene 6: Little Helpers ──
    helpersText: 'Tiny lights melayang di udara,\npainting the night dengan kehangatan —\nmasing-masing a memory of us.',

    // ── Scene 7: Love Letter ──
    letterRecipient: 'My Dearest',
    letterLines: [
        'Kamu adalah the warmth yang tak pernah kusadari hilang,',
        'the light yang menemukanku dalam gelap.',
        'Every moment bersamamu terasa seperti',
        'a petal unfolding in spring.',
        'Kamu adalah my forever bloom.',
    ],
    letterSign: 'With all my love',
    giftIntro: 'I kept these moments untukmu…',

    // ── Scene 8: Finale ──
    finaleTitle: 'Happy Valentine\'s Day',
    finaleSub: 'Thank you telah menjadi the most beautiful part dalam ceritaku.',
    questionText: 'Be my Valentine?',
    yesBtn: 'Yes 💖',
    noBtn: 'No 🙈',

    // ── Reaksi "No" — 24 pesan unik dengan rarity ──
    // rarity 1=umum, 2=jarang, 3=langka
    noReactions: [
        { id: 'Eits… jangan gitu dong 🥺✨', en: 'Hey… don\'t do that 🥺✨', rarity: 1 },
        { id: 'Aku udah siapin bunga… masa ditolak 😭🌸', en: 'I brought flowers… really saying no? 😭🌸', rarity: 1 },
        { id: 'Kamu serius? aku beneran meleleh nih…', en: 'You\'re serious? I\'m melting here…', rarity: 1 },
        { id: 'No-nya pelan-pelan ya… hati aku rapuh 😔', en: 'Easy with that No… my heart is fragile 😔', rarity: 1 },
        { id: 'Aku kasih satu kesempatan buat mikir lagi… 💭', en: 'One more chance to think… 💭', rarity: 1 },
        { id: 'Kalau kamu klik No lagi, aku ngumpet dulu 😳', en: 'If you tap No again, I\'ll hide for a sec 😳', rarity: 1 },
        { id: 'Aku cuma mau ngajak keluar bentar aja kok… ☕', en: 'I just wanted a simple date… ☕', rarity: 1 },
        { id: 'Oke… tapi aku tetap sayang kamu 💗', en: 'Okay… but I still adore you 💗', rarity: 1 },
        { id: 'Yakin nih? Coba pikir lagi deh~', en: 'You sure? Think again maybe~', rarity: 1 },
        { id: 'Satu kesempatan lagi ya? Please? 🙏', en: 'One more chance? Please? 🙏', rarity: 1 },
        { id: 'Mata aku udah berkaca-kaca nih… 🥹', en: 'My eyes are getting teary… 🥹', rarity: 2 },
        { id: 'Hmm, coba klik yang satunya deh~ 😏', en: 'Hmm, try clicking the other one~ 😏', rarity: 2 },
        { id: 'Tombol No-nya capek diklik terus lho 😩', en: 'The No button is tired of being clicked 😩', rarity: 2 },
        { id: 'Bahkan bulan pun bilang kamu harusnya klik Yes 🌙', en: 'Even the moon says you should click Yes 🌙', rarity: 2 },
        { id: 'No itu cuma Yes yang belum siap 💫', en: 'No is just a Yes that isn\'t ready yet 💫', rarity: 2 },
        { id: 'Hatiku sekecil tombol ini tapi cintaku sebesar layar 💕', en: 'My heart is button-sized but my love is screen-wide 💕', rarity: 2 },
        { id: 'Bintang-bintang juga kecewa kalau kamu bilang No ⭐', en: 'Even the stars are sad when you say No ⭐', rarity: 2 },
        { id: 'Aku udah latihan ngomong ini di depan cermin lho 🪞', en: 'I practiced saying this in the mirror 🪞', rarity: 2 },
        { id: 'Plot twist: aku tetap senyum walau kamu klik No 😊🌈', en: 'Plot twist: I\'m still smiling even if you click No 😊🌈', rarity: 3 },
        { id: 'Fun fact: setiap No bikin bunga di halaman ini layu satu 🥀', en: 'Fun fact: every No wilts one flower on this page 🥀', rarity: 3 },
        { id: 'Kamu udah klik No berkali-kali… ini rekor baru nih 🏆', en: 'You\'ve clicked No so many times… new record 🏆', rarity: 3 },
        { id: 'Bahkan kucing pun nggak sekeras kepala kamu 🐱', en: 'Even cats aren\'t as stubborn as you 🐱', rarity: 3 },
        { id: 'Loading… mencari alasan kenapa kamu belum klik Yes ⏳', en: 'Loading… searching for reasons you haven\'t clicked Yes ⏳', rarity: 3 },
        { id: 'Aku bikin halaman ini khusus buat kamu lho… 🎨💖', en: 'I made this page just for you… 🎨💖', rarity: 3 },
        // Runner / Dodge Texts
        { id: 'Eits! Gak kena! 😜', en: 'Missed me! 😜', rarity: 1 },
        { id: 'Licin banget tombolnya! 🧼', en: 'Slippery button! 🧼', rarity: 1 },
        { id: 'Kejar aku kalau bisa! 🏃‍♂️💨', en: 'Catch me if you can! 🏃‍♂️💨', rarity: 1 },
        { id: 'Wlee! 😝', en: 'Bleh! 😝', rarity: 1 },
        { id: 'Ayo coba lagi! 😂', en: 'Try again! 😂', rarity: 1 },
    ],

    // Stiker reaksi buat animasi
    reactionSticker: '🥺✨',

    // Hint Serious Mode (muncul setelah 6x No)
    seriousModeHint: { id: 'Kalau kamu serius, matikan Meme Mode ya.', en: 'If you\'re serious, turn off Meme Mode.' },

    // Long-press confirmation modal
    longPressModal: {
        title: { id: 'Oke… aku dengerin kamu 😔', en: 'Okay… I hear you 😔' },
        keepNo: { id: 'Tetap No', en: 'Keep No' },
        changeYes: { id: 'Aku berubah pikiran 💖', en: 'I changed my mind 💖' },
    },

    // Modal kalau No terus
    confirmTitle: { id: 'Yakin nih? 🥺', en: 'Are you sure? 🥺' },
    confirmKeepNo: { id: 'Iya, tetap No', en: 'Yes, keep No' },
    confirmSwitchYes: { id: 'Eh… yes deh 💖', en: 'Hmm… yes then 💖' },

    yesMessage: { id: '🎉 Yeay! Hatiku mekar untukmu! 🌸', en: '🎉 Yay! My heart blooms for you! 🌸' },
    noMessage: { id: 'Tetap hari yang indah.\nTerima kasih sudah membaca. 🌙', en: 'Still a beautiful day.\nThank you for reading. 🌙' },

    // ── Date Planner ──
    datePlanner: {
        title: { id: 'Yuk rencanain kencan kita! 📅', en: 'Let\'s plan our date! 📅' },
        selectDate: { id: 'Pilih tanggal yg kamu free:', en: 'Pick a date you\'re free:' },
        selectTime: { id: 'Pilih waktunya:', en: 'Pick a time:' },
        selectActivity: { id: 'Mau ngapain?', en: 'What shall we do?' },
        timeSlots: [
            { id: 'Pagi ☀️', en: 'Morning ☀️', hour: 9 },
            { id: 'Siang 🌤️', en: 'Afternoon 🌤️', hour: 13 },
            { id: 'Sore 🌇', en: 'Evening 🌇', hour: 17 },
            { id: 'Malam 🌙', en: 'Night 🌙', hour: 20 },
        ],
        activities: [
            { id: 'Ngopi & Matcha ☕', en: 'Coffee & Matcha ☕', emoji: '☕' },
            { id: 'Dinner Romantis 🍝', en: 'Romantic Dinner 🍝', emoji: '🍝' },
            { id: 'Nonton Film 🎬', en: 'Movie Night 🎬', emoji: '🎬' },
            { id: 'Jalan di Bawah Lampu Kota 🌃', en: 'Walk Under City Lights 🌃', emoji: '🌃' },
        ],
        confirm: {
            title: { id: 'Yay! Kencan kita udah di-set 💖', en: 'Yay! Our date is set 💖' },
            subtitle: { id: 'Nggak sabar ketemu kamu!', en: 'Can\'t wait to see you!' },
            copyInvite: { id: 'Salin Undangan 📋', en: 'Copy Invite 📋' },
            downloadIcs: { id: 'Simpan ke Kalender 📅', en: 'Save to Calendar 📅' },
            googleCal: { id: 'Buka Google Calendar 🔗', en: 'Open Google Calendar 🔗' },
            copied: { id: 'Tersalin! 💌', en: 'Copied! 💌' },
        },
        inviteTemplate: {
            id: (date, time, activity) => `Hai! Aku mau ngajak kamu kencan 💖\n📅 ${date}\n⏰ ${time}\n🎯 ${activity}\n\nSampai ketemu ya! ✨`,
            en: (date, time, activity) => `Hey! I'd love to go on a date with you 💖\n📅 ${date}\n⏰ ${time}\n🎯 ${activity}\n\nSee you there! ✨`,
        },
    },

    // ── Global ──
    weekdays: {
        id: ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'],
        en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    },
}
