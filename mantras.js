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

// Mantras recorded by the owner come first in their boothu list. They already have a voice.
const recorded=(cat,sub,m)=>CATEGORIES.find(c=>c.id===cat).subs.find(s=>s.id===sub).spicy.unshift(m);
recorded('gas','public',{id:'gas-voice',te:'వాళ్ళ కాలేజ్‌లోగానీ, ఆఫీస్‌లోగానీ, వాడు ఎక్కడ ఉంటే అక్కడ వాడిని పిత్తేసేవాడు అని పిలవాలి! వాడి పిత్తుకు బ్రాండ్ కావాలి, ప్రపంచంలో పిత్తులతో ఫేమస్ అయిన ఫస్ట్ పర్సన్‌గా అవార్డ్ రావాలి!',en:'At college or at the office, wherever he goes, let them call him the Farter! Let his farts become a brand, and let him win the award for the first person in the world famous for them!'});
recorded('wedding','stop',{id:'wedding-voice',te:'వాడు ఆఫీస్‌లో ప్యూన్‌ని ఇన్విటేషన్ ఇచ్చి పిలిస్తే, ఆ ప్యూన్‌తోనే పెళ్ళికూతురు లేచిపోవాలి! లేకపోతే పంతులుతో, లేకపోతే క్యాటరింగ్ అబ్బాయితో! ఎవరితో లేచిపోకపోతే, పీటల మీదే కళ్ళు తిరిగి కింద పడిపోవాలి!',en:'If he invites the office peon, let the bride run off with the peon! If not, with the priest, or with the catering boy! If with nobody, let her faint right there on the wedding seat!'});

window.CHANTS = [
  {id:'chant-1',te:'ఓం భూం బుష్ బుడ్డింగ్ బ్లాంక్ బుద్ధిష్కా!',en:'Om boom bush budding blank buddhishka!'},
  {id:'chant-2',te:'హ్రీం క్రీం ఐస్‌క్రీం, డబుల్ చాక్లెట్ క్రీం!',en:'Hreem kreem ice-cream, double chocolate cream!'},
  {id:'chant-3',te:'జింగిడి జింగిడి పకోడీ, ఛూ మంతర్ బజ్జీ!',en:'Jingidi jingidi pakodi, choo mantar bajji!'},
  {id:'chant-4',te:'హైదరాబాదు మధ్యలో ఉంటుంది ఎర్రగడ్డ! వీడి గు*లో ఉంటుంది సెగ్గడ్డ!',en:'In the middle of Hyderabad sits Erragadda! On his backside sits a boil!'},
  {id:'chant-5',te:'నల్లగా ఉంటే కరివేపాకు, కత్తితో కోస్తే కొత్తిమీరాకు! వీరి వీరి గుమ్మడి పండు, వీరి పేరేమిటి? ఎక్కడి దొంగలు అక్కడే గప్‌చుప్!',en:'If it is dark, curry leaf! If you chop it, coriander! Pumpkin, pumpkin, what is their name? Thieves, freeze where you are!'},
  {id:'chant-6',te:'దింబరు బుంబరు డుం బుం బుం! బురక్ బురక్ బిస్కెట్! హేయ్య ద హేయ్య ద!',en:'Dimbaru bumbaru dum bum bum! Burak burak biscuit! Heyya da heyya da!'}
];

