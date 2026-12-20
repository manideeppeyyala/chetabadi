// All mantras live here. {n} becomes the person's name.
// Each mantra is [Telugu, English]. Ids are built below: <category>-g1, <category>-<sub>-n1, <category>-<sub>-s1
window.CATEGORIES = [
 {id:'biryani',icon:'🍗',te:'బిర్యానీ',en:'Biryani',
  good:[['{n} ప్లేటులో ఎప్పుడూ లెగ్ పీసే పడాలి','May {n} always get the leg piece'],['{n} బిర్యానీకి ఎక్స్‌ట్రా రైతా ఫ్రీగా రావాలి','May {n} get extra raita, free, forever']],
  subs:[
   {id:'bite',te:'ముక్క దొరకకుండా ఉండడానికి',en:'To never find a chicken piece',
    normal:[['{n} తినే బిర్యానీలో లవంగాలు, యాలకులు, చెత్త చెదారమంతా రావాలి','May every bite of biryani {n} takes be cloves, cardamom and assorted rubbish'],['{n} చికెన్ ముక్క కోసం వెతికితే ఆలుగడ్డ దొరకాలి','May {n} dig for the chicken piece and find a potato']],
    spicy:[['ఈ తిండిబోతు వెధవ {n} ప్లేటులో ముక్క కాదు, ఎముక కూడా పడకూడదు','May {n}, that greedy idiot, not get even a bone'],['ఈ దరిద్రపు సన్నాసి {n} బిర్యానీ పార్సిల్ విప్పితే ఉప్మా ఉండాలి','May {n}, that wretched clown, open the biryani parcel and find upma']]},
   {id:'shame',te:'తినేటప్పుడు పరువు పోవడానికి',en:'To be embarrassed while eating',
    normal:[['{n} తెల్ల చొక్కా మీదే సాంబార్ పడాలి','May the sambar land only on the white shirt of {n}'],['{n} పళ్ళలో కొత్తిమీర ఇరుక్కుని, ఎవ్వరూ చెప్పకూడదు','May coriander stick in the teeth of {n} and nobody say a word']],
    spicy:[['ఈ సన్నాసి {n} నోట్లో పెట్టుకునే పానీపూరీ మొహం మీదే పేలాలి','May the pani puri explode all over {n}, that useless clown'],['ఈ తిండిబోతు గాడిద {n} పక్కోడి ప్లేటులో చెయ్యి పెట్టి దొరికిపోవాలి','May {n}, that greedy donkey, be caught with a hand in someone else\'s plate']]},
   {id:'hungry',te:'ఆకలితో మాడిపోవడానికి',en:'To stay hungry',
    normal:[['{n} ఆర్డర్ చేసిన ఫుడ్ పక్క వీధిలోనే తిరుగుతూ ఉండాలి','May the food {n} ordered circle the next street forever'],['{n} వంతు వచ్చేసరికి బిర్యానీ గిన్నె ఖాళీ అవ్వాలి','May the biryani pot be empty exactly when {n} gets there']],
    spicy:[['ఈ ఆకలి వెధవ {n} ఫ్రిజ్ తెరిస్తే ఖాళీ సీసాలే వెక్కిరించాలి','May empty bottles mock {n}, that hungry idiot, from the fridge'],['ఈ పనికిమాలిన {n} దాచుకున్న ముక్కని పిల్లి ఎత్తుకుపోవాలి','May a cat steal the piece {n}, that good-for-nothing, was saving']]}]},
 {id:'gas',icon:'💨',te:'పిత్తులు',en:'Farts',
  good:[['{n} కడుపు ఎప్పుడూ గ్యాస్ లేకుండా చల్లగా ఉండాలి','May the stomach of {n} stay calm and gas-free'],['{n} పిత్తినా నింద పక్కోడి మీదకే పోవాలి','May {n} fart and someone else always get the blame']],
  subs:[
   {id:'instant',te:'తిన్న వెంటనే పిత్తులు రావడానికి',en:'To fart right after eating',
    normal:[['{n} తిన్న వెంటనే పిత్తులు రావాలి','May the farts arrive the second {n} finishes eating'],['{n} ఒక్క ముల్లంగి తింటే పది పిత్తులు రావాలి','May one radish give {n} ten farts']],
    spicy:[['ఈ పిత్తుల సన్నాసి {n} తుమ్మితే పిత్తు, దగ్గితే పిత్తు రావాలి','May {n}, that gasbag, fart with every sneeze and every cough'],['ఈ కంపు వెధవ {n} ముడ్డి దీపావళి బాంబులా పేలాలి','May the arse of {n}, that stinky idiot, go off like a Diwali bomb']]},
   {id:'public',te:'జనంలో పరువు పోవడానికి',en:'To be embarrassed in public',
    normal:[['లిఫ్ట్ నిండా జనం ఉన్నప్పుడే {n} కి గ్యాస్ రావాలి','May {n} only get gas in a packed lift'],['అందరూ నిశ్శబ్దంగా ఉన్నప్పుడే {n} పిత్తు పాట పాడాలి','May the fart of {n} sing only in total silence']],
    spicy:[['ఈ దరిద్రపు వెధవ {n} ముడ్డి మీటింగ్ మధ్యలో ట్రంపెట్‌లా మోగాలి','May the arse of {n}, that wretched idiot, play trumpet mid-meeting'],['ఈ గాడిద {n} పిత్తితే వీధి కుక్కలు కూడా ఊరు వదిలి పారిపోవాలి','May street dogs leave town when {n}, that donkey, farts']]},
   {id:'toilet',te:'బాత్రూమ్ కష్టాలకు',en:'For bathroom trouble',
    normal:[['{n} కి అర్జెంట్ అయినప్పుడే బాత్రూమ్ బిజీగా ఉండాలి','May the bathroom be busy whenever {n} is desperate'],['{n} బాత్రూమ్‌లో ఉండగానే నీళ్ళు ఆగిపోవాలి','May the water stop while {n} is in the bathroom']],
    spicy:[['ఈ దద్దమ్మ {n} బాత్రూమ్‌లో కూర్చోగానే ఫోన్ అందులోనే పడాలి','May the phone of {n}, that nitwit, fall straight into the toilet'],['ఈ ముడ్డి బరువు వెధవ {n} గంట కూర్చున్నా పని అవ్వకూడదు','May {n}, that heavy-arsed idiot, sit an hour with no result']]}]},
 {id:'phone',icon:'📱',te:'ఫోన్',en:'Phone',
  good:[['{n} ఎక్కడికెళ్ళినా ఫ్రీ వైఫై దొరకాలి','May {n} find free wifi everywhere'],['{n} పెట్టిన ప్రతి రీల్ వైరల్ అవ్వాలి','May every reel {n} posts go viral']],
  subs:[
   {id:'dead',te:'ఫోన్ పని చెయ్యకుండా ఉండడానికి',en:'To make the phone useless',
    normal:[['{n} ఫోన్ ఛార్జింగ్ ఎప్పుడూ 1% దగ్గరే ఉండాలి','May the phone {n} carries live at 1% battery'],['{n} ఛార్జర్ ఒక్క యాంగిల్‌లోనే పని చెయ్యాలి','May the charger of {n} work at only one angle']],
    spicy:[['ఈ ఫోన్ పిచ్చి వెధవ {n} రాత్రంతా ఛార్జింగ్ పెట్టి స్విచ్ వెయ్యడం మర్చిపోవాలి','May {n}, that phone-mad idiot, charge all night with the switch off'],['ఈ దరిద్రపు సన్నాసి {n} నెట్ బ్యాంక్ ఓటీపీ వచ్చేసరికి ఆగిపోవాలి','May the network die on {n}, that wretched clown, just as the OTP arrives']]},
   {id:'wrong',te:'తప్పు మెసేజ్‌లు వెళ్ళడానికి',en:'To send messages to the wrong people',
    normal:[['{n} పంపే స్టిక్కర్ ఫ్యామిలీ గ్రూప్‌లోకే వెళ్ళాలి','May the sticker {n} sends go to the family group'],['{n} ఆటో కరెక్ట్ ప్రతి మెసేజ్ పాడు చెయ్యాలి','May autocorrect ruin every message {n} types']],
    spicy:[['ఈ సన్నాసి {n} పాత క్రష్ ఫోటోకి అర్ధరాత్రి పొరపాటున లైక్ కొట్టాలి','May {n}, that clown, like an old crush\'s photo at midnight by accident'],['ఈ వాగుడుకాయ వెధవ {n} ఎవరిని తిట్టారో వాళ్ళకే స్క్రీన్‌షాట్ పంపాలి','May {n}, that blabbering idiot, send the gossip screenshot to the person in it']]},
   {id:'reels',te:'రీల్స్ పిచ్చి వదలడానికి',en:'To cure reel addiction',
    normal:[['{n} రీల్ చూస్తుంటే క్లైమాక్స్‌లోనే బఫరింగ్ రావాలి','May every reel buffer right at the climax for {n}'],['{n} ఫీడ్ నిండా ఇన్సూరెన్స్ యాడ్సే రావాలి','May the feed of {n} be nothing but insurance ads']],
    spicy:[['ఈ ఫోన్ పిచ్చి గాడిద {n} పడుకుని రీల్స్ చూస్తుంటే ఫోన్ ముక్కు మీద పడాలి','May the phone drop right on the nose of {n}, that screen-addicted donkey'],['ఈ కోతి మొహం {n} పెట్టిన రీల్‌కి ఒకే ఒక్క లైక్ రావాలి, అది కూడా సొంతదే','May the reel of {n}, that monkey-face, get one like, and from themselves']]}]},
 {id:'wedding',icon:'💍',te:'పెళ్ళి',en:'Wedding',
  good:[['{n} కి బిర్యానీ బాగా వండే జోడీ దొరకాలి','May {n} marry someone who cooks superb biryani'],['{n} పెళ్ళి ఫోటోల్లో ఒక్కదాంట్లో కూడా కళ్ళు మూసుకోకూడదు','May {n} not blink in a single wedding photo']],
  subs:[
   {id:'stop',te:'పెళ్ళి ఆగిపోవడానికి',en:'To stop the wedding',
    normal:[['{n} పెళ్ళి ఆగిపోవాలి, పంతులు గారు వేరే పెళ్ళికి వెళ్ళిపోవాలి','May the wedding of {n} stop because the priest went to a different one'],['{n} పెళ్ళి కార్డులో తేదీ తప్పు పడి, అందరూ మర్నాడు రావాలి','May the wedding card of {n} have the wrong date and everyone come a day late']],
    spicy:[['ఈ పెళ్ళి పిచ్చి వెధవ {n} పెళ్ళి ఆగిపోవాలి, తాళిబొట్టు కోతి ఎత్తుకుపోవాలి','May the wedding of {n}, that marriage-mad idiot, stop because a monkey stole the thali'],['ఈ నిద్రమొహం గాడిద {n} ముహూర్తం టైమ్‌కి గురక పెట్టి పడుకోవాలి','May {n}, that sleepy donkey, snore right through the muhurtham']]},
   {id:'single',te:'పెళ్ళి కాకుండా ఉండడానికి',en:'To stay unmarried',
    normal:[['{n} మ్యాట్రిమోనీ ప్రొఫైల్‌కి బ్యాంకు లోన్ కాల్సే రావాలి','May the matrimony profile of {n} attract only loan calls'],['{n} పెళ్ళి చూపులకి వెళ్తే అందరూ బజ్జీలు తిని వెళ్ళిపోవాలి','May everyone at the match-making of {n} eat the bajjis and leave']],
    spicy:[['ఈ ముదురు బెండకాయ వెధవ {n} కి పెళ్ళి కాకూడదు, ఊరందరి పెళ్ళిళ్ళలో వడ్డించాలి','May {n}, that overripe okra, stay single and serve food at everyone else\'s wedding'],['ఈ కోతి మొహం సన్నాసి {n} ఫోటో చూసి పెళ్ళిళ్ళ బ్రోకరే పారిపోవాలి','May the marriage broker run away from the photo of {n}, that monkey-faced clown']]},
   {id:'shame',te:'పెళ్ళిలో పరువు పోవడానికి',en:'To be embarrassed at the wedding',
    normal:[['పెళ్ళి రోజు {n} చెప్పులు పక్కింటోళ్ళతో లేచిపోవాలి','May the wedding shoes of {n} elope with the neighbours'],['{n} పెళ్ళి డ్యాన్స్ చూసి బ్యాండ్ వాళ్ళే ఆపెయ్యాలి','May the band itself stop after seeing {n} dance']],
    spicy:[['ఈ పెళ్ళి పిచ్చి వెధవ {n} బట్టలు మండపంలోనే టర్రుమని చిరగాలి','May the wedding clothes of {n}, that marriage-mad idiot, rip on stage'],['ఈ దరిద్రపు సన్నాసి {n} తాళి టైమ్‌లోనే బర్రుమని పిత్తాలి, మైక్ ఆన్‌లో ఉండాలి','May {n}, that wretched clown, fart at the sacred moment with the mic on']]}]},
 {id:'office',icon:'💼',te:'ఆఫీసు',en:'Office',
  good:[['{n} జీతం పెరగాలి, పని తగ్గాలి','May the salary of {n} go up and the work go down'],['{n} వెళ్ళాల్సిన ప్రతి మీటింగ్ క్యాన్సిల్ అవ్వాలి','May every meeting {n} has to attend be cancelled']],
  subs:[
   {id:'boss',te:'బాస్‌కి దొరికిపోవడానికి',en:'To get caught by the boss',
    normal:[['{n} సిక్ లీవ్ పెట్టి సినిమాకి వెళ్తే పక్క సీట్లో బాస్ ఉండాలి','May {n} take sick leave for a movie and find the boss in the next seat'],['{n} రీల్స్ చూస్తున్నప్పుడే బాస్ వెనక నిలబడాలి','May the boss stand behind {n} exactly during reels']],
    spicy:[['ఈ పనిదొంగ వెధవ {n} బాస్‌ని తిట్టిన మెసేజ్ బాస్‌కే వెళ్ళాలి','May {n}, that lazy idiot, send the boss-bashing message to the boss'],['ఈ అబద్ధాల సన్నాసి {n} చచ్చిపోయాడని చెప్పిన తాతయ్య ఆఫీసుకి రావాలి','May the grandfather {n}, that lying clown, declared dead walk into the office']]},
   {id:'meeting',te:'మీటింగ్‌లో పరువు పోవడానికి',en:'To be embarrassed in meetings',
    normal:[['{n} మ్యూట్ చెయ్యడం మర్చిపోయి మీటింగ్‌లో పాట పాడాలి','May {n} forget to mute and sing through the meeting'],['{n} స్క్రీన్ షేర్ చేస్తే జాబ్ సెర్చ్ పేజీ కనిపించాలి','May {n} share the screen and show the job search page']],
    spicy:[['ఈ బద్ధకపు గాడిద {n} కూర్చున్న కుర్చీ పిత్తినట్టు సౌండ్ చెయ్యాలి','May the chair under {n}, that lazy donkey, make fart noises all day'],['ఈ దద్దమ్మ {n} కెమెరా ఆన్‌లో ఉందని తెలీక ముక్కులో వేలు పెట్టాలి','May {n}, that nitwit, pick their nose with the camera on']]},
   {id:'work',te:'పని పెరిగిపోవడానికి',en:'To get buried in work',
    normal:[['{n} సెలవు పెట్టిన రోజే బాస్ ఫోన్ చెయ్యాలి','May the boss call only when {n} is on leave'],['శుక్రవారం సాయంత్రం ఆరు గంటలకే {n} కి కొత్త పని రావాలి','May new work reach {n} at six every Friday evening']],
    spicy:[['ఈ పనికిమాలిన వెధవ {n} సేవ్ చెయ్యకుండానే ల్యాప్‌టాప్ ఆగిపోవాలి','May the laptop of {n}, that good-for-nothing, die before saving'],['ఈ సోంబేరి గాడిద {n} కి జీతం ఒకరిది, పని పది మందిది రావాలి','May {n}, that lazy donkey, get one salary and ten people\'s work']]}]},
 {id:'sleep',icon:'🦟',te:'నిద్ర',en:'Sleep',
  good:[['{n} పడుకోగానే హాయిగా నిద్ర పట్టాలి','May {n} fall asleep the moment they lie down'],['{n} దిండు రెండు వైపులా చల్లగా ఉండాలి','May both sides of the pillow be cool for {n}']],
  subs:[
   {id:'awake',te:'నిద్ర పట్టకుండా ఉండడానికి',en:'To stay awake all night',
    normal:[['{n} నిద్రపోగానే చెవి దగ్గర ఒకే ఒక్క దోమ పాట పాడాలి','May one single mosquito sing to {n} all night'],['{n} దుప్పటి కప్పుకుంటే కాళ్ళు బయటికి రావాలి','May the blanket always be too short for {n}']],
    spicy:[['ఈ సోంబేరి సన్నాసి {n} కి అర్ధరాత్రి అర్జెంట్ అవ్వాలి, బాత్రూమ్‌లో నీళ్ళు రాకూడదు','May {n}, that lazy clown, need the toilet at 3 am and find no water'],['ఈ నిద్రమొహం వెధవ {n} ముడ్డి మీద దోమలు పార్టీ చేసుకోవాలి','May mosquitoes party on the arse of {n}, that sleepy idiot']]},
   {id:'snore',te:'గురకతో పరువు పోవడానికి',en:'To be shamed by snoring',
    normal:[['{n} గురక రికార్డింగ్ ఫ్యామిలీ గ్రూప్‌లో వైరల్ అవ్వాలి','May the snoring of {n} go viral in the family group'],['{n} బస్సులో నిద్రపోతే పక్కోడి భుజం తడిసిపోవాలి','May {n} drool on a stranger\'s shoulder in the bus']],
    spicy:[['ఈ గురక వెధవ {n} గురకకి వీధి కుక్కలు కోరస్ పాడాలి','May street dogs sing chorus to the snoring of {n}, that human tractor'],['ఈ గాడిద {n} గురక విని పక్కింటోళ్ళు భూకంపం అనుకోవాలి','May the neighbours mistake the snoring of {n}, that donkey, for an earthquake']]},
   {id:'dream',te:'పీడకలలు రావడానికి',en:'To have silly nightmares',
    normal:[['{n} కలలో రోజూ మ్యాథ్స్ పరీక్షే రావాలి','May {n} dream of the maths exam every night'],['{n} కలలో బిర్యానీ నోటి దాకా వచ్చి మెలకువ రావాలి','May {n} wake up just as the dream biryani reaches the mouth']],
    spicy:[['ఈ పిరికి సన్నాసి {n} కలలో దెయ్యం వచ్చి అప్పు అడగాలి','May a ghost visit {n}, that cowardly clown, and ask for a loan'],['ఈ దద్దమ్మ వెధవ {n} కలలో బట్టల్లేకుండా బస్టాండ్‌లో నిలబడాలి','May {n}, that nitwit, dream of standing at the bus stand with no clothes']]}]}
];
const number=(list,key)=>list.map(([te,en],i)=>({id:`${key}${i+1}`,te,en}));
for(const c of CATEGORIES){c.good=number(c.good,c.id+'-g');for(const s of c.subs){s.normal=number(s.normal,`${c.id}-${s.id}-n`);s.spicy=number(s.spicy,`${c.id}-${s.id}-s`)}}

