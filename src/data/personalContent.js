/**
 * ============================================================================
 * PERSONAL CONTENT & EDITABLE COPY — "THE THINGS WE KEPT"
 * ============================================================================
 * All personal names, dates, passcode, chapter stories, letter paragraphs,
 * song details, voucher text, and photo booth labels live in this single file
 * so they are easy to find and edit in one place.
 */

export const SITE_INFO = {
  title: 'THE THINGS WE KEPT',
  tagline: 'A few things from our first year',
  recipientName: 'Maliha',
  recipientPetName: 'Boka',
  playfulNickname: 'Khanedojjal',
  dateRange: 'Dec 11, 2025 — Dec 11, 2026',
  anniversaryDate: 'Dec 11, 2026',
  anniversaryLongDate: 'December 11, 2026',
  // 8-digit unlock code (DDMMYYYY — Dec 11, 2025)
  passcode: '11122025',
};

export const GATE_COPY = {
  kicker: SITE_INFO.anniversaryDate,
  title: `Flowers for ${SITE_INFO.recipientName}`,
  actionHint: 'Tap to open',
  dedicationTitle: `For ${SITE_INFO.recipientName}`,
  dedicationSubtitle: 'our first day',
  promptDefault: 'Enter our date to unlock',
  promptError: 'Try the day we started (DDMMYYYY)',
};

export const HERO_COPY = {
  dateline: `${SITE_INFO.dateRange} · For ${SITE_INFO.recipientName}`,
  titleLines: ['THE THINGS', 'WE KEPT'],
  subtitle: 'Little things from this past year that I never wanted to lose.',
  introParagraph:
    "I put this together because I kept coming back to the same things: the sunflower you gave me, the lotus card you made for my birthday, two raccoons from MR. DIY, the painting we did together, and that Friday at Brutown. Nothing fancy—just a quiet place to keep them.",
  primaryAction: 'Read the chapters',
  secondaryAction: 'Open the letter',
  tableDefaultHint: 'Tap anything on the table to jump to its story',
  raccoonPeekNote: 'still raccoons, not frogs.',
};

