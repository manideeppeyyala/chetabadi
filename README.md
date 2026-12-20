# సరదా చేతబడి (Sarada Chetabadi)

A spooky, silly Telugu/English web app. Put a friend's photo on a cloth doll, pick a mantrik, and let them chant a ridiculous mantra over it.

**It is only a joke.** There is no real black magic here. Use it with friends who will laugh, never to bully anyone.

## Links

| What | Link |
|---|---|
| Live site | https://chetabadi.vercel.app |
| Code | https://github.com/manideeppeyyala/chetabadi |

## How it works

1. **Language:** Telugu or English is asked first.
2. **Instructions:** a funny "only for fun, no personal grudges" notice that has to be accepted.
3. **Mantrik:** choose the male (మాంత్రికుడు) or female (మాంత్రికురాలు) one.
4. **Photo:** pick a photo, then drag, resize or turn it to fit the doll's face. Two-finger pinch also resizes. A name is optional.
5. **Mantra type:** good (మంచి), normal (మామూలు) or boothu (బూతు).
6. **Category:** biryani, farts, phone, wedding, office, sleep, or write your own.
7. **Ritual:** drop lemon, chilli, clove or feather on the doll. Each of the first three drops reveals a line of the mantra, then **స్వాహా!** unlocks.
8. **Finish:** the official antidote is to buy the friend a biryani.

## Features

- 36 mantras, each in Telugu and English: 6 categories x 3 types x 2. Picking a category again gives its other mantra.
- 3 nonsense opening chants, including "ఓం భూం బుష్ బుడ్డింగ్ బ్లాంక్ బుద్ధిష్కా".
- Night scene with a blood moon, banyan tree, graves, fog and flying crows.
- Two animated mantriks with moving eyes and arms, and two fires.
- Sounds: wind, low drone, howls, crow caws, owl, thunder, creaking door, heartbeat, cackle, bell, drums, boing and farts. All are generated in the browser, so there are no sound files.
- Sound button to mute everything. Sound pauses when the tab is hidden.
- Crows and animation are switched off for people whose device asks for reduced motion.

## Content rules

- Boothu mantras stay at the వెధవ / సన్నాసి / గాడిద level. No sexual abuse, family insults, caste or religious insults.
- The joke is on silly bad luck. No mantra wishes death, illness or injury, and none targets a person's spouse or family.
- The photo itself is never distorted or drawn on. It only sits on the doll's face.

## Privacy

The photo is processed inside the browser and is never uploaded or saved. Closing or refreshing the page removes it. The site has no accounts, database or analytics. Fonts are loaded from Google Fonts.

## Adding voice recordings

There are no voices yet, and no AI voices are used. To add real recordings:

1. Put the file in `audio/`, for example `audio/biryani-n1.m4a`.
2. List it in `VOICES` at the bottom of `mantras.js`:

```js
window.VOICES = {
  'chant': 'audio/chant.m4a',            // opening chant (one clip for all three chants)
  'target': 'audio/target.m4a',          // "ఓ బొమ్మా!" line
  'biryani-n1': 'audio/biryani-n1.m4a',  // one mantra, by its id
  'swaha': 'audio/swaha.m4a'             // final స్వాహా
};
```

Mantra ids are the first item of each entry in `mantras.js`: `g` is good, `n` is normal, `s` is boothu.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page shell and the doll drawing |
| `style.css` | Layout, colours and animation |
| `mantras.js` | Every mantra, chant and the voice list |
| `scene.js` | Background, crows, lightning, mantriks and fire |
| `sound.js` | Sound effects and voice playback |
| `app.js` | Screens, text in both languages, photo adjuster |
| `audio/` | Real voice recordings go here |

## Run it locally

No build step and nothing to install:

```bash
python3 -m http.server 5188
```

Then open http://localhost:5188.

## Testing status

Played through in a desktop browser at phone size: language, photo adjust, ritual, finish and sound output. Not yet tested on a real iPhone or Android phone.

## Changes

### 20 December 2026: first version

- Built the doll, photo adjuster, language choice, instructions, mantra types, categories and own-mantra option.
- Replaced the first plain yellow look with the horror scene.
- Added the male/female mantrik choice, crows and horror sounds.
- Fixed Telugu name joining, so "రవి కి" reads "రవికి".
