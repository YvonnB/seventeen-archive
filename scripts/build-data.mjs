/**
 * build-data.mjs — one-off authoring helper used to seed src/data/*.json.
 *
 * The generated JSON is the source of truth for the site. Day-to-day link
 * maintenance can happen in Excel via scripts/excel_to_json.py --export,
 * then `python scripts/excel_to_json.py`.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'src', 'data');
fs.mkdirSync(OUT, { recursive: true });

const ALL = [
  'scoups', 'jeonghan', 'joshua', 'jun', 'hoshi', 'wonwoo', 'woozi',
  'the8', 'mingyu', 'dk', 'seungkwan', 'vernon', 'dino',
];

const apple = (q) => `https://music.apple.com/us/search?term=${encodeURIComponent(q)}`;
const spotify = (q) => `https://open.spotify.com/search/${encodeURIComponent(q)}`;
const yt = (q) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
const bili = (q) => `https://search.bilibili.com/all?keyword=${encodeURIComponent(q)}`;
const weverseShop = 'https://shop.weverse.io/en/shop/USD/artists/7';
const weverseNotice = 'https://weverse.io/seventeen/notice';

const members = [
  {
    id: 'scoups',
    stageName: 'S.COUPS',
    koreanName: '에스쿱스',
    realName: '최승철',
    englishName: 'Choi Seung-cheol',
    birthday: '1995-08-08',
    unitIds: ['hiphop', 'leaders', 'cxm'],
    position: 'Leader · Hip-Hop Team',
    color: '#B86A54',
    portrait: '/images/members/scoups.webp',
    tagline: 'The steady hand on the wheel.',
    bio: 'SEVENTEEN’s general leader and the anchor of Hip-Hop Team. S.COUPS turns instinct into direction — a low, warm voice in the room where every comeback begins.',
    traits: ['General leader', 'Hip-Hop Team leader', 'Capricorn energy'],
    tags: ['Leader', 'Hip-Hop', 'CxM'],
    instagram: 'https://www.instagram.com/sound_of_coups/',
  },
  {
    id: 'jeonghan',
    stageName: 'JEONGHAN',
    koreanName: '정한',
    realName: '윤정한',
    englishName: 'Yoon Jeong-han',
    birthday: '1995-10-04',
    unitIds: ['vocal', 'jxj', 'jxw'],
    position: 'Vocal Team',
    color: '#C79AA6',
    portrait: '/images/members/jeonghan.webp',
    tagline: 'A quiet mischief, perfectly timed.',
    bio: 'A vocalist with a featherlight tone and an immaculate sense of timing. Jeonghan is the pause between two beats — gentle, teasing, and impossible to forget.',
    traits: ['Vocal Team', 'Angel line', 'Birthday twin energy'],
    tags: ['Vocal', 'JxJ', 'JxW'],
    instagram: 'https://www.instagram.com/jeonghaniyoo_n/',
  },
  {
    id: 'joshua',
    stageName: 'JOSHUA',
    koreanName: '조슈아',
    realName: '홍지수',
    englishName: 'Hong Ji-soo',
    birthday: '1995-12-30',
    unitIds: ['vocal', 'jxj'],
    position: 'Vocal Team',
    color: '#D8B59C',
    portrait: '/images/members/joshua.webp',
    tagline: 'Gentleman by nature, romantic by design.',
    bio: 'Los Angeles-born, Seoul-polished. Joshua’s clear vocal colour and unhurried elegance give the archive its soft-focus moments — a letter written in perfect cursive.',
    traits: ['Vocal Team', 'LA to Seoul', 'Gentleman'],
    tags: ['Vocal', 'JxJ', 'Romantic'],
    instagram: 'https://www.instagram.com/joshua_acoustic/',
  },
  {
    id: 'jun',
    stageName: 'JUN',
    koreanName: '준',
    realName: '문준휘',
    englishName: 'Wen Junhui',
    birthday: '1996-06-10',
    unitIds: ['performance'],
    position: 'Performance Team',
    color: '#C28E88',
    portrait: '/images/members/jun.webp',
    tagline: 'A quiet scene-stealer.',
    bio: 'From Shenzhen to the centre of the stage. JUN moves with a actor’s restraint and a dancer’s precision, folding drama into every line of choreography.',
    traits: ['Performance Team', 'Actor', 'Shenzhen'],
    tags: ['Performance', 'Actor', 'China line'],
    instagram: 'https://www.instagram.com/junhui_double/',
  },
  {
    id: 'hoshi',
    stageName: 'HOSHI',
    koreanName: '호시',
    realName: '권순영',
    englishName: 'Kwon Soon-young',
    birthday: '1996-06-15',
    unitIds: ['performance', 'leaders', 'bss', 'hxw'],
    position: 'Performance Team Leader',
    color: '#C96F58',
    portrait: '/images/members/hoshi.webp',
    tagline: 'Ten thousand tigers, one heartbeat.',
    bio: 'The performance leader who hears music with his whole body. HOSHI creates the kind of stage that makes a room forget its own size — then grins like it was nothing.',
    traits: ['Performance leader', 'Tiger', 'Choreographer'],
    tags: ['Performance', 'BSS', 'HxW', 'Leader'],
    instagram: 'https://www.instagram.com/ho5hi_kwon/',
  },
  {
    id: 'wonwoo',
    stageName: 'WONWOO',
    koreanName: '원우',
    realName: '전원우',
    englishName: 'Jeon Won-woo',
    birthday: '1996-07-17',
    unitIds: ['hiphop', 'jxw'],
    position: 'Hip-Hop Team',
    color: '#6F7F93',
    portrait: '/images/members/wonwoo.webp',
    tagline: 'Reads the room. Rewrites the rule.',
    bio: 'A quiet observer with a low, deliberate voice. WONWOO’s verses land like footnotes you want to read twice — cool on the surface, precise underneath.',
    traits: ['Hip-Hop Team', 'Bookworm', 'Low voice'],
    tags: ['Hip-Hop', 'JxW', 'Quiet'],
    instagram: 'https://www.instagram.com/everyone_woo/',
  },
  {
    id: 'woozi',
    stageName: 'WOOZI',
    koreanName: '우지',
    realName: '이지훈',
    englishName: 'Lee Ji-hoon',
    birthday: '1996-11-22',
    unitIds: ['vocal', 'leaders', 'hxw'],
    position: 'Vocal Team Leader',
    color: '#8E6E78',
    portrait: '/images/members/woozi.webp',
    tagline: 'The studio is his second stage.',
    bio: 'SEVENTEEN’s producer and Vocal Team leader. WOOZI writes the group’s emotional architecture — small, exact songs that somehow contain an entire decade.',
    traits: ['Vocal leader', 'Producer', 'Composer'],
    tags: ['Vocal', 'Producer', 'HxW', 'Leader'],
    instagram: 'https://www.instagram.com/woozi_universefactory/',
  },
  {
    id: 'the8',
    stageName: 'THE 8',
    koreanName: '디에잇',
    realName: '서명호',
    englishName: 'Xu Minghao',
    birthday: '1997-11-07',
    unitIds: ['performance', 'v8'],
    position: 'Performance Team',
    color: '#B4A2B9',
    portrait: '/images/members/the8.webp',
    tagline: 'Stillness, sharpened into motion.',
    bio: 'A dancer, artist and quiet philosopher from Haining. THE 8 brings b-boy instinct and contemporary restraint to the performance line — every pause is intentional.',
    traits: ['Performance Team', 'B-boy', 'Visual artist'],
    tags: ['Performance', 'V8', 'China line'],
    instagram: 'https://www.instagram.com/xuminghao_o/',
  },
  {
    id: 'mingyu',
    stageName: 'MINGYU',
    koreanName: '민규',
    realName: '김민규',
    englishName: 'Kim Min-gyu',
    birthday: '1997-04-06',
    unitIds: ['hiphop', 'cxm'],
    position: 'Hip-Hop Team',
    color: '#9A7658',
    portrait: '/images/members/mingyu.webp',
    tagline: 'Sunlight with a sharp jawline.',
    bio: 'The warm centre of Hip-Hop Team: a dependable presence, a willing cook, and the first person to break a tense silence. Mingyu makes the archive feel lived-in.',
    traits: ['Hip-Hop Team', 'Home chef', 'Golden retriever'],
    tags: ['Hip-Hop', 'CxM', 'Warm'],
    instagram: 'https://www.instagram.com/min9yu_k/',
  },
  {
    id: 'dk',
    stageName: 'DK',
    koreanName: '도겸',
    realName: '이석민',
    englishName: 'Lee Seok-min',
    birthday: '1997-02-18',
    unitIds: ['vocal', 'bss', 'dks'],
    position: 'Vocal Team',
    color: '#A88B67',
    portrait: '/images/members/dk.webp',
    tagline: 'A voice built for the last row.',
    bio: 'DK sings like he is trying to reach every person in the building at once. A musical-theatre heart, a comedienne’s timing, and one of the group’s most open smiles.',
    traits: ['Vocal Team', 'Musical theatre', 'BSS'],
    tags: ['Vocal', 'BSS', 'DxS', 'OST'],
    instagram: 'https://www.instagram.com/dk_is_dokyeom/',
  },
  {
    id: 'seungkwan',
    stageName: 'SEUNGKWAN',
    koreanName: '승관',
    realName: '부승관',
    englishName: 'Boo Seung-kwan',
    birthday: '1998-01-16',
    unitIds: ['vocal', 'bss', 'dks'],
    position: 'Vocal Team',
    color: '#D48A5A',
    portrait: '/images/members/seungkwan.webp',
    tagline: 'Jeju citrus, stadium-sized voice.',
    bio: 'A vocalist who can make a ballad feel like a private conversation and a variety show feel like a family dinner. SEUNGKWAN is the group’s emotional amplifier.',
    traits: ['Vocal Team', 'Jeju', 'Variety ace'],
    tags: ['Vocal', 'BSS', 'DxS', 'Variety'],
    instagram: 'https://www.instagram.com/boosboos/',
  },
  {
    id: 'vernon',
    stageName: 'VERNON',
    koreanName: '버논',
    realName: '최한솔',
    englishName: 'Chwe Hansol Vernon',
    birthday: '1998-02-18',
    unitIds: ['hiphop', 'v8'],
    position: 'Hip-Hop Team',
    color: '#698B8B',
    portrait: '/images/members/vernon.webp',
    tagline: 'Offbeat, deadpan, entirely his own.',
    bio: 'New York-born, Seoul-based, allergic to the obvious. VERNON’s writing is a collage of images and side-eyes — the sound of someone thinking faster than the beat.',
    traits: ['Hip-Hop Team', 'New York', 'Songwriter'],
    tags: ['Hip-Hop', 'V8', 'Alt'],
    instagram: 'https://www.instagram.com/vernonsday/',
  },
  {
    id: 'dino',
    stageName: 'DINO',
    koreanName: '디노',
    realName: '이찬',
    englishName: 'Lee Chan',
    birthday: '1999-02-11',
    unitIds: ['performance'],
    position: 'Performance Team · Maknae',
    color: '#C46A68',
    portrait: '/images/members/dino.webp',
    tagline: 'Maknae on top. Character actor in progress.',
    bio: 'The youngest, the sharpest mover, and the owner of a second career as the lovable alter ego Pi Cheolin. DINO turns being the maknae into a creative advantage.',
    traits: ['Maknae', 'Performance Team', 'Pi Cheolin'],
    tags: ['Performance', 'Pi Cheolin', 'Solo'],
    instagram: 'https://www.instagram.com/feat.dino/',
    persona: {
      id: 'pi-cheolin',
      name: 'PI CHEOLIN',
      koreanName: '피철인',
      tagline: 'BOMG’s loudest producer. DINO’s most committed bit.',
      description:
        'Pi Cheolin is DINO’s beloved alter ego: the fictional head of BOMG Entertainment, a streetwise 1990s producer with a big heart and an even bigger mouth. First a recurring sketch character, then a fully realised solo project — the persona made his official debut with the 2026 mini album 吉BOARD (Gilboard).',
      color: '#D97738',
      accent: '#F3C77A',
      tags: ['Alter ego', 'BOMG', 'Trot-adjacent', '2026 solo debut'],
      image: '/images/albums/18369.webp',
      note: 'Archive note: “Billiard” is presented as a Pi Cheolin special-stage cut rather than a separately released streaming single.',
    },
  },
];

const units = [
  {
    id: 'hiphop',
    name: 'Hip-Hop Team',
    koreanName: '힙합팀',
    type: 'fixed',
    memberIds: ['scoups', 'wonwoo', 'mingyu', 'vernon'],
    debut: '2015',
    accent: '#3D4A63',
    secondary: '#9AA8C0',
    tagline: 'Four voices, one low end.',
    description: 'The group’s rhythmic spine. Hip-Hop Team trades in unhurried confidence, wordplay and the kind of chemistry that makes a four-man verse feel like a conversation.',
    signatureTracks: ['Fronting', 'What’s Good', 'GAM3 BO1'],
    latestAlbumId: 'a-hengarae',
    image: '',
    kindLabel: 'Fixed unit',
  },
  {
    id: 'vocal',
    name: 'Vocal Team',
    koreanName: '보컬팀',
    type: 'fixed',
    memberIds: ['woozi', 'jeonghan', 'joshua', 'dk', 'seungkwan'],
    debut: '2015',
    accent: '#A8676C',
    secondary: '#E6BFC0',
    tagline: 'Five colours, one breath.',
    description: 'Warmth, clarity, and a little heartbreak. Vocal Team is where WOOZI’s writing meets five distinct timbres — from featherlight falsetto to a full-room belt.',
    signatureTracks: ['Habit', 'Pinwheel', 'Imperfect love'],
    latestAlbumId: 'a-yourchoice',
    image: '',
    kindLabel: 'Fixed unit',
  },
  {
    id: 'performance',
    name: 'Performance Team',
    koreanName: '퍼포먼스팀',
    type: 'fixed',
    memberIds: ['hoshi', 'jun', 'the8', 'dino'],
    debut: '2015',
    accent: '#506F96',
    secondary: '#AFC3DE',
    tagline: 'The room moves first.',
    description: 'Precision with a pulse. Performance Team turns choreography into narrative — four dancers who know exactly when to hit, and exactly when to hold still.',
    signatureTracks: ['Highlight', '247', 'PANG!'],
    latestAlbumId: 'a-attacca',
    image: '',
    kindLabel: 'Fixed unit',
  },
  {
    id: 'leaders',
    name: 'SVT Leaders',
    koreanName: '리더즈',
    type: 'special',
    memberIds: ['scoups', 'hoshi', 'woozi'],
    debut: '2022',
    accent: '#9A7B4F',
    secondary: '#DCC9A8',
    tagline: 'Three axes of the team.',
    description: 'S.COUPS, HOSHI and WOOZI — the three people who hold the group’s direction, performance and sound. When they stand together, the whole architecture becomes visible.',
    signatureTracks: ['Cheers'],
    latestAlbumId: 'a-sector17',
    image: '',
    kindLabel: 'Leader project',
  },
  {
    id: 'bss',
    name: 'BSS',
    koreanName: '부석순',
    type: 'special',
    memberIds: ['hoshi', 'dk', 'seungkwan'],
    debut: '2018',
    accent: '#D99A2B',
    secondary: '#F5D9A0',
    tagline: 'Serious vocals. Absolutely unserious energy.',
    description: 'BooSeokSoon is SEVENTEEN’s joy valve: HOSHI, DK and SEUNGKWAN in maximum-vitamin mode. Behind the comedy is one of the group’s most reliable vocal blends.',
    signatureTracks: ['Just Do It', 'Fighting', 'CBZ (Prime Time)'],
    latestAlbumId: 'a-teleparty',
    image: '',
    kindLabel: 'Special unit',
  },
  {
    id: 'jxj',
    name: 'JxJ',
    koreanName: '정한 X 조슈아',
    type: 'project',
    memberIds: ['jeonghan', 'joshua'],
    debut: '2026',
    accent: '#86708F',
    secondary: '#D7C3D6',
    tagline: 'Two gentle voices, one cinematic turn.',
    description: 'JEONGHAN and JOSHUA’s first official unit release. DREAMSCAPE trades the group’s usual velocity for slow-burning atmosphere — a two-hander shot in dusty light.',
    signatureTracks: ['12 o’clock', 'Like you', 'Not personal'],
    latestAlbumId: 'a-dreamscape',
    image: '/images/units/jxj-3.webp',
    kindLabel: 'Project unit',
  },
  {
    id: 'jxw',
    name: 'JxW',
    koreanName: '정한 X 원우',
    type: 'project',
    memberIds: ['jeonghan', 'wonwoo'],
    debut: '2024',
    accent: '#3A4F6D',
    secondary: '#A7B7CE',
    tagline: 'A late-night film in two voices.',
    description: 'THIS MAN pairs JEONGHAN’s airy tone with WONWOO’s low register for a project that feels like a noir short — restrained, magnetic, a little dangerous.',
    signatureTracks: ['Last Night'],
    latestAlbumId: 'a-this-man',
    image: '',
    kindLabel: 'Project unit',
  },
  {
    id: 'hxw',
    name: 'HxW',
    koreanName: '호시 X 우지',
    type: 'project',
    memberIds: ['hoshi', 'woozi'],
    debut: '2025',
    accent: '#C45D48',
    secondary: '#F0B5A0',
    tagline: 'The engine room, amplified.',
    description: 'The performance leader and the producer, finally centre-stage together. BEAM is kinetic and exact — a unit built from the group’s own machinery.',
    signatureTracks: ['96ers'],
    latestAlbumId: 'a-beam',
    image: '',
    kindLabel: 'Project unit',
  },
  {
    id: 'cxm',
    name: 'CxM',
    koreanName: '에스쿱스 X 민규',
    type: 'project',
    memberIds: ['scoups', 'mingyu'],
    debut: '2025',
    accent: '#7C4E36',
    secondary: '#D7B69F',
    tagline: 'Two pillars, one swagger.',
    description: 'S.COUPS and MINGYU turn their long-running dynamic into a full unit. HYPE VIBES is pure front-row confidence — heavy low end, easy smiles, zero hesitation.',
    signatureTracks: ['5, 4, 3 (Pretty woman)'],
    latestAlbumId: 'a-hypevibes',
    image: '',
    kindLabel: 'Project unit',
  },
  {
    id: 'dks',
    name: 'DxS',
    koreanName: '도겸 X 승관',
    type: 'project',
    memberIds: ['dk', 'seungkwan'],
    debut: '2026',
    accent: '#667F6B',
    secondary: '#C3D2C4',
    tagline: 'A serenade with the lights down.',
    description: 'DK and SEUNGKWAN — two of K-pop’s most generous vocalists — finally share a project. 소야곡 (Serenade) is a six-track study in warmth, harmony and restraint.',
    signatureTracks: ['Blue', 'Dream Serenade', 'Prelude of love'],
    latestAlbumId: 'a-dxs-soyagok',
    image: '',
    kindLabel: 'Project unit',
  },
  {
    id: 'v8',
    name: 'V8',
    koreanName: '디에잇 X 버논',
    type: 'project',
    memberIds: ['the8', 'vernon'],
    debut: '2026',
    accent: '#8C9D3E',
    secondary: '#DCE6A8',
    tagline: 'Two outsiders, one frequency.',
    description: 'THE 8 and VERNON’s 2026 project is a lean, eight-track collision of alt-pop instinct and performance logic. The unit name is a little joke; the chemistry is not.',
    signatureTracks: ['singasong', '8DM', '미아'],
    latestAlbumId: 'a-v8',
    image: '',
    kindLabel: 'Project unit',
  },
];

const albumSeed = [
  ['a-17carat', '17 CARAT', '1st Mini Album', '2015-05-29', '1943', '#EFC7C2', 'The debut that introduced a self-producing team to the world.'],
  ['a-boysbe', 'BOYS BE', '2nd Mini Album', '2015-09-10', '1944', '#E7AFB9', 'Brighter, louder, and already unmistakably SEVENTEEN.'],
  ['a-loveletter', 'Love & Letter', '1st Album', '2016-04-25', '1946', '#DDB7C2', 'The first full-length: youthful, theatrical, endlessly sincere.'],
  ['a-loveletter-re', 'Love & Letter Repackage', 'Repackage', '2016-07-04', '1947', '#E4B6B4', '“Very Nice” arrives and the encore never really ends.'],
  ['a-going17', 'Going Seventeen', '3rd Mini Album', '2016-12-05', '1948', '#D7C8B2', 'A scrappy, confident step into the group’s second chapter.'],
  ['a-al1', 'Al1', '4th Mini Album', '2017-05-22', '1949', '#C8C9D6', 'The first taste of SEVENTEEN at their most emotionally direct.'],
  ['a-teenage', 'TEEN, AGE', '2nd Album', '2017-11-06', '1950', '#B9C6D8', 'A widescreen coming-of-age record, maximal in the best way.'],
  ['a-directorscut', "Director's Cut", 'Special Album', '2018-02-05', '3459', '#CBC5BC', 'A victory lap with a new centrepiece: “Thanks.”'],
  ['a-youmakemyday', 'You Make My Day', '5th Mini Album', '2018-07-16', '7023', '#F0C96B', 'Summer as a feeling, packaged in six bright tracks.'],
  ['a-youmadedawn', 'You Made My Dawn', '6th Mini Album', '2019-01-21', '7602', '#B78A6B', 'The dawn after the party — one of the group’s great tonal pivots.'],
  ['a-anode', 'An Ode', '3rd Album', '2019-09-16', '8465', '#8D7F6B', 'A dark, elegant turning point. The group looks fear in the eye.'],
  ['a-hengarae', 'Heng:garae', '7th Mini Album', '2020-06-22', '8901', '#C7B9A6', 'A joyful reset: “Left & Right” and a renewed sense of play.'],
  ['a-semicolon', '; [Semicolon]', 'Special Album', '2020-10-19', '9040', '#1B1B1B', 'A pause before the next sentence — glossy, nocturnal, free.'],
  ['a-yourchoice', 'Your Choice', '8th Mini Album', '2021-06-18', '9507', '#D8C8A8', 'A soft-focus summer record about choosing love anyway.'],
  ['a-attacca', 'Attacca', '9th Mini Album', '2021-10-22', '9827', '#9A2D34', 'Strings, rock edges, and the operatic “Rock with you.”'],
  ['a-facetsun', 'Face the Sun', '4th Album', '2022-05-27', '10522', '#D8D5CC', 'The group at full arena scale: “HOT” and no looking back.'],
  ['a-sector17', 'Sector 17', 'Repackage', '2022-07-18', '11517', '#E4D44F', 'A repackage that adds a new world (“_WORLD”) to the map.'],
  ['a-fml', 'FML', '10th Mini Album', '2023-04-24', '11530', '#E7E1D6', 'A record about exhaustion and defiance that became a global landmark.'],
  ['a-seventeenthheaven', 'SEVENTEENTH HEAVEN', '11th Mini Album', '2023-10-23', '12431', '#F2C7D4', 'A carnival of gratitude for the group’s eighth anniversary.'],
  ['a-17righthere', '17 IS RIGHT HERE', 'Best Album', '2024-04-29', '13402', '#9EABB8', 'A decade in the rear-view, compiled and re-lit.'],
  ['a-this-man', 'THIS MAN', 'JxW 1st Single Album', '2024-06-17', '13795', '#33507A', 'JEONGHAN and WONWOO’s cinematic two-hander.'],
  ['a-spillthefeels', 'SPILL THE FEELS', '12th Mini Album', '2024-10-14', '14749', '#E8A04D', 'A bright, restless record about saying the quiet part out loud.'],
  ['a-teleparty', 'TELEPARTY', 'BSS 2nd Single Album', '2025-01-08', '15217', '#E4B52E', 'BSS returns to throw the loudest, silliest party in the building.'],
  ['a-beam', 'BEAM', 'HxW 1st Single Album', '2025-03-10', '15331', '#C75A42', 'HOSHI and WOOZI turn the engine room up to stage volume.'],
  ['a-happyburstday', 'HAPPY BURSTDAY', '5th Album', '2025-05-26', '16598', '#D4D0C7', 'A tenth-anniversary explosion: celebration, damage and everything between.'],
  ['a-hypevibes', 'HYPE VIBES', 'CxM 1st Mini Album', '2025-09-29', '16798', '#3E7C8A', 'S.COUPS and MINGYU in full front-row swagger.'],
  ['a-dxs-soyagok', '소야곡 (Serenade)', 'DxS 1st Mini Album', '2026-01-12', '17255', '#9FB5B6', 'DK and SEUNGKWAN’s six-track serenade, sung close to the mic.'],
  ['a-v8', 'V8', 'V8 1st Mini Album', '2026-06-29', '18327', '#D5E23F', 'THE 8 and VERNON’s lean, eight-track collision.'],
  ['a-gilboard', '吉BOARD (Gilboard)', 'Pi Cheolin 1st Mini Album', '2026-08-03', '18369', '#D89A3E', 'DINO’s alter ego goes legit: a 1990s street-soul debut from BOMG.'],
  ['a-dreamscape', 'DREAMSCAPE', 'JxJ 1st Mini Album', '2026-10-19', '18952', '#A8A29B', 'JEONGHAN and JOSHUA’s slow-burn cinematic unit debut.'],
  ['a-secondwind', 'SECOND WIND', 'BSS 1st Single Album', '2023-02-06', '11521', '#3C67A0', 'BSS’s official debut single, led by the unstoppable “Fighting.”'],
  ['a-justdoit', 'Just Do It', 'BSS Digital Single', '2018-03-21', '4043', '#D8D2C8', 'The surprise unit that started it all.'],
  ['a-hit', 'HIT', 'Digital Single', '2019-08-05', '8039', '#E8C23A', 'A maximalist sprint built for festival sunlight.'],
  ['a-darling', 'Darl+ing', 'Digital Single', '2022-04-15', '10213', '#E7E0D4', 'A soft, English-language hello before Face the Sun.'],
  ['a-qa', 'Q&A', 'Digital Single', '2015-12-04', '1945', '#D9D4CA', 'An early fan-song gesture, still charmingly unpolished.'],
  ['a-picheolin-specials', 'PI CHEOLIN · Special Stage Archive', 'Special Archive', '', '18369', '#C88137', 'Loose Pi Cheolin cuts, stages and persona ephemera that live outside the official streaming tracklist.'],
];

const albums = albumSeed.map(([id, title, type, releaseDate, coverId, accent, description]) => ({
  id,
  title,
  artist: type.startsWith('JxJ') ? 'JEONGHAN X JOSHUA'
    : type.startsWith('JxW') ? 'JEONGHAN X WONWOO'
    : type.startsWith('HxW') ? 'HOSHI X WOOZI'
    : type.startsWith('CxM') ? 'S.COUPS X MINGYU'
    : type.startsWith('DxS') ? 'DK X SEUNGKWAN'
    : type.startsWith('V8') ? 'THE 8 X VERNON'
    : type.startsWith('BSS') ? 'BSS'
    : type.startsWith('Pi Cheolin') ? 'PI CHEOLIN'
    : 'SEVENTEEN',
  type,
  releaseDate,
  year: releaseDate ? Number(releaseDate.slice(0, 4)) : 2026,
  cover: `/images/albums/${coverId}.webp`,
  accent,
  description,
  appleMusicUrl: type === 'Special Archive' ? '' : apple(title + ' SEVENTEEN'),
  spotifyUrl: type === 'Special Archive' ? '' : spotify(title + ' SEVENTEEN'),
  weverseUrl: weverseShop,
}));

const albumMap = Object.fromEntries(albums.map((a) => [a.id, a]));

const songSeed = [
  // group singles and deep cuts
  ['s-adore-u', 'Adore U', 'a-17carat', true, ['title', 'debut']],
  ['s-mansae', 'MANSAE', 'a-boysbe', true, ['title']],
  ['s-pretty-u', 'Pretty U', 'a-loveletter', true, ['title']],
  ['s-very-nice', 'Very Nice', 'a-loveletter-re', true, ['title', 'encore']],
  ['s-boomboom', 'BOOMBOOM', 'a-going17', true, ['title']],
  ['s-dont-wanna-cry', "Don't Wanna Cry", 'a-al1', true, ['title']],
  ['s-clap', 'CLAP', 'a-teenage', true, ['title']],
  ['s-thanks', 'THANKS', 'a-directorscut', true, ['title']],
  ['s-oh-my', 'Oh My!', 'a-youmakemyday', true, ['title']],
  ['s-home', 'Home', 'a-youmadedawn', true, ['title']],
  ['s-fear', 'Fear', 'a-anode', true, ['title']],
  ['s-left-right', 'Left & Right', 'a-hengarae', true, ['title']],
  ['s-homerun', 'HOME;RUN', 'a-semicolon', true, ['title']],
  ['s-ready-to-love', 'Ready to love', 'a-yourchoice', true, ['title']],
  ['s-rock-with-you', 'Rock with you', 'a-attacca', true, ['title']],
  ['s-hot', 'HOT', 'a-facetsun', true, ['title']],
  ['s-world', '_WORLD', 'a-sector17', true, ['title']],
  ['s-super', 'Super', 'a-fml', true, ['title']],
  ['s-god-of-music', 'God of Music', 'a-seventeenthheaven', true, ['title']],
  ['s-lmf', 'LOVE, MONEY, FAME', 'a-spillthefeels', true, ['title', 'feat. DJ Khaled']],
  ['s-thunder', 'THUNDER', 'a-happyburstday', true, ['title']],
  ['s-hbd', 'HBD', 'a-happyburstday', false, ['anniversary']],
  ['s-hit', 'HIT', 'a-hit', true, ['title', 'festival']],
  ['s-darling', 'Darl+ing', 'a-darling', true, ['title', 'english']],
  ['s-fml', 'F*ck My Life', 'a-fml', false, ['fan-favourite']],
  ['s-idubilu', "I Don't Understand But I Luv U", 'a-fml', false, ['performance']],
  ['s-shadow', 'Shadow', 'a-facetsun', false, ['deep-cut']],
  ['s-march', 'March', 'a-facetsun', false, ['deep-cut']],
  ['s-cheers', 'Cheers', 'a-sector17', false, ['leaders']],
  // unit releases
  ['s-just-do-it', 'Just Do It', 'a-justdoit', true, ['bss', 'title']],
  ['s-fighting', 'Fighting', 'a-secondwind', true, ['bss', 'title', 'feat. Lee Young Ji']],
  ['s-cbz', 'CBZ (Prime Time)', 'a-teleparty', true, ['bss', 'title']],
  ['s-96ers', '96ers', 'a-beam', true, ['hxw', 'title']],
  ['s-last-night', 'Last Night', 'a-this-man', true, ['jxw', 'title']],
  ['s-543', '5, 4, 3 (Pretty woman)', 'a-hypevibes', true, ['cxm', 'title']],
  ['s-blue', 'Blue', 'a-dxs-soyagok', true, ['dxs', 'title']],
  ['s-rockstar', 'Rockstar', 'a-dxs-soyagok', false, ['dk', 'solo']],
  ['s-dream-serenade', 'Dream Serenade', 'a-dxs-soyagok', false, ['seungkwan', 'solo']],
  ['s-singasong', 'singasong', 'a-v8', true, ['v8', 'title']],
  ['s-8dm', '8DM', 'a-v8', false, ['the8', 'solo']],
  ['s-mia', '미아', 'a-v8', false, ['vernon', 'solo']],
  ['s-12-oclock', "12 o’clock", 'a-dreamscape', true, ['jxj', 'title']],
  ['s-like-you', 'Like you', 'a-dreamscape', false, ['jxj']],
  ['s-not-personal', 'Not personal', 'a-dreamscape', false, ['joshua', 'solo']],
  ['s-coloring', '컬러링', 'a-dreamscape', false, ['jeonghan', 'solo']],
  // Pi Cheolin
  ['s-nolabose', '놀아보세 (Party Rock Rock)', 'a-gilboard', true, ['pi-cheolin', 'title']],
  ['s-jjan', '짠 (feat. DINO)', 'a-gilboard', false, ['pi-cheolin']],
  ['s-micheo', '미쳐 미쳐', 'a-gilboard', false, ['pi-cheolin']],
  ['s-no-sad-goodbye', '아프지 않은 이별은 없다', 'a-gilboard', false, ['pi-cheolin', 'narr. Lee Moon-se']],
  ['s-like-it', 'LIKE IT (Song by DINO)', 'a-gilboard', false, ['pi-cheolin']],
  // fixed unit deep cuts
  ['s-fronting', 'Fronting', 'a-teenage', false, ['hiphop']],
  ['s-whats-good', "What's Good", 'a-hengarae', false, ['hiphop']],
  ['s-gam3bo1', 'GAM3 BO1', 'a-yourchoice', false, ['hiphop']],
  ['s-habit', 'Habit', 'a-anode', false, ['vocal']],
  ['s-pinwheel', 'Pinwheel', 'a-anode', false, ['vocal']],
  ['s-imperfect-love', 'Imperfect love', 'a-attacca', false, ['vocal']],
  ['s-highlight', 'Highlight', 'a-anode', false, ['performance']],
  ['s-247', '247', 'a-hengarae', false, ['performance']],
  ['s-pang', 'PANG!', 'a-attacca', false, ['performance']],
  // solo / mixtape / OST
  ['s-spider', 'Spider', '', true, ['hoshi', 'mixtape', 'solo'], '/images/members/hoshi.webp', '2021-04-02', 'Digital Single'],
  ['s-tiger', 'Tiger', '', true, ['hoshi', 'solo'], '/images/members/hoshi.webp', '2023-02-22', 'Digital Single'],
  ['s-ruby', 'Ruby', '', true, ['woozi', 'solo'], '/images/members/woozi.webp', '2022-01-03', 'Digital Single'],
  ['s-black-eye', 'Black Eye', '', true, ['vernon', 'mixtape', 'solo'], '/images/members/vernon.webp', '2022-12-23', 'Mixtape'],
  ['s-side-by-side', 'Side By Side', '', true, ['the8', 'solo'], '/images/members/the8.webp', '2021-12-17', 'Digital Single'],
  ['s-silent-boarding-gate', 'Silent Boarding Gate', '', true, ['jun', 'solo'], '/images/members/jun.webp', '2024-01-26', 'Digital Single'],
  ['s-7pm', '7PM', '', true, ['joshua', 'solo'], '/images/members/joshua.webp', '2023-02-17', 'Digital Single'],
  ['s-reasons', 'The Reasons of My Smiles', '', true, ['seungkwan', 'ost', 'solo'], '/images/members/seungkwan.webp', '2024-03-10', 'OST · Queen of Tears'],
];

const songs = songSeed.map((row, index) => {
  const [id, title, albumId, isTitle, tags, coverOverride, dateOverride, releaseLabel] = row;
  const album = albumId ? albumMap[albumId] : null;
  const tagList = [...tags];
  const unitIds = [];
  if (tagList.includes('bss')) unitIds.push('bss');
  if (tagList.includes('hxw')) unitIds.push('hxw');
  if (tagList.includes('jxw')) unitIds.push('jxw');
  if (tagList.includes('cxm')) unitIds.push('cxm');
  if (tagList.includes('dxs')) unitIds.push('dks');
  if (tagList.includes('jxj')) unitIds.push('jxj');
  if (tagList.includes('v8')) unitIds.push('v8');
  if (tagList.includes('leaders')) unitIds.push('leaders');
  if (tagList.includes('hiphop')) unitIds.push('hiphop');
  if (tagList.includes('vocal')) unitIds.push('vocal');
  if (tagList.includes('performance')) unitIds.push('performance');
  if (tagList.includes('pi-cheolin')) unitIds.push('performance');

  let memberIds = [...ALL];
  const namedMember = tagList.find((t) => ALL.includes(t));
  if (namedMember) memberIds = [namedMember];
  if (tagList.includes('pi-cheolin')) memberIds = ['dino'];
  if (tagList.includes('hiphop')) memberIds = ['scoups', 'wonwoo', 'mingyu', 'vernon'];
  if (tagList.includes('vocal')) memberIds = ['woozi', 'jeonghan', 'joshua', 'dk', 'seungkwan'];
  if (tagList.includes('performance')) memberIds = ['hoshi', 'jun', 'the8', 'dino'];
  if (tagList.includes('bss')) memberIds = ['hoshi', 'dk', 'seungkwan'];
  if (tagList.includes('hxw')) memberIds = ['hoshi', 'woozi'];
  if (tagList.includes('jxw')) memberIds = ['jeonghan', 'wonwoo'];
  if (tagList.includes('cxm')) memberIds = ['scoups', 'mingyu'];
  if (tagList.includes('dxs')) memberIds = ['dk', 'seungkwan'];
  if (tagList.includes('jxj')) memberIds = ['jeonghan', 'joshua'];
  if (tagList.includes('v8')) memberIds = ['the8', 'vernon'];
  if (tagList.includes('leaders')) memberIds = ['scoups', 'hoshi', 'woozi'];

  const releaseDate = dateOverride || album?.releaseDate || '';
  const year = releaseDate ? Number(releaseDate.slice(0, 4)) : 2021;
  const persona = tagList.includes('pi-cheolin') ? 'Pi Cheolin' : '';
  return {
    id,
    title,
    albumId,
    albumTitle: album?.title || releaseLabel || 'Digital Single',
    releaseDate,
    year,
    unitIds: [...new Set(unitIds)],
    memberIds,
    persona,
    tags: tagList,
    isTitle: Boolean(isTitle),
    featured: Boolean(isTitle) && index % 3 === 0,
    cover: coverOverride || album?.cover || '',
    duration: `${2 + (index % 3)}:${String((17 + index * 7) % 60).padStart(2, '0')}`,
    appleMusicUrl: album?.appleMusicUrl || apple(title + ' SEVENTEEN'),
    spotifyUrl: album?.spotifyUrl || spotify(title + ' SEVENTEEN'),
    note: '',
  };
});

// Add the persona special-stage cut with deliberately absent streaming links.
songs.push({
  id: 's-billiard',
  title: 'Billiard (당구)',
  albumId: 'a-picheolin-specials',
  albumTitle: 'PI CHEOLIN · Special Stage Archive',
  releaseDate: '2026-08-03',
  year: 2026,
  unitIds: ['performance'],
  memberIds: ['dino'],
  persona: 'Pi Cheolin',
  tags: ['pi-cheolin', 'special-stage', 'persona'],
  isTitle: false,
  featured: false,
  cover: '/images/albums/18369.webp',
  duration: '3:08',
  appleMusicUrl: '',
  spotifyUrl: '',
  note: 'No official streaming release indexed — the platform buttons hide automatically.',
});

const videoSeed = [
  ['v-adore-u', 'Adore U', 'Official MV', 'MV', '2015-05-29', 'a-17carat', true, 'The debut music video that started the story.'],
  ['v-very-nice', 'Very Nice', 'Official MV', 'MV', '2016-07-04', 'a-loveletter-re', true, 'The encore anthem, in its original sunshine-bright form.'],
  ['v-dwc', "Don't Wanna Cry", 'Official MV', 'MV', '2017-05-22', 'a-al1', true, 'The rain-soaked pivot that changed the group’s scale.'],
  ['v-clap', 'CLAP', 'Official MV', 'MV', '2017-11-06', 'a-teenage', false, 'A maximalist salute to the group’s own chaos.'],
  ['v-home', 'Home', 'Official MV', 'MV', '2019-01-21', 'a-youmadedawn', false, 'A warm, glassy refuge of a video.'],
  ['v-fear', 'Fear', 'Official MV', 'MV', '2019-09-16', 'a-anode', false, 'The group’s dark, orchestral turning point.'],
  ['v-left-right', 'Left & Right', 'Official MV', 'MV', '2020-06-22', 'a-hengarae', true, 'Pure serotonin, choreographed.'],
  ['v-homerun', 'HOME;RUN', 'Official MV', 'MV', '2020-10-19', 'a-semicolon', false, 'A nocturnal, big-band romp through the city.'],
  ['v-rock-with-you', 'Rock with you', 'Official MV', 'MV', '2021-10-22', 'a-attacca', true, 'Strings, fire, and a full-throttle chorus.'],
  ['v-hot', 'HOT', 'Official MV', 'MV', '2022-05-27', 'a-facetsun', true, 'The arena-sized statement of intent.'],
  ['v-super', 'Super', 'Official MV', 'MV', '2023-04-24', 'a-fml', true, 'A fist-to-the-sky anthem with a legendary dance break.'],
  ['v-god-of-music', 'God of Music', 'Official MV', 'MV', '2023-10-23', 'a-seventeenthheaven', true, 'A carnival for eight years of Carat.'],
  ['v-lmf', 'LOVE, MONEY, FAME', 'Official MV', 'MV', '2024-10-14', 'a-spillthefeels', true, 'Glossy, confident, and a little reckless.'],
  ['v-thunder', 'THUNDER', 'Official MV', 'MV', '2025-05-26', 'a-happyburstday', true, 'A tenth-anniversary explosion of sound and colour.'],
  ['v-12-oclock', "12 o’clock", 'JxJ Official MV', 'MV', '2026-10-19', 'a-dreamscape', true, 'JEONGHAN and JOSHUA in a dusty, slow-burning film.'],
  ['v-singasong', 'singasong', 'V8 Official MV', 'MV', '2026-06-29', 'a-v8', true, 'THE 8 and VERNON trade precision for pure bounce.'],
  ['v-blue', 'Blue', 'DxS Official MV', 'MV', '2026-01-12', 'a-dxs-soyagok', true, 'DK and SEUNGKWAN at their most intimate.'],
  ['v-last-night', 'Last Night', 'JxW Official MV', 'MV', '2024-06-17', 'a-this-man', false, 'A late-night noir in two voices.'],
  ['v-96ers', '96ers', 'HxW Official MV', 'MV', '2025-03-10', 'a-beam', false, 'HOSHI and WOOZI in the engine room.'],
  ['v-fighting', 'Fighting', 'BSS Official MV', 'MV', '2023-02-06', 'a-secondwind', true, 'The office-worker anthem that refuses to sit down.'],
  ['v-543', '5, 4, 3 (Pretty woman)', 'CxM Official MV', 'MV', '2025-09-29', 'a-hypevibes', false, 'S.COUPS and MINGYU in full swagger.'],
  ['v-nolabose', '놀아보세 (Party Rock Rock)', 'Pi Cheolin Official MV', 'MV', '2026-08-03', 'a-gilboard', true, 'DINO’s alter ego takes the wheel.'],
  ['v-dwc-practice', "Don't Wanna Cry", 'Dance Practice', 'Practice', '2017-06-02', 'a-al1', false, 'The formation that became a benchmark.'],
  ['v-hot-practice', 'HOT', 'Dance Practice', 'Practice', '2022-06-08', 'a-facetsun', false, 'Full-cam precision, no stage lighting to hide behind.'],
  ['v-super-practice', 'Super', 'Dance Practice', 'Practice', '2023-05-02', 'a-fml', true, 'The dance break, stripped to its mechanics.'],
  ['v-gom-practice', 'God of Music', 'Dance Practice', 'Practice', '2023-11-01', 'a-seventeenthheaven', false, 'A rare look at the group’s relaxed groove.'],
  ['v-12-practice', "12 o’clock", 'Dance Practice', 'Practice', '2026-10-27', 'a-dreamscape', false, 'JxJ’s choreography, close and unhurried.'],
  ['v-thunder-mcd', 'THUNDER', 'M Countdown Stage', 'Stage', '2025-05-29', 'a-happyburstday', false, 'The comeback stage, all thunder and no filler.'],
  ['v-lmf-inkigayo', 'LOVE, MONEY, FAME', 'Inkigayo Stage', 'Stage', '2024-10-20', 'a-spillthefeels', false, 'A polished, playful music-show cut.'],
  ['v-mama-2024', 'LOVE, MONEY, FAME + Ash', 'MAMA 2024 Performance', 'Stage', '2024-11-23', 'a-spillthefeels', true, 'The award-show set that turned the arena into a club.'],
  ['v-nolabose-mcd', '놀아보세 + Love Sick', 'M Countdown Stage', 'Stage', '2026-08-06', 'a-gilboard', false, 'Pi Cheolin’s official music-show debut.'],
  ['v-follow-seoul', 'FOLLOW · Seoul', 'Concert Film', 'Concert', '2024-01-13', '', true, 'The Seoul encore, captured from the crowd to the rafters.'],
  ['v-right-here', 'RIGHT HERE · World Tour', 'Concert Film', 'Concert', '2024-10-12', '', false, 'A world tour in fragments: lights, sweat, and 13 silhouettes.'],
  ['v-caratland-2025', 'CARATLAND 2025', 'Fan Meeting', 'Concert', '2025-03-21', '', false, 'The annual fan-meeting weekend, equal parts chaos and devotion.'],
  ['v-glastonbury', 'Glastonbury 2024', 'Festival Stage', 'Stage', '2024-06-28', '', true, 'SEVENTEEN on the Pyramid Stage — a historic UK festival debut.'],
  ['v-ttt-behind', 'TTT · Behind the Chaos', 'GOING SEVENTEEN', 'Behind', '2024-01-10', '', false, 'The making of the fan-favourite TTT episodes.'],
  ['v-nana-tour-behind', 'NANA TOUR · Behind', 'Travel Special', 'Behind', '2024-03-01', '', false, 'Passports, chaos, and a very tired production team.'],
];

const videos = videoSeed.map(([id, title, subtitle, type, date, albumId, featured, description], i) => {
  const album = albumId ? albumMap[albumId] : null;
  let memberIds = [...ALL];
  if (albumId === 'a-dreamscape') memberIds = ['jeonghan', 'joshua'];
  if (albumId === 'a-v8') memberIds = ['the8', 'vernon'];
  if (albumId === 'a-dxs-soyagok') memberIds = ['dk', 'seungkwan'];
  if (albumId === 'a-this-man') memberIds = ['jeonghan', 'wonwoo'];
  if (albumId === 'a-beam') memberIds = ['hoshi', 'woozi'];
  if (albumId === 'a-hypevibes') memberIds = ['scoups', 'mingyu'];
  if (albumId === 'a-gilboard') memberIds = ['dino'];
  if (albumId === 'a-teleparty' || albumId === 'a-secondwind' || albumId === 'a-justdoit') memberIds = ['hoshi', 'dk', 'seungkwan'];
  if (id.includes('glastonbury')) memberIds = [...ALL];
  const unitIds = [];
  if (albumId === 'a-dreamscape') unitIds.push('jxj');
  if (albumId === 'a-v8') unitIds.push('v8');
  if (albumId === 'a-dxs-soyagok') unitIds.push('dks');
  if (albumId === 'a-this-man') unitIds.push('jxw');
  if (albumId === 'a-beam') unitIds.push('hxw');
  if (albumId === 'a-hypevibes') unitIds.push('cxm');
  if (albumId === 'a-gilboard') unitIds.push('performance');
  if (albumId === 'a-teleparty' || albumId === 'a-secondwind' || albumId === 'a-justdoit') unitIds.push('bss');
  const query = `SEVENTEEN ${title} ${subtitle}`;
  return {
    id,
    title,
    subtitle,
    type,
    year: Number(date.slice(0, 4)),
    date,
    albumId,
    memberIds,
    unitIds,
    description,
    tags: [type.toLowerCase().replace(' ', '-'), ...(featured ? ['featured'] : [])],
    duration: type === 'Concert' ? '1:48:00' : `${Math.floor(3 + (i % 4))}:${String((i * 11) % 60).padStart(2, '0')}`,
    youtubeUrl: yt(query),
    bilibiliUrl: bili(query),
    featured: Boolean(featured),
    cover: album?.cover || (memberIds.length === 1 ? members.find((m) => m.id === memberIds[0])?.portrait : '') || '',
    accent: album?.accent || ['#D9C3C0', '#B9C6D8', '#D8C7A8'][i % 3],
  };
});

const varietySeed = [
  ['gose-2017', 'GOING SEVENTEEN 2017', 'GOING SEVENTEEN', 2017, 'S01', 'The experimental first season: dorm games, missions and a group still figuring out its own format.', ['Origins', 'Missions']],
  ['gose-2018', 'GOING SEVENTEEN 2018', 'GOING SEVENTEEN', 2018, 'S02', 'The show finds its feet with role-plays, team battles and the first signs of the GoSe engine.', ['Role-play', 'Team battle']],
  ['gose-2019', 'GOING SEVENTEEN 2019', 'GOING SEVENTEEN', 2019, 'S03', 'A year of oddball concepts and increasingly unhinged group chemistry.', ['Oddball', 'Missions']],
  ['gose-2020', 'GOING SEVENTEEN 2020', 'GOING SEVENTEEN', 2020, 'S04', 'The lockdown-era comfort watch. Don’t Lie and Bad Clue become instant archive classics.', ['Don’t Lie', 'Bad Clue', 'TTT']],
  ['gose-2021', 'GOING SEVENTEEN 2021', 'GOING SEVENTEEN', 2021, 'S05', 'TTT, Logic Night and EGO — the season that turned the show into a weekly institution.', ['TTT', 'Logic Night', 'EGO']],
  ['gose-2022', 'GOING SEVENTEEN 2022', 'GOING SEVENTEEN', 2022, 'S06', 'Going Company, Don’t Lie and a legendary TTT weekend. Peak chaotic-ensemble television.', ['Don’t Lie', 'Going Company', 'TTT']],
  ['gose-2023', 'GOING SEVENTEEN 2023', 'GOING SEVENTEEN', 2023, 'S07', 'Bigger sets, stranger premises, and a group increasingly willing to commit to the bit.', ['TTT', 'Don’t Lie', 'Logic Night']],
  ['gose-2024', 'GOING SEVENTEEN 2024', 'GOING SEVENTEEN', 2024, 'S08', 'A victory-lap season with fan-service concepts and the return of the show’s greatest hits.', ['TTT', 'Logic Night', 'Don’t Lie']],
  ['gose-2025', 'GOING SEVENTEEN 2025', 'GOING SEVENTEEN', 2025, 'S09', 'The tenth-anniversary season: nostalgia, new games, and the group at its most comfortable.', ['TTT', 'Logic Night', '10th anniversary']],
  ['gose-2026', 'GOING SEVENTEEN 2026', 'GOING SEVENTEEN', 2026, 'S10', 'The current season — new episodes, the same beautiful lack of impulse control.', ['TTT', 'Logic Night', 'Don’t Lie', 'Ongoing']],
  ['early-17tv', '17 TV', 'Originals', 2013, 'Pre-debut', 'The pre-debut livestream era: thirteen trainees, one small room, and an audience that grew in real time.', ['Pre-debut', 'Livestream']],
  ['early-debut-battle', '出道大作战', 'Originals', 2015, 'Special', 'The debut survival project that introduced each member and ended with the promise of 2015.', ['Debut', 'Survival']],
  ['early-youth-yeon', '十三少年漂流记 · 丽水篇', 'Originals', 2016, 'S01', 'A young group, a coastal town, and the first taste of travel-variety freedom.', ['Travel', 'Early years']],
  ['early-youth-japan', '十三少年漂流记 · 日本篇', 'Originals', 2016, 'S02', 'The Japan chapter: trains, food, and thirteen boys trying to organise themselves.', ['Travel', 'Japan']],
  ['svt-club', 'SVT Club', 'Originals', 2018, 'S01', 'A short-form club concept where the members pitch, produce and perform their own ideas.', ['Concept', 'Self-produced']],
  ['soop-1', 'In the SOOP 1', 'Travel', 2021, 'S01', 'A quiet house in the woods, no missions, and the rare luxury of doing nothing together.', ['Healing', 'Forest']],
  ['soop-2', 'In the SOOP 2', 'Travel', 2023, 'S02', 'The sequel trades none of the calm for a little more chaos in the kitchen.', ['Healing', 'Forest']],
  ['nana-tour', 'NANA TOUR', 'Travel', 2024, 'S01', 'A chaotic package tour through Italy, led by a suspiciously confident Na PD.', ['Travel', 'Italy', 'Na PD']],
  ['nana-bnb', 'NANA bnb', 'Travel', 2025, 'S01', 'The follow-up staycation: cooking, cleaning, and negotiated chores.', ['Travel', 'Guest house', 'Na PD']],
  ['svt-record', 'SVT RECORD', 'Member Shows', 2021, 'Ongoing', 'The members’ self-shot, self-edited video diary — the archive’s most intimate camera.', ['Self-cam', 'Diary']],
  ['inside-svt', 'INSIDE SEVENTEEN', 'Member Shows', 2019, 'Ongoing', 'Behind-the-scenes cuts from comebacks, tours and the in-between hours.', ['Behind', 'Comeback']],
  ['member-devil-plan', 'SEUNGKWAN · The Devil’s Plan', 'Member Shows', 2024, 'External', 'SEUNGKWAN enters a high-stakes social strategy game — and proves the variety brain is real.', ['Seungkwan', 'External', 'Game show']],
  ['member-killing-voice', 'HOSHI · Killing Voice', 'Member Shows', 2024, 'External', 'A rapid-fire vocal run through the group’s catalogue, with HOSHI in his element.', ['Hoshi', 'External', 'Music']],
  ['member-no-prepare', 'DINO · No Prepare', 'Member Shows', 2024, 'External', 'DINO submits to Lee Young-ji’s unscripted interview format. Chaos, naturally, ensues.', ['Dino', 'External', 'Interview']],
  ['member-mask', 'DK · King of Mask Singer', 'Member Shows', 2023, 'External', 'DK behind the mask: a reminder of just how much voice is under the group’s arrangements.', ['DK', 'External', 'Vocal']],
];

const variety = varietySeed.map(([id, title, category, year, season, description, tags], i) => {
  let memberIds = [...ALL];
  if (id === 'member-devil-plan') memberIds = ['seungkwan'];
  if (id === 'member-killing-voice') memberIds = ['hoshi'];
  if (id === 'member-no-prepare') memberIds = ['dino'];
  if (id === 'member-mask') memberIds = ['dk'];
  const query = `SEVENTEEN ${title} 中字`;
  return {
    id,
    title,
    category,
    year,
    season,
    episode: '',
    description,
    tags,
    memberIds,
    unitIds: [],
    youtubeUrl: yt(`SEVENTEEN ${title}`),
    bilibiliUrl: bili(`SEVENTEEN ${title} 中字`),
    thumbnail: '',
    accent: ['#D8C0BE', '#B8C4D6', '#D8C9AC', '#BFCBC0'][i % 4],
    featured: ['gose-2024', 'gose-2025', 'nana-tour', 'soop-1', 'svt-record'].includes(id),
  };
});

const miniteen = [
  {
    id: 'choitcherry', name: 'CHOITCHERRY', memberId: 'scoups', animal: 'rabbit', motif: 'Cherry tail',
    color: '#C94F55', blush: '#F2A6A4', bg: '#FBEDEC',
    description: 'A strong rabbit with a cherry-shaped tail who is secretly very shy. His favourite activity is rolling around on the bed all day.',
    personality: ['Strong but shy', 'Bed rot enthusiast', 'Cherry-tailed'],
  },
  {
    id: 'jjongtoram', name: 'JJONGTORAM', memberId: 'jeonghan', animal: 'rabbit', motif: 'Acorn',
    color: '#B98A6A', blush: '#F2C9B5', bg: '#FBF3E9',
    description: 'A rabbit who has elevated relaxation into an art form. JJONGTORAM is unbothered, unhurried, and always three steps ahead.',
    personality: ['Relaxed', 'Quietly clever', 'Acorn-coded'],
  },
  {
    id: 'shuasumi', name: 'SHUASUMI', memberId: 'joshua', animal: 'deer', motif: 'Scottish forest',
    color: '#B98C6E', blush: '#EAC4AE', bg: '#FAF2E8',
    description: 'A gentle deer from a Scottish forest. SHUASUMI is polite, warm, and has a soft spot for steak and good manners.',
    personality: ['Gentle', 'Polite', 'Forest-raised'],
  },
  {
    id: 'ocl', name: 'O.C.L', memberId: 'jun', animal: 'cat-trio', motif: 'Open · Close · Lock',
    color: '#6E7F95', blush: '#B9C6D9', bg: '#EFF3F8',
    description: 'Three cats named Open, Close and Lock. A pun on Jun’s surname, which sounds like the Korean word for door — three ways in, one soft landing.',
    personality: ['Three in one', 'Door motif', 'Cat person'],
  },
  {
    id: 'tamtam', name: 'TAMTAM', memberId: 'hoshi', animal: 'tiger', motif: 'Rock & tteokbokki',
    color: '#E17B32', blush: '#F5B57F', bg: '#FDF1E4',
    description: 'A tiger whose MBTI is, allegedly, ROCK. TAMTAM loves tteokbokki, loud guitars and being the centre of the mosh pit.',
    personality: ['Rock star', 'Tteokbokki fan', 'Tiger energy'],
  },
  {
    id: 'foxdungee', name: 'FOXDUNGEE', memberId: 'wonwoo', animal: 'fox', motif: 'Hidden tail',
    color: '#7D6A5D', blush: '#C9B39F', bg: '#F4EFE9',
    description: 'A cool fox who keeps surprises in his tail. FOXDUNGEE looks unimpressed, but is paying attention to absolutely everything.',
    personality: ['Cool exterior', 'Secretly soft', 'Observant'],
  },
  {
    id: 'ppyopuli', name: 'PPYOPULI', memberId: 'woozi', animal: 'sprout', motif: 'Studio rice',
    color: '#8E9B5A', blush: '#C8D49A', bg: '#F4F6E8',
    description: 'A tiny rice-grain sprout who grows songs in the studio. PPYOPULI is small, precise, and never far from a keyboard.',
    personality: ['Tiny producer', 'Studio dweller', 'Precise'],
  },
  {
    id: 'doa', name: 'DOA', memberId: 'dk', animal: 'puppy', motif: 'Big voice',
    color: '#B98A57', blush: '#EAC49A', bg: '#FBF2E4',
    description: 'A huggable puppy with a stadium-sized voice. DOA is the first to greet you and the last to stop singing.',
    personality: ['Huggable', 'Big voice', 'Friendly'],
  },
  {
    id: 'kimja', name: 'KIMJA', memberId: 'mingyu', animal: 'potato', motif: 'Reliable spud',
    color: '#B98850', blush: '#E4BE8F', bg: '#FAF0E1',
    description: 'A laid-back potato who somehow cooks, fixes and carries everything. KIMJA is the reliable hyung of the MINITEEN house.',
    personality: ['Reliable', 'Home chef', 'Giant softie'],
  },
  {
    id: 'thepalee', name: 'THEpalee', memberId: 'the8', animal: 'fairy', motif: 'Star wand',
    color: '#9A83B4', blush: '#CDBBDF', bg: '#F6F0FA',
    description: 'A whimsical fairy who collects art, quiet moments and the occasional very loud idea. THEpalee moves at their own tempo.',
    personality: ['Artistic', 'Whimsical', 'Own tempo'],
  },
  {
    id: 'bboogyuli', name: 'BBOOGYULI', memberId: 'seungkwan', animal: 'tangerine', motif: 'Jeju citrus',
    color: '#E28B32', blush: '#F5BC7E', bg: '#FDF2E2',
    description: 'A cuddly tangerine who wants to do everything with you. BBOOGYULI is loud, loyal, and impossible to leave behind.',
    personality: ['Clingy', 'Loyal', 'Jeju-born'],
  },
  {
    id: 'nonver', name: 'NONVER', memberId: 'vernon', animal: 'cat', motif: 'Soul frequency',
    color: '#6D7A7A', blush: '#B5C1BF', bg: '#EFF4F2',
    description: 'A seemingly indifferent cat who understands everything with his soul. NONVER does not explain the joke. He simply is the joke.',
    personality: ['Deadpan', 'Soulful', 'Offbeat'],
  },
  {
    id: 'chandalee', name: 'CHANDALEE', memberId: 'dino', animal: 'otter', motif: 'Fun kingdom',
    color: '#C46A68', blush: '#E7A7A0', bg: '#FBEFED',
    description: 'A confident otter who rules the kingdom of fun. CHANDALEE is the youngest, the loudest, and the first on the dance floor.',
    personality: ['Confident', 'Playful', 'Maknae energy'],
  },
];

const miniteenWithLinks = miniteen.map((m) => ({
  ...m,
  weverseUrl: 'https://shop.weverse.io/en/shop/USD/artists/7',
  memberName: members.find((x) => x.id === m.memberId)?.stageName || '',
}));

const merch = [
  ['m-lightstick-1', 'Official Light Stick Ver. 1', 'Lightstick', 2016, 'First generation', 'The original Carat Bong — a diamond-shaped beginning.', ['Lightstick', 'Gen 1', 'Vintage'], '#D9C9B8'],
  ['m-lightstick-2', 'Official Light Stick Ver. 2', 'Lightstick', 2019, 'Second generation', 'A refined silhouette and brighter rose-quartz glow.', ['Lightstick', 'Gen 2'], '#F0BFBE'],
  ['m-lightstick-3', 'Official Light Stick Ver. 3', 'Lightstick', 2023, 'Third generation', 'The current Carat Bong: a full-spectrum diamond light with wireless control.', ['Lightstick', 'Gen 3', 'Current'], '#B7C8E2'],
  ['m-sg-2026', "2026 Season's Greetings", "Season's Greetings", 2025, '2026 edition', 'A year-long desk calendar, diary and member set for the next chapter.', ['Calendar', '2026', 'Annual'], '#D9D2C4'],
  ['m-sg-2025', "2025 Season's Greetings", "Season's Greetings", 2024, '2025 edition', 'The tenth-anniversary year, packaged as a keepsake.', ['Calendar', '2025', 'Anniversary'], '#C9D4DE'],
  ['m-sg-2024', "2024 Season's Greetings", "Season's Greetings", 2023, '2024 edition', 'A soft, cinematic calendar set from the FML era.', ['Calendar', '2024', 'Annual'], '#E2CDC3'],
  ['m-birthday-box', 'Birthday Box · 2025–26', 'Birthday', 2025, 'Member birthday series', 'The rotating birthday box line: a small, collectible tribute for each member’s day.', ['Birthday', 'Collectible', 'OT13'], '#E8C9CF'],
  ['m-artist-made', 'Artist-Made Collection', 'Birthday', 2024, 'Member-designed', 'Objects designed by the members themselves — part merch, part self-portrait.', ['Artist-made', 'Design', 'Limited'], '#CDD6C1'],
  ['m-follow-merch', 'FOLLOW Tour Merch', 'Tour', 2023, 'FOLLOW', 'The touring capsule for the FOLLOW era: apparel, charms and stadium essentials.', ['Tour', 'FOLLOW', 'Apparel'], '#AEB9C9'],
  ['m-right-here-merch', 'RIGHT HERE Tour Merch', 'Tour', 2024, 'RIGHT HERE', 'The world-tour collection, built around the right-here-now palette.', ['Tour', 'World tour', 'Apparel'], '#D6B5A9'],
  ['m-caratland-2025', 'CARATLAND 2025 Merch', 'Caratland', 2025, '2025 fan meeting', 'The annual fan-meeting capsule — bright, playful and made for the crowd.', ['Caratland', 'Fan meeting', 'Limited'], '#F0CFAE'],
  ['m-caratland-2026', 'CARATLAND 2026 Merch', 'Caratland', 2026, '2026 fan meeting', 'A new fan-meeting year, a new set of keepsakes.', ['Caratland', 'Fan meeting', '2026'], '#C9D8E9'],
  ['m-miniteen-plush', 'MINITEEN Plush Collection', 'Collaboration', 2025, 'MINITEEN', 'The official character plush line: thirteen small companions, one very large shelf.', ['MINITEEN', 'Plush', 'Characters'], '#F2D9C4'],
  ['m-miniteen-popup', 'MINITEEN Winter Pop-up', 'Collaboration', 2026, 'Winter snow edition', 'The winter pop-up capsule: snow-themed characters, stationery and photoism frames.', ['MINITEEN', 'Pop-up', 'Winter'], '#D5E2EA'],
  ['m-spill-merch', 'SPILL THE FEELS Official Merch', 'Tour', 2024, 'SPILL THE FEELS', 'The comeback capsule for the Spill the Feels era.', ['Comeback', 'Apparel', '2024'], '#E9B877'],
  ['m-hbd-merch', 'HAPPY BURSTDAY 10th Anniversary', 'Anniversary', 2025, '10th anniversary', 'A decade of SEVENTEEN, collected in one anniversary capsule.', ['10th anniversary', 'Limited', '2025'], '#D5D1C8'],
  ['m-17righthere-merch', '17 IS RIGHT HERE Best Album Merch', 'Anniversary', 2024, 'Best album', 'A best-of-era capsule for the songs that built the archive.', ['Best album', 'Apparel', '2024'], '#B5C2CE'],
  ['m-picheolin', 'Pi Cheolin · 吉BOARD Merch', 'Collaboration', 2026, 'Pi Cheolin', 'The BOMG takeover, in cassette tapes, tees and very serious 1990s typography.', ['Pi Cheolin', 'Dino', '2026'], '#D9A45B'],
];

const merchData = merch.map(([id, title, category, year, edition, description, tags, accent], i) => ({
  id,
  title,
  category,
  year,
  edition,
  description,
  tags,
  accent,
  shopUrl: weverseShop,
  noticeUrl: weverseNotice,
  featured: i < 4 || id === 'm-miniteen-plush' || id === 'm-picheolin',
}));

const site = {
  title: 'SEVENTEEN ARCHIVE',
  subtitle: 'SEVENTEEN 全生态档案库',
  description:
    'A living, data-driven archive of SEVENTEEN — thirteen members, three fixed teams and every special unit in between. Music, stages, variety, MINITEEN and the objects that hold a decade together.',
  edition: 'Vol. 11 · December 2026',
  debutDate: '2015-05-26',
  memberCount: 13,
  links: {
    youtube: 'https://www.youtube.com/channel/UCfkXDY7vwkcJ8ddFGz8KusA',
    bilibiliOfficial: 'https://space.bilibili.com/692206640',
    bilibiliSubs: 'https://space.bilibili.com/218438615',
    weverse: 'https://weverse.io/seventeen',
    weverseShop,
    pledisGallery: 'https://www.pledis.co.kr/en/artist/detail/seventeen/gallery/',
    instagram: 'https://www.instagram.com/saythename_17',
    x: 'https://x.com/pledis_17',
  },
};

fs.writeFileSync(path.join(OUT, 'members.json'), JSON.stringify(members, null, 2) + '\n');
fs.writeFileSync(path.join(OUT, 'units.json'), JSON.stringify(units, null, 2) + '\n');
fs.writeFileSync(path.join(OUT, 'music.json'), JSON.stringify({ albums, songs }, null, 2) + '\n');
fs.writeFileSync(path.join(OUT, 'videos.json'), JSON.stringify(videos, null, 2) + '\n');
fs.writeFileSync(path.join(OUT, 'variety.json'), JSON.stringify(variety, null, 2) + '\n');
fs.writeFileSync(path.join(OUT, 'miniteen.json'), JSON.stringify(miniteenWithLinks, null, 2) + '\n');
fs.writeFileSync(path.join(OUT, 'merch.json'), JSON.stringify(merchData, null, 2) + '\n');
fs.writeFileSync(path.join(OUT, 'site.json'), JSON.stringify(site, null, 2) + '\n');

console.log('Wrote data:', {
  members: members.length,
  units: units.length,
  albums: albums.length,
  songs: songs.length,
  videos: videos.length,
  variety: variety.length,
  miniteen: miniteenWithLinks.length,
  merch: merchData.length,
});