export const CHAPTERS = [
  {
    id: 'before-it-was-us',
    title: 'Before it was us',
    shortLabel: 'Orientation',
    dateLabel: 'Before Dec 11, 2025',
    accent: 'sage',
    motif: 'lily',
    entries: [
      {
        id: 'early-days-photo',
        title: 'Orientation day at Daffodil Polytechnic',
        image: '/assets/personal/early-days-photo-as-described-by-user.jpg',
        width: 1051,
        height: 1496,
        alt: 'Orientation day photograph of Maliha and Faysal at Daffodil Polytechnic Institute.',
        caption: 'Orientation day at Daffodil Polytechnic.',
        paragraphs: [
          'This was orientation day at Daffodil Polytechnic, before we were together. Looking at it now, it feels like a lifetime ago—and you looked great, as always.',
        ],
        note: 'On December 11, 2025, at Nayori by Dhanmondi Lake, we finally started.',
      },
    ],
    discovery: {
      id: 'discovery-after-class',
      buttonLabel: 'A small note from after class',
      closeLabel: 'Hide note',
      title: 'After classes',
      text: 'Fried chicken after class. Saying the exact same line at the exact same second ("copycat"). Calling each other Boka, our "most bestest" moments, and you laughing every time I call you Khanedojjal.',
    },
  },
  {
    id: 'things-you-made-for-me',
    title: 'The things you made for me',
    shortLabel: 'Keepsakes',
    dateLabel: 'Sept 28 & beyond',
    accent: 'sunflower',
    motif: 'sunflower',
    entries: [
      {
        id: 'preserved-sunflower',
        title: 'The sunflower',
        image: '/assets/personal/preserved-sunflower.webp',
        width: 941,
        height: 1672,
        alt: 'The yellow sunflower you gave me, preserved inside clear resin.',
        caption: 'Kept before it could fade.',
        materialLabel: 'In clear resin',
        paragraphs: [
          "You were the first girl who ever gave me a flower. I didn't want it to dry up and disappear, so I tried to preserve it in resin. A little dramatic, maybe—I just really wanted to keep something from you.",
        ],
      },
      {
        id: 'lotus-popup-card',
        title: 'The lotus card',
        image: '/assets/personal/lotus-popup-card.jpg',
        width: 1086,
        height: 1448,
        alt: 'Handmade popup card with pink lotuses, green lily pads, dragonflies, and 28th Sept written on a leaf.',
        caption: 'Made by hand for September 28.',
        materialLabel: 'September 28',
        paragraphs: [
          'You made this for my birthday on September 28. I still love the little pond inside—the pink lotuses, the lily pads, the dragonflies, and my birthday written on a leaf.',
        ],
      },
      {
        id: 'certificate-of-appreciation',
        title: 'Certificate of Appreciation',
        image: '/assets/personal/certificate-of-appreciation.jpg',
        width: 2048,
        height: 1446,
        alt: 'Your handmade Certificate of Appreciation for Faysal, preserved in full.',
        caption: 'Kept just as you made it. Tap to zoom in.',
        paragraphs: [
          'You made me an actual Certificate of Appreciation. I still go back and read what you wrote on it, especially the line about the ocean and the shoreline.',
        ],
      },
      {
        id: 'birthday-bag',
        title: 'The bag & other gifts',
        image: '/assets/personal/birthday-bag-detail.jpg',
        width: 1086,
        height: 1448,
        alt: 'Detail of the olive canvas bag you gifted after remembering I wanted one.',
        caption: 'You remembered I wanted one.',
        paragraphs: [
          "I'd wanted this bag for ages, and you remembered. Along with the origami, the keychain, the socks, and the scented candle, it's how much thought you put into them that stays with me.",
        ],
      },
      {
        id: 'black-cat-keychain',
        title: 'Handmade black-cat keychain',
        image: '/assets/personal/handmade-black-cat-keychain.jpg',
        width: 1086,
        height: 1448,
        alt: 'A handmade black-cat keychain resting on yellow and green paper leaves.',
        caption: 'Made by hand.',
        paragraphs: ['The black-cat keychain you made by hand.'],
      },
      {
        id: 'paper-flower-bouquet',
        title: 'Paper-flower bouquet',
        image: '/assets/personal/paper-flower-bouquet.jpg',
        width: 1086,
        height: 1448,
        alt: 'Handmade origami paper-flower bouquet in front of our Starry Night painting.',
        caption: 'Paper flowers in front of Starry Night.',
        paragraphs: ['Origami flowers you folded yourself.'],
      },
    ],
  },
  {
    id: 'fyodor-and-midori',
    title: 'Fyodor & Midori',
    shortLabel: 'MR. DIY',
    dateLabel: 'After class · MR. DIY',
    accent: 'sage',
    motif: 'dragonfly',
    entries: [
      {
        id: 'fyodor-and-midori-entry',
        title: 'Two raccoons from MR. DIY',
        image: '/assets/personal/fyodor-and-midori-keyholders.jpeg',
        width: 640,
        height: 640,
        alt: 'Fyodor and Midori, two matching teal plush keyholders held side by side.',
        caption: 'Fyodor (mine) and Midori (yours).',
        paragraphs: [
          'We stopped by MR. DIY after class, right beside your place. You wanted to get matching ones, and I insisted on taking the second one. Now they even have names.',
        ],
        identities: [
          { name: 'Fyodor', note: 'mine' },
          { name: 'Midori', note: 'yours' },
        ],
      },
    ],
    discovery: {
      id: 'discovery-raccoons',
      buttonLabel: 'Look closer at the photo',
      closeLabel: 'Hide note',
      title: 'For the record',
      text: 'Same round faces, same teal fluff—definitely raccoons, not frogs.',
    },
  },
  {
    id: 'things-we-made',
    title: 'Things we made (and attempted)',
    shortLabel: 'Studio',
    dateLabel: 'Paint, clay & paper',
    accent: 'starry',
    motif: 'tulip',
    entries: [
      {
        id: 'starry-night',
        title: 'Starry Night & play-dough',
        image: '/assets/personal/starry-night-painting.jpg',
        width: 1437,
        height: 1095,
        alt: 'The Starry Night painting we painted together.',
        caption: 'Painted together.',
        paragraphs: [
          'We painted Starry Night together, and tried making things out of play-dough too. Your pink octopus actually turned out cute. Mine is better left unexplained.',
        ],
      },
      {
        id: 'playdough-figures',
        title: 'The play-dough date',
        image: '/assets/personal/playdough-figures.jpg',
        width: 1086,
        height: 1448,
        alt: 'Your pink play-dough octopus beside my purple figure on paper.',
        caption: 'Your pink octopus next to whatever mine is.',
        paragraphs: [],
      },
      {
        id: 'college-creations',
        title: 'Class projects & anchoring',
        paragraphs: [
          'Our Python Mario game was put together in a rush, with GPA points for coins and our teacher as the final boss. Somehow we presented the whole thing without breaking down laughing.',
          'Somewhere in between, we also pulled off an English poster presentation and anchored college events together.',
        ],
      },
    ],
  },
  {
    id: 'that-friday-at-brutown',
    title: 'That Friday at Brutown',
    shortLabel: 'Brutown',
    dateLabel: 'Eid · Shantinagar',
    accent: 'rose',
    motif: 'lotus',
    entries: [
      {
        id: 'eid-day-photo',
        title: 'Matching red & Brutown',
        image: '/assets/personal/eid-day-photo.webp',
        width: 1254,
        height: 1254,
        alt: 'Faysal and Maliha on Eid day in matching red outfits.',
        caption: 'Eid day in matching red.',
        materialLabel: 'Shantinagar · Eid afternoon',
        paragraphs: [
          "I was late—Friday traffic didn't do me any favors. We both wore red, and I brought you white lilies. You ordered tiramisu for me because you knew I liked it, and got a blueberry shake for yourself. We sat near your home and just talked. You told me later how nice that day felt, and I remember it the exact same way.",
        ],
      },
    ],
  },
  {
    id: 'still-on-our-list',
    title: 'Still on our list',
    shortLabel: 'Ahead',
    dateLabel: 'Dec 11, 2026 & ahead',
    accent: 'terracotta',
    motif: 'sunflower',
    entries: [
      {
        id: 'still-on-our-list-entry',
        title: 'No rush',
        paragraphs: [
          "More food spots to try. More afternoons when our schedules line up. Making something else with our hands, and that Crunch Labs space selfie whenever our turn actually comes. None of it needs a deadline—I'm just glad there's still a lot we haven't done yet.",
        ],
      },
    ],
  },
];

