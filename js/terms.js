/* ============================================================
   terms.js — the colour language of the Learn tab, for the plant topics.

   · Four inks, one per thing the plant is doing: WATER (blue) for everything the
     xylem and the leaves do with water; FOOD (amber) for photosynthesis and the
     sugar the phloem carries; REPRODUCTION (rose) for the flower, pollen, seed and
     fruit; GROWTH (olive; violet until 11 Nov 2026, when violet came to mean extension) for tropisms, hormones and adaptive features.
   · Green is the app's own colour and means nothing in the text.
   · The inks are the words' own: the plant on the left glows in its own colours, one per part (js/plant.js), and those
     are not the inks. Until 28 Nov 2026 the key said "The colour on the page is the colour the plant lights", which
     was not true (the roots glow beige, the leaves lime, the seed and the fruit gold); Daniel's yes to removing it,
     28 Nov 2026 ("Yes, fix all four").
   · A word with a definition but no colour of its own carries the quiet dotted rule.
   Same API as the other labs' terms.js, so app.js is the same code.

   What a mark promises — Daniel's rule, the same in every lab:
     a magnifying glass   a picture opens where you are
     a faint dotted rule  the definition opens where you are
     an arrow             you are taken to another station
     a dotted rule and ↓  you go down to the word's key-word card in this station: each key word has ONE card
                          in the lab, in the station that first teaches it (25 Oct 2026)
   The arrow is only for a journey with something at the other end; one arrow per
   destination per station; never a word inside a negative.
   ============================================================ */
