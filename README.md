# సరదా చేతబడి (Sarada Chetabadi)

A spooky, silly Telugu/English web app. Put a friend's photo on a cloth doll, pick a mantrik, and let them chant a ridiculous mantra over it.

**It is only a joke.** There is no real black magic here. Use it with friends who will laugh, never to bully anyone.

## Links

| What | Link |
|---|---|
| Live site | https://chetabadi.vercel.app |
| Code | https://github.com/manideeppeyyala/chetabadi |

## How it works

1. **Entrance:** the "Randira Randi" dialogue plays on arrival. Most browsers block sound until a touch, so there a haunted door fills the screen: touching it plays the dialogue at once and opens the site.
1. **Language:** Telugu or English is asked first.
2. **Instructions:** a funny "only for fun, no personal grudges" notice that has to be accepted.
3. **Mantrik:** choose the male (మాంత్రికుడు) or female (మాంత్రికురాలు) one. The chosen one rises on the full screen with lightning and crows to a film dialogue: "Pasupathi! Pasupathi!" for the male, "Amma Bommali" for the female. A tap skips it.
4. **Photo:** pick a photo, then drag, resize or turn it to fit the doll's face. Two-finger pinch also resizes. A name is optional.
5. **Mantra type:** good (మంచి), normal (మామూలు) or boothu (బూతు).
6. **Category:** biryani, farts, phone, wedding, office, sleep, or write your own.
7. **Sub-category:** for normal and boothu mantras, each category asks what the mantra is for (table below). Good mantras skip this step.
9. **Ritual:** the mantrik chants, then gives four orders one at a time: lemon, chilli, clove, feather. Only the ordered item glows and can be tapped. It flies into the fire, the fire flares and "Laka laka laka" plays. After the fourth, the mantra is spoken and **స్వాహా!** unlocks. Boothu mode uses ruder orders.
10. **Finish:** the official antidote is to buy the friend a biryani.

### Sub-categories

| Category | Sub-categories |
|---|---|
| బిర్యానీ | ముక్క దొరకకుండా ఉండడానికి, తినేటప్పుడు పరువు పోవడానికి, ఆకలితో మాడిపోవడానికి |
| పిత్తులు | తిన్న వెంటనే పిత్తులు రావడానికి, జనంలో పరువు పోవడానికి, బాత్రూమ్ కష్టాలకు |
| ఫోన్ | ఫోన్ పని చెయ్యకుండా ఉండడానికి, తప్పు మెసేజ్‌లు వెళ్ళడానికి, రీల్స్ పిచ్చి వదలడానికి |
| పెళ్ళి | పెళ్ళి ఆగిపోవడానికి, పెళ్ళి కాకుండా ఉండడానికి, పెళ్ళిలో పరువు పోవడానికి |
| ఆఫీసు | బాస్‌కి దొరికిపోవడానికి, మీటింగ్‌లో పరువు పోవడానికి, పని పెరిగిపోవడానికి |
| నిద్ర | నిద్ర పట్టకుండా ఉండడానికి, గురకతో పరువు పోవడానికి, పీడకలలు రావడానికి |

## Features

- 84 mantras, each in Telugu and English: 12 good, 36 normal and 36 boothu.
- 3 nonsense opening chants, including "ఓం భూం బుష్ బుడ్డింగ్ బ్లాంక్ బుద్ధిష్కా".
- Night scene with a blood moon, banyan tree, graves, fog and flying crows.
- Two animated mantriks (horned male, wild-haired female) with glowing eyes, claws and fangs. Their mouths move while they speak.
- A cursed cloth doll with a stitched mouth, pins, claws and a skull charm. The photo sits inside its stitched hood.
- Spoken mantras: a deeper voice for the male mantrik and a higher one for the female. Other sounds get quieter while they speak.
- Background clips now and then: a girl screaming (four different ones, never over a voice) and the Kanchana music, which can also play softly under the ritual.
- Sounds: wind, low drone, howls, crow caws, owl, thunder, creaking door, heartbeat, cackle, bell, drums, boing and farts. All are generated in the browser, except the clips in `audio/`.
- Sound button to mute everything. Sound pauses when the tab is hidden.
- Crows and animation are switched off for people whose device asks for reduced motion.

## The talking mantrik

The mantrik guides the visitor through every screen in the owner's voice: welcome, language, rules, choosing a mantrik, the photo, the kind of mantra, the final swaha and the ending. `TALK` in `mantras.js` holds the words and `FLOW` sets which lines play on which screen. A visitor can tap ahead at any time.

While a line plays, its words light up and the thing being talked about glows or moves. English visitors hear the same Telugu voice with English text.

## Gifts

The gift section is hidden for now. When `GIFT` in `app.js` holds a Topmate link, the last screen shows a button where visitors can leave a voluntary tip, from ₹16. It is not a charity donation and nothing is sold. Payment details are entered on Topmate, never on this site.

## Content rules

- Boothu mantras stay at the వెధవ / సన్నాసి / గాడిద level. The boothu ritual orders also use దెంగు as slang for "throw", always about the item, never about the person. No sexual insults, family insults, caste or religious insults.
- The joke is on silly bad luck. No mantra wishes death, illness or injury, and none targets a person's spouse or family.
- The photo itself is never distorted or drawn on. It only sits on the doll's face.

## Privacy