export const TABLE_KEEPSAKES = [
  {
    id: 'sunflower',
    chapterId: 'things-you-made-for-me',
    label: 'The first flower',
    subtitle: 'Preserved in resin',
    image: '/assets/personal/preserved-sunflower.webp',
    alt: 'Preserved sunflower under clear resin',
  },
  {
    id: 'lotus',
    chapterId: 'things-you-made-for-me',
    label: 'Sept 28 lotus card',
    subtitle: 'Made for my birthday',
    image: '/assets/personal/lotus-popup-card.jpg',
    alt: 'Handmade lotus popup card',
  },
  {
    id: 'starry',
    chapterId: 'things-we-made',
    label: 'Starry Night',
    subtitle: 'Painted together',
    image: '/assets/personal/starry-night-painting.jpg',
    alt: 'Starry Night painting we painted together',
  },
  {
    id: 'raccoons',
    chapterId: 'fyodor-and-midori',
    label: 'Fyodor & Midori',
    subtitle: 'After class · MR. DIY',
    image: '/assets/personal/fyodor-and-midori-keyholders.jpeg',
    alt: 'Fyodor and Midori matching keyholders',
  },
  {
    id: 'envelope',
    chapterId: 'correspondence-room',
    label: `For ${SITE_INFO.recipientPetName} · Dec 11`,
    subtitle: 'Letter',
    isEnvelope: true,
    alt: `Folded envelope for ${SITE_INFO.recipientPetName}`,
  },
];

export const GUIDED_BOOK_COPY = {
  closingNote:
    "I left the rest of the pages blank. Whenever you're ready, my letter is waiting.",
  closingAction: 'Go to the Letter →',
  lilyTag: 'WHITE LILY · ON YOUR DESK',
  lilyTitles: [
    'Give the lily some water',
    'A little more water…',
    'Almost there…',
    'In full bloom.',
  ],
  lilyCanPrompt: 'pour water',
  lilyCanDone: 'bloomed',
};