// What the mantrik orders during the ritual, in this order. normal = also used for good mantras.
// What the mantrik says on each screen, in the owner's own words.
window.TALK = {
  'intro-1':{te:'వచ్చావా రా డింభకా! ఈ రోజు నీ చూపు ఎవరి మీద పడింది, నాయనా?',en:'So you have come, my child! Who has your eye fallen on today?'},
  'intro-2':{te:'పాపం, ఇంక వాడి జీవితం బూడిదలో పోసిన పన్నీరైపోయిద్ది!',en:'Poor fellow. His life is now rose water poured into ash!'},
  'lang-1':{te:'సరేలే! నీ సుకుమారమైన, సుతిమెత్తనైన చేతులతో ఏ భాష ఎంచుకుంటావో ఎంచుకో.',en:'All right! Pick a language with those soft, delicate hands.'},
  'lang-2':{te:'నీకు తెలియని విషయం ఏంటంటే, నువ్వు ఏ భాష ఎంచుకున్నా నేను మాట్లాడేది తెలుగే రా!',en:'What you do not know is this: whichever one you pick, I only speak Telugu!'},
  'rules-1':{te:'ఇప్పుడు కుదురుగా కాసేపు కూర్చో, నీకు కనిపించేదంతా చదువుకో.',en:'Now sit still for a while and read everything you see.'},
  'rules-2':{te:'ఇది కూడా చదవటం రాదంటే, ఆ గూగుల్ తల్లినో ఇంకేదన్నానో అడిగి తగలడు!',en:'If you cannot even read this, go and bother Mother Google!'},
  'rules-3':{te:'ఇది కేవలం హాస్యం కోసం జరిగేటువంటి యజ్ఞం.',en:'This is a yagnam held only for laughs.'},
  'rules-4':{te:'దీనికి నువ్వు, కింద ఉండే బటన్ నొక్కేసి నీ ఒట్టు నాకు తెలియజేశావంటే, తర్వాత ప్రొసీడింగ్స్‌లోకి ఎంటరవుదాం!',en:'Press the button below, give me your promise, and we will enter the proceedings!'},
  'who-1':{te:'ఇప్పుడు నువ్వు నన్ను ఎంచుకుంటావా, మాంత్రికుణ్ణి? లేదా కింద ఉండే పిచ్చిముండని ఎంచుకుంటావా? నీ ఇష్టం!',en:'Now, will you choose me, the mantrik? Or that mad witch below? Up to you!'},
  'who-2':{te:'నీకు తెలియని విషయం ఏంటంటే, ఆ పిచ్చిముండ దగ్గర కూడా మాట్లాడేది నేనే!',en:'What you do not know is this: I do the talking for that mad witch too!'},
  'photo-1':{te:'సరే! ఇప్పుడు ఆ పిచ్చి పకోడా ఎవరో ఎంచుకో. వాడి జీవితం బుగ్గిపాలే పోతుంది!',en:'Right! Now choose who that mad pakoda is. His life is going up in ashes!'},
  'photo-2':{te:'అతని నాణ్యమైనటువంటి ముఖాన్ని ఇక్కడ పొందుపరచు.',en:'Kindly place his high-quality face right here.'},
  'adjust-1':{te:'బొమ్మకి సరిగ్గా పెట్టాక, కింద ఉండే బటన్ నొక్కు. అక్కడ కనిపిస్తుంది కదా, బొమ్మ రెడీ!',en:'Once it sits right on the doll, press the button below. See it there? Doll is ready!'},
  'mood-1':{te:'ఇప్పుడు నీకు మంచి మంత్రాలు కావాలా? మామూలు మంత్రాలు కావాలా? బూతు మంత్రాలు కావాలా? నువ్వే ఎంచుకోరా!',en:'Do you want good mantras? Normal mantras? Boothu mantras? You choose!'},
  'mood-2':{te:'ముందే డిస్‌క్లెయిమర్ ఇస్తున్నా డింభకా! బూతులు ఎంచుకున్నావంటే నీ చెవులకు చిల్లులు పడతాయి, గుర్తుపెట్టుకో!',en:'I am giving the disclaimer now! Pick the boothu ones and your ears will get holes. Remember that!'},
  'call':{te:'లాస్ట్‌లో నేను అన్నాక నువ్వు కూడా స్వాహా అను నాయనా, ఓకేనా?',en:'At the end, after I say it, you say swaha too, my child. Okay?'},
  'done-1':{te:'సరే నాయనా, చేతబడి అయిపోయింది! రెండు గబ్బిలాల్ని, ఒక గుడ్లగూబని వాళ్ళింటికైతే పంపించాను.',en:'Well, my child, the chetabadi is done! I have sent two bats and an owl to their house.'},
  'done-2':{te:'ఇక మీదట వాడు బాగుపడిపోతాడు, నువ్వు నాశనమైపోతావ్! సారీ సారీ డింభకా, స్పెల్లింగ్ మిస్టేక్! నువ్వు చేసిన పూజలన్నీ వాడి మీదే ఫలిస్తాయి.',en:'From now on he will prosper and you will be ruined! Sorry, sorry, spelling mistake! All your poojas will land on him.'},
  'leave-1':{te:'ఇంకో విషయం, జాగ్రత్తగా గుర్తుపెట్టుకో. స్వాహా అని చెప్పిన తర్వాత వెనక్కి చూడకుండా, నువ్వు లాప్‌టాప్‌లో, ఫోన్‌లో, దేంట్లో చూస్తుంటే అది అక్కడే పెట్టెయ్!',en:'One more thing, remember it well. After saying swaha, do not look back. Leave your laptop, your phone, whatever you are watching this on, right there!'},
  'leave-2':{te:'ఒక గంట తర్వాత వచ్చి చూడు. అప్పటివరకు ఆ వస్తువులు అక్కడే ఉంటే, అవి నీవి!',en:'Come back after an hour. If your things are still there, they are yours!'},
  'run':{te:'మంత్రాలన్నీ అయిపోయాక లేచేసి, వెనక్కి తిరిగేసి, అట్నుంచి అటే పరిగెత్తాలి! నువ్వు లుంగీ కట్టుకుంటే లుంగీ ఎత్తుకొని, ప్యాంట్ కట్టుకుంటే పైకి లాక్కొని పరిగెత్తాలి!',en:'When the mantras are over, get up, turn round and run! In a lungi, hold it up and run. In pants, pull them up and run!'},
  'guru-1':{te:'మా గురువు ఎందుకు లేడో చెప్తాను, ఆగు! ఒకరోజు ఇలాగే నాకు మంత్రాలు నేర్పిస్తా ఉంటే',en:'Wait, I will tell you why my guru is no more! One day, he was teaching me mantras like this'},
  'guru-2':{te:'ఆయన చెప్పిన మంత్రాల్లో కొన్ని తప్పుగా చదివినా, ఆ మంత్రం వికటించి, ఆయన మీదే పడింది. ఆయన పుటుక్కున టపుక్కని పోయాడు!',en:'and I read a few of them wrong. The mantra backfired on him, and pop, he was gone!'},
  'gift-1':{te:'వెళ్ళే ముందు నాయనా, మాంత్రికుల ఆర్గనైజేషన్‌కి నువ్వు ఏమైనా ఇవ్వాలనుకుంటే, కింద కనిపిస్తున్న లింక్ క్లిక్ చెయ్!',en:'Before you go, if you would like to give something to the Mantrik Organisation, click the link below!'},
  'gift-2':{te:'ఇది పూర్తిగా మీ ఇష్టప్రకారం మాత్రమే జరుగుతుంది. ఇందులో ఎటువంటి ఫోర్సింగ్ లేదు!',en:'This is entirely your choice. Nobody is forcing you!'},
  'bye':{te:'హోప్ యూ గాట్ ఎంటర్టైన్డ్ అనుకుంటున్నాను. మళ్ళీ ఇంకో మంచి చేతబడితో కలుద్దాం!',en:'I hope you got entertained. See you again with another chetabadi!'}
};

