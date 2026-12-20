// All mantras live here. {n} becomes the person's name.
// Each entry: [id, Telugu, English]
window.CATEGORIES = [
  { id:'biryani', icon:'🍗', te:'బిర్యానీ', en:'Biryani',
    good:[['biryani-g1','{n} ప్లేటులో ఎప్పుడూ లెగ్ పీసే పడాలి','May {n} always get the leg piece'],
          ['biryani-g2','{n} బిర్యానీకి ఎక్స్‌ట్రా రైతా ఫ్రీగా రావాలి','May {n} get extra raita, free, forever']],
    normal:[['biryani-n1','{n} తినే బిర్యానీలో లవంగాలు, యాలకులు, చెత్త చెదారమంతా రావాలి','May every bite of biryani {n} takes be cloves, cardamom and assorted rubbish'],
            ['biryani-n2','{n} చికెన్ ముక్క కోసం వెతికితే ఆలుగడ్డ దొరకాలి','May {n} dig for the chicken piece and find a potato']],
    spicy:[['biryani-s1','ఈ తిండిబోతు వెధవ {n} ఆవకాయ తిన్న చేత్తోనే కళ్ళు నలుపుకోవాలి','May {n}, that greedy idiot, rub both eyes with pickle fingers'],
           ['biryani-s2','ఈ సన్నాసి {n} నోట్లో పెట్టుకునే పానీపూరీ చొక్కా మీద పేలాలి','May the pani puri explode all over {n}, that useless clown']] },
  { id:'gas', icon:'💨', te:'పిత్తులు', en:'Farts',
    good:[['gas-g1','{n} కడుపు ఎప్పుడూ గ్యాస్ లేకుండా చల్లగా ఉండాలి','May the stomach of {n} stay calm and gas-free'],
          ['gas-g2','{n} పిత్తినా నింద పక్కోడి మీదకే పోవాలి','May {n} fart and someone else always get the blame']],
    normal:[['gas-n1','{n} తిన్న వెంటనే పిత్తులు రావాలి','May the farts arrive the second {n} finishes eating'],
            ['gas-n2','లిఫ్ట్ నిండా జనం ఉన్నప్పుడే {n} కి గ్యాస్ రావాలి','May {n} only get gas in a packed lift']],
    spicy:[['gas-s1','ఈ దరిద్రపు వెధవ {n} ముడ్డి మీటింగ్ మధ్యలో ట్రంపెట్‌లా మోగాలి','May the arse of {n}, that wretched idiot, play trumpet mid-meeting'],
           ['gas-s2','ఈ పిత్తుల సన్నాసి {n} తుమ్మితే పిత్తు, దగ్గితే పిత్తు రావాలి','May {n}, that gasbag, fart with every sneeze and every cough']] },
  { id:'phone', icon:'📱', te:'ఫోన్', en:'Phone',
    good:[['phone-g1','{n} ఎక్కడికెళ్ళినా ఫ్రీ వైఫై దొరకాలి','May {n} find free wifi everywhere'],
          ['phone-g2','{n} పెట్టిన ప్రతి రీల్ వైరల్ అవ్వాలి','May every reel {n} posts go viral']],
    normal:[['phone-n1','{n} ఫోన్ ఛార్జింగ్ ఎప్పుడూ 1% దగ్గరే ఉండాలి','May the phone {n} carries live at 1% battery'],
            ['phone-n2','{n} రీల్ చూస్తుంటే క్లైమాక్స్‌లోనే బఫరింగ్ రావాలి','May every reel buffer right at the climax for {n}']],
    spicy:[['phone-s1','ఈ ఫోన్ పిచ్చి వెధవ {n} పడుకుని రీల్స్ చూస్తుంటే ఫోన్ ముక్కు మీద పడాలి','May the phone drop right on the nose of {n}, that screen-addicted idiot'],
           ['phone-s2','ఈ సన్నాసి {n} పాత క్రష్ ఫోటోకి అర్ధరాత్రి పొరపాటున లైక్ కొట్టాలి','May {n}, that clown, like an old crush\'s photo at midnight by accident']] },
  { id:'wedding', icon:'💍', te:'పెళ్లి', en:'Wedding',
    good:[['wedding-g1','{n} కి బిర్యానీ బాగా వండే జోడీ దొరకాలి','May {n} marry someone who cooks superb biryani'],
          ['wedding-g2','{n} పెళ్లి ఫోటోల్లో ఒక్కదాంట్లో కూడా కళ్ళు మూసుకోకూడదు','May {n} not blink in a single wedding photo']],
    normal:[['wedding-n1','పెళ్లి రోజు {n} చెప్పులు పక్కింటోళ్ళతో లేచిపోవాలి','May the wedding shoes of {n} elope with the neighbours'],
            ['wedding-n2','పెళ్లి భోజనాల్లో {n} వంతు వచ్చేసరికి బిర్యానీ అయిపోవాలి','May the wedding biryani run out exactly when {n} sits down']],
    spicy:[['wedding-s1','ఈ పెళ్లి పిచ్చి వెధవ {n} బట్టలు మండపంలోనే టర్రుమని చిరగాలి','May the wedding clothes of {n}, that marriage-mad idiot, rip on stage'],
           ['wedding-s2','ఈ సన్నాసి {n} పెళ్లి వీడియో అంతా ముక్కులో వేలు పెట్టుకునే కనిపించాలి','May {n}, that clown, be picking their nose in the entire wedding video']] },
  { id:'office', icon:'💼', te:'ఆఫీసు', en:'Office',
    good:[['office-g1','{n} జీతం పెరగాలి, పని తగ్గాలి','May the salary of {n} go up and the work go down'],
          ['office-g2','{n} వెళ్ళాల్సిన ప్రతి మీటింగ్ క్యాన్సిల్ అవ్వాలి','May every meeting {n} has to attend be cancelled']],
    normal:[['office-n1','{n} సెలవు పెట్టిన రోజే బాస్ ఫోన్ చెయ్యాలి','May the boss call only when {n} is on leave'],
            ['office-n2','{n} మ్యూట్ చెయ్యడం మర్చిపోయి మీటింగ్‌లో పాట పాడాలి','May {n} forget to mute and sing through the meeting']],
    spicy:[['office-s1','ఈ పనిదొంగ వెధవ {n} బాస్‌ని తిట్టిన మెసేజ్ బాస్‌కే వెళ్ళాలి','May {n}, that lazy idiot, send the boss-bashing message to the boss'],
           ['office-s2','ఈ బద్ధకపు గాడిద {n} కూర్చున్న కుర్చీ పిత్తినట్టు సౌండ్ చెయ్యాలి','May the chair under {n}, that lazy donkey, make fart noises all day']] },
  { id:'sleep', icon:'🦟', te:'నిద్ర', en:'Sleep',
    good:[['sleep-g1','{n} పడుకోగానే హాయిగా నిద్ర పట్టాలి','May {n} fall asleep the moment they lie down'],
          ['sleep-g2','{n} దిండు రెండు వైపులా చల్లగా ఉండాలి','May both sides of the pillow be cool for {n}']],
    normal:[['sleep-n1','{n} నిద్రపోగానే చెవి దగ్గర ఒకే ఒక్క దోమ పాట పాడాలి','May one single mosquito sing to {n} all night'],
            ['sleep-n2','{n} దుప్పటి కప్పుకుంటే కాళ్ళు బయటికి రావాలి','May the blanket always be too short for {n}']],
    spicy:[['sleep-s1','ఈ గురక వెధవ {n} గురకకి వీధి కుక్కలు కోరస్ పాడాలి','May street dogs sing chorus to the snoring of {n}, that human tractor'],
           ['sleep-s2','ఈ సోంబేరి సన్నాసి {n} కి అర్ధరాత్రి అర్జెంట్ అవ్వాలి, బాత్రూమ్‌లో నీళ్ళు రాకూడదు','May {n}, that lazy clown, need the toilet at 3 am and find no water']] }
];

window.CHANTS = [
  ['ఓం భూం బుష్ బుడ్డింగ్ బ్లాంక్ బుద్ధిష్కా!','Om boom bush budding blank buddhishka!'],
  ['హ్రీం క్రీం ఐస్‌క్రీం, డబుల్ చాక్లెట్ క్రీం!','Hreem kreem ice-cream, double chocolate cream!'],
  ['జింగిడి జింగిడి పకోడీ, ఛూ మంతర్ బజ్జీ!','Jingidi jingidi pakodi, choo mantar bajji!']
];

// Put recordings in the audio folder and list them here, for example:
//   'chant': 'audio/chant.m4a', 'swaha': 'audio/swaha.m4a', 'biryani-n1': 'audio/biryani-n1.m4a'
window.VOICES = {};