window.CHANTS = [
  {id:'chant-1',te:'ఓం భూం బుష్ బుడ్డింగ్ బ్లాంక్ బుద్ధిష్కా!',en:'Om boom bush budding blank buddhishka!'},
  {id:'chant-2',te:'హ్రీం క్రీం ఐస్‌క్రీం, డబుల్ చాక్లెట్ క్రీం!',en:'Hreem kreem ice-cream, double chocolate cream!'},
  {id:'chant-3',te:'జింగిడి జింగిడి పకోడీ, ఛూ మంతర్ బజ్జీ!',en:'Jingidi jingidi pakodi, choo mantar bajji!'}
];

// What the mantrik orders during the ritual, in this order. normal = also used for good mantras.
window.STEPS = [
  {id:'lemon',icon:'🍋',
   normal:{te:'నిమ్మకాయ తీసుకొని మంటల్లో వెయ్యి!',en:'Take the lemon and throw it in the fire!'},
   spicy:{te:'నిమ్మకాయలు తీసుకొని మంటల్లో దెంగు!',en:'Take the lemons and chuck them in the bloody fire!'}},
  {id:'chilli',icon:'🌶️',
   normal:{te:'ఇప్పుడు మిరపకాయలు మంటల్లో వెయ్యి!',en:'Now throw the chillies in the fire!'},
   spicy:{te:'మిరపకాయలు కూడా మంటల్లో దెంగు, పొగ రావాలి!',en:'Chuck the damn chillies in too, I want smoke!'}},
  {id:'clove',icon:'🟤',
   normal:{te:'బిర్యానీలో మిగిలిన లవంగాలు మంటల్లో వెయ్యి!',en:'Throw in the cloves left over from the biryani!'},
   spicy:{te:'ఒరేయ్ సన్నాసి, లవంగాలు కూడా మంటల్లో దెంగు!',en:'Oi, you clown, chuck the bloody cloves in too!'}},
  {id:'feather',icon:'🪶',
   normal:{te:'చివరిగా కాకి ఈక మంటల్లో వెయ్యి!',en:'Last one, throw the crow feather in the fire!'},
   spicy:{te:'కాకి ఈక పీకి మంటల్లో దెంగు!',en:'Pluck that crow feather and chuck it in the damn fire!'}}
];

// Your recordings. Put files in the audio folder and list them by id (ids are in VOICE-SCRIPT.md).
// Same clip for both mantriks:   'swaha': 'audio/swaha.m4a'
// Separate male / female clips:  'swaha-m': 'audio/swaha-m.m4a', 'swaha-f': 'audio/swaha-f.m4a'
// Played when a mantrik is chosen: 'select-m': 'audio/select-m.mp3', 'select-f': 'audio/select-f.mp3'
// (these two are never spoken by the default voice)
// Anything else not listed is spoken by the phone's own default voice.
window.VOICES = {
  'select-m': 'audio/select-m.mp3',     // Pasupathi! Pasupathi! Pasupathi!
  'select-f': 'audio/select-f.mp3',     // Amma Bommali!
  'laka': 'audio/laka.mp3',             // after the first item burns
  'laka-short': 'audio/laka-short.mp3'  // after the other items burn
};

// Played now and then in the background.
window.SCARES = {
  girl: ['audio/girl-1.mp3','audio/girl-2.mp3','audio/girl-3.mp3','audio/girl-4.mp3'],
  kanchana: ['audio/kanchana.mp3']
};