export const LETTER_CONTENT = {
  dateline: SITE_INFO.anniversaryLongDate,
  recipientLabel: `For ${SITE_INFO.recipientPetName}`,
  envelopeExcerpt: 'One year of our small, ordinary things.',
  title: 'To the one who made ordinary things worth keeping,',
  paragraphs: [
    "A whole year. I don't quite know what to do with that thought. December 11, 2025. I remember that day so clearly. We shared our first kiss at Nayori. I don't think I could have imagined then how much of my life would eventually become intertwined with yours. I didn't know what the next twelve months would look like or how many little things I would end up associating with you. I just knew that something had begun.",
    'Here we are, a year later.',
    "I've been trying to think of what to write to you. There are so many things I want to say and somehow, none of them ever seem quite enough. I could talk about the places we've visited, the photographs we've taken or all the occasions we've celebrated. Yet whenever I actually sit down and think about us, my mind keeps wandering towards the smallest things.",
    "I think about the fried chicken after classes. How we keep saying the same things at the same time. Your laughter when I call you Khanedojjal. Our ridiculous little vocabulary, our most bestest moments and conversations that would probably sound completely nonsensical to anyone else.",
    "I miss those little moments even while they're happening sometimes.",
    "Fyodor and Midori earned such a permanent place in our little world. I remember that we were just stopping by the shop. Nothing particularly special was supposed to happen but then out of nowhere you grabbed a plushie for me. Now I'm writing about them. Somehow the most random things become most memorable.",
    'I think about that sunflower quite a lot, too.',
    "You were the first person who ever gave me a flower. I wonder if you ever understood what that meant to me. I didn't want it to wither away, so I tried to preserve it. I know, a little dramatic. I genuinely couldn't bear the thought of something you had given me simply disappearing with time. I wanted to keep it. I wanted to hold on to something that came from you.",
    "I suppose I've always been a little sentimental about the things that remind me of us.",
    "The lotus card, the origami flowers, the keychain, the certificate, the socks and all those birthday gifts. Even the bag you gave me, because you remembered how long I'd wanted one. I wish I could properly explain what goes through my mind whenever I look at these things. It's not just that you bought or made something for me. It's that you thought about me when I wasn't there. You remembered something I wanted. You put your time into making me happy. I don't think I'll ever stop appreciating that.",
    "Your Certificate of Appreciation is particularly close to my heart. I still think about the things you wrote in it. You recognized my efforts, the way I love you and the things we've built together. You called me your solace, your peace, and your smiles. Do you know how it feels to be described that way by someone you care so much about? Sometimes I read those words and wonder whether I really make you feel all those things. I hope I do. I hope I've given you even a fraction of the comfort and happiness you've given me.",
    "I haven't forgotten it. How the ocean refuses to kiss the shoreline.",
    "I wish I'd made more things with my own hands for you. I really do. You've put so much thought into my gifts that sometimes I feel I haven't quite managed to return that thoughtfulness in the same way. I've spent a lot of time thinking about what I could make that would feel meaningful enough. That's partly why I wanted to put this collection together. I didn't want to give you another website or simply put some photographs together. I wanted to make something that belonged to us. Something that would remind you of us. The little details, the silly memories and the things that are so insignificantly significant to us.",
    "There's so much about you that I admire and I don't want all of it to get lost in a letter about being your partner. I admire you as a person. Your clearheadedness, your persistence and your fairness. I admire how you approach things and how seriously you take the future you're working towards. I know university is a big chapter waiting for you and I genuinely hope it brings you everything you've been working for. I hope you meet people who inspire you, discover things you didn't know you were capable of and find opportunities that make you proud of yourself. I want to see you do well. Not because of what it means for us but because you deserve to see your own efforts turn into something beautiful.",
    "I keep going back to Eid too. Our matching red outfits, how radiant you were and Dhaka traffic. More than anything, I remember how we just sat there talking. I don't even remember everything we talked about because my eyes shut my ears. I remember how I felt. How comfortable the afternoon was. How I didn't particularly want it to end.",
    'I wish I could revisit some of these days sometimes. Not to change anything or make them better. Just to experience them once more, knowing what I know now.',
    'Our Starry Night, those questionable playdough creations, our Mario game, our English poster, our Dhanmondi Lake strolls, anchoring events with you, preparing presentations and all those college days that became a little more special because you were part of them.',
    "Among all these, there were times when my insecurities got the better of me. Times when I struggled to understand myself, let alone explain what was going on in my head. You've seen the parts of me that aren't particularly easy to deal with. The less confident, less organized, sometimes unnecessarily complicated parts.",
    'And you were patient with me.',
    "I know things are going to change a little now. You'll have university, your ambitions, your responsibilities and an entirely new environment to navigate. I'll have my examinations and my own things to work towards. There will probably be days when we're both too occupied to do much, when spontaneous plans aren't so spontaneous anymore.",
    "I won't pretend I don't wish we could have endless afternoons together, I do. I wish we could keep wandering around, trying different food places, making ridiculous things and finding excuses to spend a little more time together. I want more memories, more adventures and more ordinary days that somehow end up becoming my favorite ones.",
    'But I also want to see you grow. I want you to have your experiences, pursue your ambitions and build a life that makes you happy.',
    "I suppose I'm learning that being with someone isn't just about the moments you get to share. It's also about appreciating the person they are outside those moments.",
    "Sometimes I wish I could explain to you what it's like to look back on an entire year and find you scattered throughout it. A shop I would otherwise have forgotten. A particular food I now associate with you. A flower I couldn't bring myself to throw away. A random word that makes me laugh because only you would understand it. Even ordinary places have become a little different to me because I've been there with you.",
    "You haven't just given me a collection of days, photographs and thoughtful presents. You've become part of how I remember this year. When I think about the year that has passed, I don't just remember what happened. I remember experiencing it with you.",
    "I don't know what the next year will bring. I can't promise that everything will always be easy. We have so much to learn, so much to work towards and so much of ourselves still to discover.",
    "I hope we keep choosing to make room for these little things. I hope we keep laughing at our stupid jokes, keep finding new things to call each other and keep making memories without even realizing we're making them.",
    "Boka, please don't ever stop being a little ridiculous with me. I still have so many places I want to take you, so many foods I want us to try, so many things I want us to make and an unreasonable number of bad jokes left to tell.",
    "If I could go back to December 11, 2025 and tell that version of myself anything, I think I'd simply tell him to pay attention. To remember the little things. The conversations, the laughter, the firsts and even the seemingly insignificant afternoons. Because one day, he'll look back and realize just how much those moments meant.",
    'Happy first anniversary, my Boka.',
    'Thank you for this year. For the flowers, the thoughtful gifts, the laughter, the patience, the adventures and all the little things in between.',
    "I love you. If there's one thing I hope you never doubt, it's that none of these moments have ever been ordinary to me simply because they happened with you.",
  ],
  closing: 'Always,',
  signature: 'By the name only you call me.',
};