(function (global) {
  'use strict';

  var CATS = {
    water: { n: '', label: 'Water and transport', chip: false },
    food:  { n: '', label: 'Photosynthesis and food', chip: false },
    repro: { n: '', label: 'Reproduction', chip: false },
    grow:  { n: '', label: 'Growth and adaptation', chip: false },
    plain: { n: '', label: 'Words used across the labs', chip: false }
  };

  var CHIP_WORDS = {};

  var PLAIN_WORDS = {
    water: ['xylem', 'xylem vessel', 'xylem vessels', 'phloem', 'vascular bundle', 'vascular bundles', 'root hair cell', 'root hair cells', 'root hair', 'root hairs',
            'root cortex', 'cortex', 'transpiration', 'transpiration pull', 'transpiration stream', 'wilting', 'wilt', 'wilts', 'wilted', 'turgid', 'flaccid', 'humidity', 'potometer',
            'lignin', 'osmosis', 'active transport', 'mineral ion', 'mineral ions', 'nitrate ion', 'nitrate ions', 'nitrate', 'magnesium ion', 'magnesium ions', 'magnesium',
            'water vapour', 'stoma', 'stomata', 'guard cell', 'guard cells', 'air space', 'air spaces', 'cuticle', 'epidermis', 'upper epidermis', 'lower epidermis',
            'cohesion', 'adhesion', 'polar', 'hydrogen bond', 'hydrogen bonds', 'cambium', 'annual ring', 'annual rings', 'bark', 'cork', 'heartwood'],
    food:  ['photosynthesis', 'photosynthesise', 'photosynthesises', 'chlorophyll', 'chloroplast', 'chloroplasts', 'glucose', 'starch', 'cellulose', 'sucrose', 'nectar',
            'carbohydrate', 'carbohydrates', 'limiting factor', 'limiting factors', 'palisade mesophyll', 'spongy mesophyll', 'mesophyll', 'mesophyll cell', 'mesophyll cells', 'palisade cell', 'palisade cells', 'palisade layer',
            'translocation', 'source', 'sources', 'sink', 'sinks', 'amino acid', 'amino acids', 'iodine solution', 'variegated leaf', 'variegated', 'de-starching', 'de-starched', 'hydrogencarbonate indicator',
            'respiration', 'respire', 'respires', 'enzyme', 'enzymes'],
    repro: ['flower', 'flowers', 'sepal', 'sepals', 'petal', 'petals', 'stamen', 'stamens', 'filament', 'filaments', 'anther', 'anthers', 'carpel', 'carpels', 'stigma', 'stigmas', 'style', 'ovary', 'ovaries',
            'ovule', 'ovules', 'pollen', 'pollen grain', 'pollen grains', 'pollination', 'pollinated', 'self-pollination', 'cross-pollination', 'fertilisation', 'fertilised', 'pollen tube',
            'seed', 'seeds', 'seedling', 'seedlings', 'fruit', 'fruits', 'germination', 'germinate', 'germinates', 'germinating', 'radicle', 'plumule', 'testa', 'seed coat', 'cotyledon', 'cotyledons', 'embryo',
            'gamete', 'gametes', 'male gamete', 'female gamete', 'insect-pollinated', 'wind-pollinated'],
    grow:  ['tropism', 'tropisms', 'gravitropism', 'phototropism', 'auxin', 'auxins', 'shoot tip', 'shoot tips', 'cell elongation', 'elongation', 'stimulus', 'stimuli', 'adaptive feature', 'adaptive features',
            'apical meristem', 'apical meristems', 'meristem', 'meristems', 'coleoptile', 'coleoptiles',
            'xerophyte', 'xerophytes', 'hydrophyte', 'hydrophytes', 'adaptation', 'adaptations', 'sensitivity',
            'succulent', 'succulents', 'marram grass', 'marram'],
    plain: ['diffusion', 'diffuse', 'diffuses', 'concentration gradient', 'partially permeable', 'cell membrane', 'cell wall', 'cell walls', 'vacuole', 'vacuoles', 'nucleus', 'nuclei', 'mitochondrion', 'mitochondria', 'surface area',
            'dry mass', 'organ', 'organs', 'tissue', 'tissues', 'dicotyledon', 'dicotyledons', 'monocotyledon', 'monocotyledons', 'species', 'population', 'populations', 'variation', 'variations', 'natural selection',
            'standard deviation', 'standard error', '95 % confidence interval', 'confidence interval']
  };

  /* --------- what happens when you click a term ---------
     peek : a small picture appears where you clicked — for a thing you need to SEE
     jump : go to the station where the word is properly explained
     Every picture here is a close-up of the thing named, from the lab's own pictures. */
  var PEEK = {};
  [
    ['root hairs', 'root-hairs-900.jpg', '<b>Root hairs</b>: the white fuzz along the root of this radish seedling. Each hair is one cell drawn out into a thread, and together they give the root a huge surface area for taking in water and mineral ions.', 'From the 8.2 lesson slides'],
    ['root hair', 'root-hairs-900.jpg', 'A <b>root hair</b>: one cell of the root surface drawn out into a thread — thousands of them make the white fuzz on this seedling.', 'From the 8.2 lesson slides'],
    ['root hair cells', 'root-hairs-900.jpg', '<b>Root hair cells</b>: the cells that make the white fuzz on this radish root, each one drawn out into a thread that reaches between the soil particles.', 'From the 8.2 lesson slides'],
    ['stomata', 'stomata-safranin-900.jpg', '<b>Stomata</b>: the pores in a leaf’s epidermis. At ×450 one shows its pore between two guard cells; at ×100 you can see how many there are.', 'Safranin-stained epidermis, from the 6.2 lesson slides'],
    ['stoma', 'stomata-safranin-900.jpg', 'A <b>stoma</b> at ×450: the pore between its two curved guard cells, which are the only cells of the epidermis with chloroplasts.', 'Safranin-stained epidermis, from the 6.2 lesson slides'],
    ['guard cells', 'guard-cells-900.jpg', '<b>Guard cells</b>, drawn: turgid and curved apart with the stoma open, then flaccid and closed. The inner wall is thicker, which is why taking in water bends them outwards.', 'From the 6.2 lesson slides'],
    ['xylem vessel', 'xylem-vessel-900.jpg', 'A <b>xylem vessel</b>: dead cells joined end to end with no cross walls, thick walls stiffened with lignin, and one-way flow of water and mineral ions upwards.', 'From the Topic 6–8 revision slides'],
    ['xylem vessels', 'xylem-vessel-900.jpg', '<b>Xylem vessels</b>: continuous tubes of dead, lignified cells with no cross walls, carrying water and mineral ions up.', 'From the Topic 6–8 revision slides'],
    ['pollen grains', 'pollen-spiky-900.jpg', 'A <b>pollen grain</b> under the electron microscope. The spikes are for hooking into an insect’s hairs; the grains of a wind-pollinated flower are smooth and far smaller.', 'From the 16.3 lesson slides'],
    ['pollen grain', 'pollen-spiky-900.jpg', 'A <b>pollen grain</b>, magnified thousands of times: spiky, so it hooks into a visiting insect. It carries the male gamete.', 'From the 16.3 lesson slides'],
    ['pollen', 'pollen-mixed-900.jpg', '<b>Pollen</b>, as close as an electron microscope gets: the dust on an anther is thousands of grains like these, and every species has its own shape. Each grain carries a male gamete.', 'From the 16.3 lesson slides'],
    ['anthers', 'lily-anthers-900.jpg', '<b>Anthers</b>: the dark, pollen-covered tips of these lily stamens, each on its long filament.', 'From the 16.3 lesson slides'],
    ['ovules', 'ovary-ovules-900.jpg', '<b>Ovules</b>: the pale beads inside this ovary, cut open. Each holds a female gamete, and each becomes a seed after fertilisation.', 'From the 16.3 lesson slides'],
    ['ovule', 'ovary-ovules-900.jpg', 'An <b>ovule</b>, one of the pale beads inside this cut-open ovary: it holds the female gamete and becomes a seed after fertilisation.', 'From the 16.3 lesson slides'],
    ['cambium', 'fig:trunk', 'The <b>cambium</b>: one layer of cells between the phloem and the xylem that keeps dividing. In a tree it makes new xylem — wood — on its inside every year and new phloem on its outside. Not in 0610, but it is how a trunk thickens.'],
    ['annual ring', 'fig:trunk', 'An <b>annual ring</b>: one year’s xylem, made by the cambium — wide, pale spring wood, then narrow, darker summer wood. Count the rings and you have the tree’s age.'],
    ['annual rings', 'fig:trunk', '<b>Annual rings</b>: each one a year’s xylem, made by the cambium — wide, pale spring wood, then narrow, darker summer wood. Count them and you have the tree’s age.'],
    ['bark', 'fig:trunk', '<b>Bark</b>: everything outside the cambium — the living phloem and, on the outside, cork: dead, waterproof cells made by a cork cambium just under the surface. Strip the bark right round and the phloem goes with it, and the roots starve.'],
    ['cork', 'fig:trunk', '<b>Cork</b>: the dead, waterproof outer layer of the bark, made by a cork cambium just under the surface. It keeps water in and fungi out.'],
    ['heartwood', 'fig:trunk', '<b>Heartwood</b>: the oldest xylem, at the centre of a trunk, no longer carrying water — only the outer rings, the sapwood, do.'],
    ['polar', 'fig:water#polar', 'A water molecule is <b>polar</b>: oxygen attracts the shared electrons more strongly than hydrogen does, so they sit nearer the oxygen — its back is slightly negative (δ−) and the two hydrogens are slightly positive (δ+). Opposite charges attract, so water molecules hold on to one another, and to the cellulose of the xylem wall.'],
    ['hydrogen bond', 'fig:water#cohesion', 'A <b>hydrogen bond</b>: the attraction between the δ+ hydrogen of one water molecule and the δ− oxygen of another — or of an –OH group on the cellulose of the xylem wall. Weak one by one, strong by the million: cohesion between water molecules, adhesion to the wall.'],
    ['hydrogen bonds', 'fig:water#cohesion', '<b>Hydrogen bonds</b>: the attraction between the δ+ hydrogen of one water molecule and the δ− oxygen of another — or of an –OH group on the cellulose of the xylem wall. Weak one by one, strong by the million: cohesion between water molecules, adhesion to the wall.'],
    ['cohesion', 'fig:water#cohesion', '<b>Cohesion</b>: water holding on to water. The δ+ hydrogen of one molecule is attracted to the δ− oxygen of the next — a hydrogen bond — so the molecules chain into one continuous column, and a pull at the top moves the whole column. The syllabus’s words for it: forces of attraction between water molecules.'],
    ['adhesion', 'fig:water#adhesion', '<b>Adhesion</b>: water holding on to the wall. The same hydrogen bonds form between water molecules and the polar cellulose of the xylem wall — its –OH groups are δ− — so the column clings to the wall and does not slip back.'],
    /* seen from the side, with the seed coats still on: a seedling photographed from above is just a small plant */
    ['seedling', 'seedlings-pot-900.jpg', 'A <b>seedling</b>: a young plant, a few days after germination. In these sunflowers the seed coats are still stuck to the seed leaves, and each stem is still bent into a hook from pushing up through the compost. The white fuzz on the compost is a root, covered in root hairs.', 'From the 16.3 lesson slides'],
    ['seedlings', 'seedlings-pot-900.jpg', '<b>Seedlings</b>: young sunflowers, a few days after germination. The seed coats are still on the seed leaves, the stems are still hooked from pushing through the compost, and one root lies on the surface, white with root hairs.', 'From the 16.3 lesson slides'],
    ['radicle', 'seed-radicle-900.jpg', 'The <b>radicle</b>, the embryo root, is the thicker of the two and the first out of the seed; the thinner plumule beside it becomes the shoot.', 'From the 16.3 germination slides'],
    ['plumule', 'seed-radicle-900.jpg', 'The <b>plumule</b>, the embryo shoot: the thinner of the two, coming out after the radicle.', 'From the 16.3 germination slides'],
    ['wilted', 'wilted-plant-900.jpg', '<b>Wilted</b>: the cells have lost water and gone flaccid, so nothing is holding the leaves up.', 'From the 8.3 lesson slides'],
    ['wilting', 'wilted-plant-900.jpg', '<b>Wilting</b>: transpiration outran uptake, the cells lost water and went flaccid, and the leaves droop. Water it and they rise.', 'From the 8.3 lesson slides'],
    ['palisade cells', 'leaf-x120-900.jpg', 'The <b>palisade cells</b> in a real leaf section: the tall cells standing side by side just under the upper epidermis, packed with chloroplasts.', 'Photomicrograph ×120, from the Topic 6 questions lesson'],
    ['xerophyte', 'saguaro-desert-900.jpg', 'A <b>xerophyte</b>: a saguaro cactus. Leaves reduced to spines, a thick water-storing stem that does the photosynthesis, a waxy skin, and roots spread just under the surface.', 'From the 18.2 lesson slides'],
    ['xerophytes', 'marram-dunes-900.jpg', '<b>Xerophytes</b>: marram grass on a dune, where the sand holds almost no water. Its leaves roll into tubes with the stomata inside.', 'From the 18.2 lesson slides'],
    ['hydrophyte', 'water-lily-drawing-900.jpg', 'A <b>hydrophyte</b>: a water lily, with large flat leaves floating on the surface, long weak stems the water holds up, and roots in the mud.', 'From the 18.2 lesson slides'],
    ['potometer', 'potometer-poster', 'A <b>potometer</b>: a cut shoot in a water-filled tube. As it transpires it draws water in, and an air bubble in the capillary tube moves along; the distance it moves in a set time is the measure.', 'From the 8.3 lesson folder'],
    ['variegated', 'variegated-leaves-900.jpg', '<b>Variegated</b> leaves: green in some places and white or cream in others, because the pale cells hold no chlorophyll. Any of these can be used for the starch test — only the parts that were green make starch.', 'From the starch practical slides'],
    ['variegated leaf', 'variegated-leaves-900.jpg', 'A <b>variegated leaf</b> is green in some places and white in others: the pale cells have no chlorophyll, so they cannot photosynthesise. That is what makes one leaf its own controlled comparison.', 'From the starch practical slides'],
    ['variegated leaves', 'variegated-leaves-900.jpg', '<b>Variegated leaves</b>, six patterns. The white or cream parts have no chlorophyll; the green parts do.', 'From the starch practical slides'],
    ['succulent', 'succulents-900.jpg', 'A <b>succulent</b>: a plant with thick, fleshy stems or leaves that hold a store of water, which is how it lives through a dry season. Cacti are succulents, and so are these.', 'From the 18.2 lesson slides'],
    ['succulents', 'succulents-900.jpg', '<b>Succulents</b>: thick, fleshy stems and leaves holding a store of water — a xerophyte\u2019s answer to a dry season.', 'From the 18.2 lesson slides'],
    ['marram grass', 'marram-close-900.jpg', '<b>Marram grass</b> close to, growing on bare sand. Each leaf is rolled into a tube, which is why it can live where the wind is constant and the sand holds no water.', 'From the 18.2 lesson slides'],
    ['marram', 'marram-close-900.jpg', '<b>Marram</b>: the grass that holds a sand dune together. Rolled leaves, a thick cuticle and stomata sunk in pits — the standard xerophyte in the exam.', 'From the 18.2 lesson slides'],
    /* not the plantain: the station's own picture of a wind-pollinated flower, the finder just below, is a plantain already */
    ['wind-pollinated', 'dogstail-anthers-900.jpg', 'A <b>wind-pollinated</b> flower, magnified: crested dog\u2019s-tail, a grass. The white, feathery threads are its stigmas — a net of fine branches that traps pollen grains carried in the air. The pale anthers hang outside the flower on thin filaments, exposed to the wind. No petals, no scent, no nectar.', 'Crested dog\u2019s-tail · Blokenearexeter · public domain · Wikimedia Commons'],
    ['insect-pollinated', 'bee-pollen-900.jpg', '<b>Insect pollination</b>, close to: the pollen grains caught all over this bee\u2019s head and hairs. Spiky grains hook into the hairs, and the next flower it visits gets them.', 'From the 16.3 lesson slides'],
  ].forEach(function (e) { PEEK[e[0]] = [e[1], e[2], e[3]]; });

  /* the same word, different station: a picture that is right in one place can be wrong in another */
  var CONTEXT = {};

  /* the statistics of the potometer's table: bold every time, and a click shows what each is and how it is worked out */
  var STAT = { 'standard deviation': 'sd', 'standard error': 'se', '95 % confidence interval': 'ci', 'confidence interval': 'ci' };

  var JUMP = {};
  function jump(list, st) { list.forEach(function (w) { JUMP[w] = st; }); }
  /* a word leads to the station that holds its key-word card (25 Oct 2026: surface area, chloroplast, potometer and ovule
     moved with their cards) */
  jump(['germination', 'germinate', 'germinates', 'germinating', 'seedling', 'seedlings', 'radicle', 'plumule', 'testa', 'seed coat', 'cotyledon', 'cotyledons', 'dry mass'], 'seed');
  jump(['root hair cell', 'root hair cells', 'root hair', 'root hairs', 'root cortex', 'cortex', 'mineral ion', 'mineral ions', 'nitrate ion', 'nitrate ions', 'nitrate', 'magnesium ion', 'magnesium ions', 'magnesium', 'osmosis', 'active transport', 'surface area'], 'root');
  jump(['xylem', 'xylem vessel', 'xylem vessels', 'phloem', 'vascular bundle', 'vascular bundles', 'lignin'], 'stem');
  jump(['stoma', 'stomata', 'guard cell', 'guard cells', 'air space', 'air spaces', 'cuticle', 'epidermis', 'upper epidermis', 'lower epidermis', 'palisade mesophyll', 'spongy mesophyll', 'mesophyll', 'mesophyll cell', 'mesophyll cells', 'palisade cell', 'palisade cells', 'palisade layer', 'chloroplast', 'chloroplasts'], 'leaf');
  jump(['photosynthesis', 'photosynthesise', 'photosynthesises', 'chlorophyll', 'glucose', 'starch', 'cellulose', 'nectar', 'carbohydrate', 'carbohydrates', 'limiting factor', 'limiting factors', 'iodine solution', 'variegated leaf', 'variegated', 'de-starching', 'de-starched', 'hydrogencarbonate indicator'], 'photosynthesis');
  jump(['transpiration', 'transpiration pull', 'transpiration stream', 'wilting', 'wilt', 'wilts', 'wilted', 'turgid', 'flaccid', 'humidity', 'water vapour'], 'transpiration');
  jump(['potometer'], 'potometer');
  jump(['translocation', 'source', 'sources', 'sink', 'sinks', 'sucrose', 'amino acid', 'amino acids'], 'translocation');
  jump(['tropism', 'tropisms', 'gravitropism', 'phototropism', 'auxin', 'auxins', 'shoot tip', 'shoot tips', 'cell elongation', 'elongation', 'stimulus', 'stimuli', 'sensitivity'], 'tropisms');
  jump(['flower', 'flowers', 'sepal', 'sepals', 'petal', 'petals', 'stamen', 'stamens', 'filament', 'filaments', 'anther', 'anthers', 'carpel', 'carpels', 'stigma', 'stigmas', 'style', 'ovary', 'ovaries', 'pollen', 'pollen grain', 'pollen grains',
        'pollination', 'pollinated', 'self-pollination', 'cross-pollination', 'insect-pollinated', 'wind-pollinated', 'gamete', 'gametes', 'male gamete', 'female gamete', 'ovule', 'ovules'], 'flower');
  /* "seed" still leads here from other stations, where a seed forms (a sink while it fills); in A seed wakes, which holds its
     key-word card, the word goes down to the card */
  jump(['fertilisation', 'fertilised', 'pollen tube', 'seed', 'seeds', 'fruit', 'fruits', 'embryo'], 'fruit');
  jump(['adaptive feature', 'adaptive features', 'xerophyte', 'xerophytes', 'hydrophyte', 'hydrophytes', 'adaptation', 'adaptations'], 'adapted');

  /* --------- build one matcher, longest phrase first --------- */
  var ENTRIES = [];
  Object.keys(CHIP_WORDS).forEach(function (cat) { CHIP_WORDS[cat].forEach(function (w) { ENTRIES.push([w, cat, true]); }); });
  Object.keys(PLAIN_WORDS).forEach(function (cat) { PLAIN_WORDS[cat].forEach(function (w) { ENTRIES.push([w, cat, false]); }); });
  ENTRIES.sort(function (a, b) { return b[0].length - a[0].length; });

  var DEFINED = {};
  (global.GLOSSARY || []).forEach(function (e) { DEFINED[e.term.toLowerCase()] = e.term; });
  /* a plural or an inflection opens the singular's definition */
  function defined(low) {
    if (DEFINED[low]) return DEFINED[low];
    var F = global.GLOSSARY_FORMS || {}; if (F[low]) return F[low];   /* the plural, the singular, the verb, an alias: worked out at build time */
    var tries = [low.replace(/ies$/, 'y'), low.replace(/ata$/, 'a'), low.replace(/s$/, ''), low.replace(/es$/, ''), low.replace(/ed$/, ''), low.replace(/ing$/, 'e'), low.replace(/ing$/, '')];
    for (var i = 0; i < tries.length; i++) if (tries[i] !== low && DEFINED[tries[i]]) return DEFINED[tries[i]];
    return null;
  }

  var KNOWN = {};
  var KNOWN_KEY = 'labs.knownWords.v1';
  try { (JSON.parse(localStorage.getItem(KNOWN_KEY) || '[]') || []).forEach(function (w) { KNOWN[w] = 1; }); } catch (e) {}
  function saveKnown() { try { localStorage.setItem(KNOWN_KEY, JSON.stringify(Object.keys(KNOWN))); } catch (e) {} }
  function setKnown(term, yes) { var low = String(term).toLowerCase(); if (yes) KNOWN[low] = 1; else delete KNOWN[low]; saveKnown(); }
  function isKnown(term) { return !!KNOWN[String(term).toLowerCase()]; }
  function forgetAll() { KNOWN = {}; saveKnown(); }
  function knownCount() { return Object.keys(KNOWN).length; }

  var INFO = {};
  ENTRIES.forEach(function (e) { if (!INFO[e[0].toLowerCase()]) INFO[e[0].toLowerCase()] = e; });

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  var RE = new RegExp('(?<![A-Za-z0-9-])(' + ENTRIES.map(function (e) { return escRe(e[0]); }).join('|') + ')(?![A-Za-z0-9-])', 'gi');

  /* the words with something at the other end worth the journey: a table, a widget, a
     picture, the part itself. Everything else with a definition opens it in place. */
  var GOES_THERE = {};
  ['germination', 'radicle', 'plumule', 'root hair cell', 'root hair cells', 'root hairs', 'osmosis', 'active transport', 'nitrate ions', 'magnesium ions',
   'xylem', 'phloem', 'vascular bundle', 'vascular bundles', 'xylem vessel', 'xylem vessels',
   'stomata', 'stoma', 'guard cells', 'palisade mesophyll', 'spongy mesophyll', 'cuticle',
   'photosynthesis', 'limiting factor', 'limiting factors', 'iodine solution', 'hydrogencarbonate indicator', 'starch',
   'transpiration', 'transpiration pull', 'potometer', 'wilting',
   'translocation', 'source', 'sink', 'sources', 'sinks', 'sucrose',
   'tropism', 'tropisms', 'gravitropism', 'phototropism', 'auxin',
   'flower', 'pollination', 'self-pollination', 'cross-pollination', 'insect-pollinated', 'wind-pollinated', 'stamen', 'carpel',
   'fertilisation', 'pollen tube', 'seed', 'fruit',
   'adaptive feature', 'adaptive features', 'xerophyte', 'hydrophyte'].forEach(function (w) { GOES_THERE[w] = true; });

  var here = null, seen = null, quiet = false, wentTo = null, teaching = false;
  /* this station's key-word cards (the flip cards at the bottom of its Learn tab), by the word in lower case. Each key word
     has ONE card in the lab, in the station that first teaches it (Daniel, 25 Oct 2026: "please do not repeat keywords"),
     and in that station the word's first mention leads down to its card ("should then link to the flashcard at the
     bottom of it"), never away to another station. KW_DONE: the
     cards a mention has led down to; KW_OFF: the words marked outside What you need to know without using up their
     way down; UNDER: the words met inside an underlined syllabus phrase */
  var KW = {}, KW_DONE = {}, KW_OFF = {}, UNDER = {};
  /* The pictures this station is about to put on the page. A magnifier that opens one of
     them shows the reader what is already in front of them — worst where the caption of a
     picture uses the very word, so the word beside the dark dust opens the dark dust. Where
     that would happen the word takes its definition instead, which is the next thing it has
     to give. */
  var SHOWN = {};
  function setShown(m) { SHOWN = m || {}; }
  function setStation(id) {
    here = id; seen = Object.create(null); quiet = false; wentTo = Object.create(null); KW = {}; KW_DONE = {}; KW_OFF = {}; UNDER = {};
    (global.STATIONS || []).forEach(function (s) { if (s.id === id) (s.keywords || []).forEach(function (w) { KW[String(w.term).toLowerCase()] = w.term; }); });
  }
  /* a widget built afresh (its reset) marks its words as it did the first time: forget what it introduced */
  function unsee(words, jumps) { if (seen) (words || []).forEach(function (w) { delete seen[String(w).toLowerCase()]; }); if (wentTo) (jumps || []).forEach(function (j) { delete wentTo[j]; }); }
  function setQuiet(v) { quiet = !!v; }
  function teach(v) { teaching = !!v; }

  var U0 = '', U1 = '';
  function underlineMarks(escaped) { return escaped.replace(/_([^_\n]{1,240})_/g, U0 + '$1' + U1); }
  function underlineTags(html) {
    return html.replace(new RegExp(U0 + '([\\s\\S]*?)' + U1, 'g'), function (m, inner) {
      return '<u class="syl-u">' + inner.replace(/<i class="tc__n">[^<]*<\/i>/g, '').replace(/<\/?[bi][^>]*>/g, '') + '</u>';
    });
  }

  /* a word inside a negative is a word about something that is NOT there */
  var NEGATED = /(?:^|[\s(—-])(?:no|not|non|never|without|neither|nor|lack|lacks|lacking|nothing)\s+(?:[a-z]+\s+){0,2}$/i;


  /* ---- a word can be a glossary word and still be the wrong word ----
     The glossary matches on spelling, so "the direction of the light SOURCE" was opening the
     definition of a phloem source — "a part of a plant that releases sucrose" — which is not
     what the sentence means at all. Same for a CAPILLARY tube, which is glassware and not the
     smallest blood vessel, and for CONTROL used as a verb rather than as the control in an
     experiment. Found by Daniel on the first of those, and by auditing every first occurrence
     of every glossary word in all three labs for the rest.

     Each rule says: this spelling, in this context, is not the glossary's sense — leave it
     alone. Add to it rather than removing a word from the glossary: the word is right
     elsewhere. */
  /* SOURCE: listing the wrong senses one phrase at a time kept missing the next one — "these sources
     of genetic variation" (the flower) and "the source of the auxin" (tropisms) both opened the
     translocation station. So the rule is turned round: "source" is the phloem's source only on the
     translocation station itself — where a one-word label like "Source" means nothing else — or in a
     text elsewhere that is about the phloem at all, one that mentions a sink, sucrose, the phloem or
     translocation. Anywhere else it is an ordinary word and is left alone. Found by Daniel. */
  var PHLOEM_TEXT = /\b(sinks?|sucrose|phloem|translocat\w*)\b/i;
  var NOT_HERE = {
    'source':     [{ before: /\b(light|energy|heat|power|water|food)\s+$/i },
                   { after: /^\s+of\s+(energy|light|heat|food|protein|carbohydrate|water|income)/i },
                   { unlessWhole: PHLOEM_TEXT, orStation: 'translocation' }],
    'sources':    [{ before: /\b(light|energy|heat|power|food)\s+$/i },
                   { after: /^\s+of\s+(energy|light|heat|food)/i },
                   { unlessWhole: PHLOEM_TEXT, orStation: 'translocation' }],
    'capillary':  [{ after: /^\s+tube/i }],
    'capillaries':[{ after: /^\s+tube/i }],
    'control':    [{ after: /^\s+(the|it|them|this|these|for|every|all|each)\b/i }]
  };
  function wrongSense(low, before, after, whole) {
    var rules = NOT_HERE[low];
    if (!rules) return false;
    for (var i = 0; i < rules.length; i++) {
      var r = rules[i];
      if (r.before && r.before.test(before)) return true;
      if (r.after && r.after.test(after)) return true;
      if (r.unlessWhole && !r.unlessWhole.test(whole) && here !== r.orStation) return true;   /* the glossary's sense needs this context, and it is not here */
    }
    return false;
  }

  /* A picture's caption is read on its own (Daniel, 9 Dec 2026, the Excretion Lab's "The medulla": "some of the figures
     captions don't highlight the keywords ... it's the first time maybe a student looks ... make sure that you highlight
     keywords in captions"): its words are marked afresh, each once in it, as the station's sentences mark them (a picture,
     the ↓ to this station's key-word card, the ↗ to the station that teaches it, or the definition), and it uses up no mark
     of the station's text; only the one arrow to each station (wentTo) is shared with it. A word inside a negative ("no
     glomeruli") gets its definition or its ↓ only: a picture or a journey would show the very thing the caption says is
     absent (the rule of 7 Sep 2026). Called by labs-shared/engine/widgets.js cap() and the lab's own captions; proof
     tools/caption-terms.mjs in the Biology Hub folder. */
  var captioning = false;
  function caption(text) {
    var was = [seen, KW_DONE, KW_OFF, UNDER, teaching];
    if (seen) seen = Object.create(null);
    KW_DONE = {}; KW_OFF = {}; UNDER = {}; teaching = true; captioning = true;
    try { return mark(text); } finally { seen = was[0]; KW_DONE = was[1]; KW_OFF = was[2]; UNDER = was[3]; teaching = was[4]; captioning = false; }
  }

  function mark(text) {
    return underlineTags(underlineMarks(esc(text)).replace(RE, function (m, _g, at, whole) {
      var low = m.toLowerCase(), e = INFO[low];
      if (!e) return m;
      if (STAT[low]) return '<b class="t t--plain is-stat" data-stat="' + STAT[low] + '" data-term="' + esc(m) + '" tabindex="0" role="button">' + m + '</b>';
      var before = String(whole).slice(0, at).replace(/<[^>]*>/g, '');
      var neg = NEGATED.test(before);
      if (neg && !captioning) return m;   /* in a caption: its definition or its ↓ only (caption) */
      if (wrongSense(low, before, String(whole).slice(at + m.length).replace(/<[^>]*>/g, ''), String(whole).replace(/<[^>]*>/g, ''))) return m;
      var cat = e[1], act = '', cls = '';
      var ctx = (CONTEXT[here] || {})[low];
      var def = defined(low), card = !e[2] && (KW[low] || (def && KW[def.toLowerCase()]));
      /* a word whose key-word card is in this station and has not led down to it yet: its first mention in What you
         need to know (Terms.teach) goes down to the card. Before that, a mention inside an underlined syllabus phrase
         (never clickable) or anywhere else (a widget, a caption, the card below) comes out as it always did without
         using up that way down, and a picture opens where it always did */
      var down = card && !quiet && !KW_DONE[card], keep = false, under = false, inUnder = false;
      if (down) {
        var raw = String(whole).slice(0, at);
        inUnder = raw.lastIndexOf(U0) > raw.lastIndexOf(U1);
        if (inUnder) UNDER[low] = true;
        else if (!teaching) {
          if (KW_OFF[low] || (seen && seen[low])) return m;
          if (!((ctx || PEEK[low]) && !SHOWN[(ctx || PEEK[low])[0]])) { KW_OFF[low] = card; keep = true; }
        } else under = !!UNDER[low] && !!def && !KNOWN[def.toLowerCase()];
      }
      var first = keep || under || (!quiet && !(seen && seen[low]));
      if (seen && !keep) seen[low] = true;
      if (!first) return m;
      var pk0 = ctx || PEEK[low];
      if (pk0 && !SHOWN[pk0[0]] && !under && !neg) {     /* a picture an underline used to hide stays hidden */
        var pk = pk0;
        act = ' data-peek="' + pk[0] + '" data-note="' + esc(pk[1]) + '"' + (pk[2] ? ' data-credit="' + esc(pk[2]) + '"' : '') + ' tabindex="0" role="button"';
        cls = ' is-peek';
      } else if (down && teaching && !inUnder && def && !KNOWN[def.toLowerCase()]) {
        /* its key-word card is at the bottom of this station: down to it, not away */
        KW_DONE[card] = true;
        if (seen) for (var w in KW_OFF) if (KW_OFF[w] === card) seen[w] = true;   /* its other words, as they were */
        act = ' data-kw="' + esc(card.toLowerCase()) + '" tabindex="0" role="button"';
        cls = ' is-kw';
      } else if (JUMP[low] === here) {
        return '<b class="t t--' + cat + '">' + m + '</b>';
      } else if (!neg && JUMP[low] && GOES_THERE[low] && !(wentTo && wentTo[JUMP[low]])) {
        if (wentTo) wentTo[JUMP[low]] = true;
        act = ' data-jump="' + JUMP[low] + '" tabindex="0" role="button"';
        cls = ' is-jump';
      } else if (def && !KNOWN[def.toLowerCase()]) {
        act = ' data-gloss="' + esc(def) + '" tabindex="0" role="button"';
        cls = ' is-gloss';
      } else if (!neg && JUMP[low] && !(wentTo && wentTo[JUMP[low]])) {
        if (wentTo) wentTo[JUMP[low]] = true;
        act = ' data-jump="' + JUMP[low] + '" tabindex="0" role="button"';
        cls = ' is-jump';
      }
      return '<b class="t t--' + cat + cls + '"' + act + (act ? ' data-term="' + esc(m) + '"' : '') + '>' + m + '</b>';
    }));
  }

  function legend() {
    var out = '<p class="legend__intro">Each ink is one thing the plant is doing.</p><div class="legend">';
    ['water', 'food', 'repro', 'grow'].forEach(function (c) {
      out += '<span class="legend__i"><b class="t t--' + c + '">' + CATS[c].label + '</b></span>';
    });
    out += '</div>';
    return out;
  }

  global.Terms = { setKnown: setKnown, isKnown: isKnown, forgetAll: forgetAll, knownCount: knownCount, mark: mark, caption: caption, legend: legend, unsee: unsee,
                   CATS: CATS, setStation: setStation, setQuiet: setQuiet, setShown: setShown, teach: teach, PEEK: PEEK, JUMP: JUMP };
})(window);

/* A number never parts from its unit at a line break — 20 °C, 5 min, 48 mm, 60 %, 4 marks, pH 2 — wherever the page
   writes one: the theory, a question, the bench, a pop-up, the syllabus. The join is made in the text itself as the
   page changes, so nothing that renders text has to remember to do it. */
(function () {
  var UNIT = /(\d)[ \t]+(%|°C|°|mm³\/min|mm\/min|mm³|mm|cm³|cm|dm³|m\b|km\b|µm\b|μm\b|nm\b|min\b|minutes?\b|seconds?\b|s\b|hours?\b|h\b|days?\b|weeks?\b|years?\b|kg\b|mg\b|g\b|ml\b|l\b|kPa\b|kJ\b|J\b|runs?\b|trials?\b|marks?\b|leaves\b|grams?\b|degrees?\b|metres?\b|litres?\b|per cent\b|chews?\b|drops?\b)/g;
  var LEAD = /\b(pH|[Dd]ay|[Tt]ube|Paper|Topic|Question|Stage|Step|Figure|Fig\.)[ \t]+(\d)/g;
  function fix(t) {
    var p = t.parentNode; if (!p || p.nodeType !== 1) return;
    var tag = p.tagName; if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'OPTION') return;
    var v = t.nodeValue; if (!/\d/.test(v)) return;
    var n = v.replace(UNIT, '$1\u00A0$2').replace(LEAD, '$1\u00A0$2');
    if (n !== v) t.nodeValue = n;
  }
  function join(node) {
    if (!node) return;
    if (node.nodeType === 3) { fix(node); return; }
    if (node.nodeType !== 1 && node.nodeType !== 11) return;
    var w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT), t, list = [];
    while ((t = w.nextNode())) list.push(t);
    list.forEach(fix);
  }
  function watch() {
    join(document.body);
    new MutationObserver(function (recs) {
      recs.forEach(function (r) { if (r.type === 'characterData') fix(r.target); else for (var i = 0; i < r.addedNodes.length; i++) join(r.addedNodes[i]); });
    }).observe(document.body, { subtree: true, childList: true, characterData: true });
  }
  if (document.body) watch(); else document.addEventListener('DOMContentLoaded', watch);
})();