The photo is processed inside the browser and is never uploaded or saved. Closing or refreshing the page removes it. For the default voice, voices installed on the device are preferred; if a browser offers only an online voice, the mantra text, including the name, goes to that browser's speech service. The site has no accounts, database or analytics. Fonts are loaded from Google Fonts.

## Voices

The ritual uses the site owner's own voice, tuned two ways: deep and giant for the male mantrik, high and ghostly for the female. Recorded so far: the guide on every screen, all the ritual orders, six chants, the doll line, the final swaha, two wedding mantras and one fart mantra. Other mantras still use the device's default voice.

The scene follows the recording. `cues.js` holds the time of each spoken phrase, laugh and effect, so:

- words light up as they are said, and an item can be tapped once its order has been spoken;
- the mouth, arms, eyes and fire move with the loudness of the voice;
- the mantrik shakes on each "ha" of a laugh, and the big explosion lands on the word "స్వాహా";
- if the visitor waits, the mantrik repeats the order.

For each line the site uses the first of these it finds:

1. A recording listed in `VOICES`.
2. The phone or computer's own default speaking voice.

The default voice depends on the device. Many devices have only one Telugu voice, so the male and female mantriks share it at different pitches. If a device has no Telugu voice, lines without a recording stay silent and only the sound effects play. Visitors cannot add their own voice.

### Adding permanent recordings

1. Read the lines and ids in [VOICE-SCRIPT.md](VOICE-SCRIPT.md).
2. Put the files in `audio/`.
3. List them in `VOICES` at the bottom of `mantras.js`:

```js
window.VOICES = {
  // keep the lines already there, then add yours:
  'chant-1': 'audio/chant-1.m4a',                  // same clip for both mantriks
  'swaha-m': 'audio/swaha-m.m4a',                  // male only
  'swaha-f': 'audio/swaha-f.m4a',                  // female only
  'wedding-stop-s1': 'audio/wedding-stop-s1.m4a'   // one mantra
};
```

### Clips in use

| File | When it plays |
|---|---|
| `entrance.mp3` | Entering the site |
| `select-m.mp3` | Choosing the male mantrik |
| `select-f.mp3` | Choosing the female mantrik |
| `laka.mp3`, `laka-short.mp3` | After an item burns (full one for the lemon) |
| `tuned-*.mp3` | The owner's voice in the ritual |
| `girl-1.mp3` to `girl-4.mp3`, `kanchana.mp3` | Now and then in the background |

Apart from the `tuned-*` files, these are short film clips supplied by the site owner. The rights belong to their makers.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page shell and the doll drawing |
| `style.css` | Layout, colours and animation |
| `mantras.js` | Every mantra, chant and the voice list |
| `scene.js` | Background, crows, lightning, mantriks and fire |
| `sound.js` | Sound effects and voice playback |
| `thanks.html` | Thank-you page for people who leave a gift |
| `app.js` | Screens, text in both languages, photo adjuster |
| `cues.js` | Tuned voice files and their timing |
| `voices.js` | Newer recordings added from the private studio |
| `VOICE-SCRIPT.md` | Every line and id, for recording voices |
| `audio/` | Real voice recordings go here |

## Run it locally

No build step and nothing to install:

```bash
python3 -m http.server 5188
```

Then open http://localhost:5188.

## Testing status

Played through in desktop Chrome at phone size: language, photo adjust, sub-categories, ritual, finish, sound output, and both mantriks speaking in Telugu and English. Not yet tested on a real iPhone or Android phone.

## Changes

### 20 December 2026: the talking mantrik

- The mantrik now speaks on every screen, from the welcome to the goodbye.
- Added three chants, two recorded mantras and new lemon, clove and feather orders.
- Replaced the final screen with a full scene and the guru story.
- Faster guide: lines follow each other without waiting for the echo, long laughs at the start are shortened, and each screen's lines load before you reach it.

### 20 December 2026: gifts

- Added an optional gift button (₹16 or more) for the last screen. It is hidden until its own Topmate page is ready.
- Added `thanks.html`, the page a giver gets after paying.

### 20 December 2026: the owner's voice

- Added 15 recorded lines, each tuned for the male and the female mantrik.
- The ritual now waits for the voice, lights up the words and moves with it.
- The chilli and feather orders on screen now match what is said.

### 20 December 2026: film sounds and guided ritual

- Choosing a mantrik plays "Pasupathi" or "Amma Bommali" with a full-screen rise.
- The ritual is now guided: the mantrik orders each item into the fire, followed by "Laka laka".
- Added girl screams and Kanchana music in the background from time to time.

### 20 December 2026: mantrik dialogue

- Prepared the mantrik buttons for dialogue clips.
- Removed the step where visitors could record or add their own voice.

### 20 December 2026: entrance dialogue

- Added the "Randira Randi" dialogue when someone enters the site.
- Added the haunted door, so the first touch starts the dialogue immediately.

### 20 December 2026: voices and scarier characters

- Mantriks now speak the mantras aloud.
- Added sub-categories and grew from 36 to 84 mantras.
- Added the voice step: default voice, record your own, or add an audio file.
- Redrew the doll and both mantriks to be much scarier.
- Added the voice recording script.

### 20 December 2026: first version

- Built the doll, photo adjuster, language choice, instructions, mantra types, categories and own-mantra option.
- Replaced the first plain yellow look with the horror scene.
- Added the male/female mantrik choice, crows and horror sounds.
- Fixed Telugu name joining, so "రవి కి" reads "రవికి".