export const PUZZLE_COPY = {
  eyebrow: 'Step 1 · Put the photo together',
  title: 'Piece our photo back together',
  subtitleIncomplete:
    'Tap any two tiles to swap them. Once the photo is whole, the envelope below unlocks.',
  subtitleSolved: 'All sixteen pieces are in place—the envelope below is unlocked.',
  solvedBadge: 'Ready to open',
  replayLabel: 'Shuffle again',
};

export const CASSETTE_INFO = {
  src: '/assets/hum-tere-pyar-mein.mp3',
  title: 'Hum Tere Pyar Mein Sara Aalam Kho Baithe',
  subtitle: 'SIDE A · OUR SONG',
  readyText: 'Ready',
  playingText: 'Playing',
  playLabel: 'Play',
  pauseLabel: 'Pause',
  fallbackHint: 'Tap play once more to start the song.',
};

export const VOUCHER_INFO = {
  eyebrow: 'One more thing',
  heading: 'One Pair of Kashmiri Jhumkas',
  leftTab: `FOR ${SITE_INFO.recipientName.toUpperCase()}`,
  kicker: 'GOOD FOR ONE TRIP TO PICK',
  title: 'Kashmiri Jhumkas',
  subtitle: 'whichever pair you pick out',
  issuedLabel: 'ISSUED',
  issuedDate: 'DEC 11, 2026',
  validLabel: 'WHEN',
  validText: 'ANY FRIDAY',
  noteLabel: 'NOTE',
  note: 'Whenever you feel like it, tell me when and where and we will go pick them out together.',
  redeemedStamp: 'SAVED FOR FRIDAY · DEC 11',
  tearPrompt: 'tap to keep',
  keptLabel: 'kept',
  audioSrc: '/assets/jhumka-note.mp3',
};

export const BOOTH_COPY = {
  eyebrow: 'Live Photo Booth',
  heading: 'Photo Booth',
  subtitle: 'Pick a filter, smile at the camera, and save a strip together.',
  localLabel: 'You',
  remoteLabel: SITE_INFO.recipientName,
  localDoodle: `${SITE_INFO.recipientPetName} ♡`,
  remoteDoodle: `${SITE_INFO.playfulNickname} ♡`,
  localFunny: 'most bestest!!',
  remoteFunny: 'copycat!',
  defaultCaption: 'Dec 11, 2026 · One year together',
  waitingOverlay: `Send the invite link to ${SITE_INFO.recipientName} so she can join.`,
  inviteButton: 'Copy invite link',
  inviteCopied: 'Link copied',
  takePhotoLabel: 'Take photo (3s)',
  retakeLabel: 'Retake',
  downloadLabel: 'Save photo',
  frameBrand: 'THE THINGS WE KEPT · PHOTO BOOTH',
};