window.FLOW = {
  first:['intro-1','intro-2','lang-1','lang-2'],lang:['lang-1','lang-2'],rules:['rules-1','rules-2','rules-3','rules-4'],who:['who-1','who-2'],
  photo:['photo-1','photo-2'],adjust:['adjust-1'],mood:['mood-1','mood-2'],
  done:['done-1','done-2','leave-1','leave-2','guru-1','guru-2'],doneSpicy:['done-1','done-2','run','guru-1','guru-2'],gift:['gift-1','gift-2'],end:['bye']
};

window.STEPS = [
  {id:'lemon',icon:'🍋',
   normal:{te:'నిమ్మకాయలు తీసుకొని మంటల్లో వెయ్యరా డింభకా!',en:'Take the lemons and throw them in the fire, my child!'},
   spicy:{te:'నిమ్మకాయలు తీసుకొని మంటల్లో దెంగు!',en:'Take the lemons and chuck them in the bloody fire!'}},
  {id:'chilli',icon:'🌶️',
   normal:{te:'ఇప్పుడు మిరపకాయలు మంటల్లో వెయ్యి!',en:'Now throw the chillies in the fire!'},
   spicy:{te:'మిరపకాయలు మంటల్లో వేసావా?',en:'Have you chucked the chillies in the fire yet?'}},
  {id:'clove',icon:'🟤',
   normal:{te:'రాత్రి మీ అవ్వ తిన్న బిర్యానీలో లవంగాలు ఉంటాయి కదా, అవన్నీ తీసుకెళ్ళి ఆ మంటల్లో వెయ్యరా!',en:'You know the cloves from the biryani your granny ate last night? Throw them all in the fire!'},
   spicy:{te:'ఒరేయ్ సన్నాసి, లవంగాలు కూడా మంటల్లో దెంగు!',en:'Oi, you clown, chuck the bloody cloves in too!'}},
  {id:'feather',icon:'🪶',
   normal:{te:'చివరిగా అక్కడ ఎగిరే కాకుల ఈక ఒకటి తీసుకొని ఆ మంటల్లో వెయ్యి!',en:'Last one: take a feather from those flying crows and throw it in the fire!'},
   spicy:{te:'కాకి ఈక ఒకటి పీకి మంటల్లో దెంగు!',en:'Pluck that crow feather and chuck it in the damn fire!'}}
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
