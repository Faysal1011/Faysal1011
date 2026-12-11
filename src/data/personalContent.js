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
  title: `Dear ${SITE_INFO.recipientPetName},`,
  paragraphs: [
    "A whole year. It still feels a little surreal to say out loud. December 11, 2025—I remember that afternoon at Nayori so clearly. Back then I had no idea what the next twelve months would look like, or how many random places and everyday things I'd end up connecting to you. I just knew I was really glad it started.",
    'And here we are, a year later.',
    "I tried to figure out what to write here, and honestly, the big milestones aren't even the first things that come to mind. Whenever I think about us, I mostly think about the small stuff.",
    'Like getting fried chicken after class. Saying the exact same thing at the exact same time and yelling "copycat." You laughing every time I call you Khanedojjal. All our silly inside jokes and half-sentences that would make zero sense to anyone else.',
    'Sometimes I miss those moments even while we are right in the middle of them.',
    "Take Fyodor and Midori. We only stopped by MR. DIY after class because it was right beside your place, and out of nowhere you grabbed a plushie for me—and I had to get the matching one. Now they sit on this page like they're famous. Funny how the most random stops turn into favorite memories.",
    'I still think about that sunflower a lot too.',
    "You were the first girl who ever gave me a flower. I couldn't stand the idea of it drying up and ending up thrown away, so I tried to seal it in resin. I know it was a bit dramatic—I just really wanted to hold onto something that came from you.",
    "The lotus card, the origami flowers, the black-cat keychain, the socks, the candle, and that olive bag you remembered I'd been wanting for ages. It's never just the things themselves—it's knowing you thought of me when I wasn't even around, and took the time to make something with your own hands. I don't think I'll ever take that lightly.",
    "Your Certificate of Appreciation still sits close to me too. Calling me your solace, your peace, and your smiles—I still read that sometimes and hope I actually give you even half the comfort you've given me. And no, I haven't forgotten the line about the ocean and the shoreline.",
    "Honestly, I wish I were better at making things by hand like you are. That's a big part of why I built this. I didn't want to send a generic link or just a folder of photos—I wanted to make something that actually feels like us, full of the tiny things only we'd notice.",
    "There's so much about you I admire outside of just being your boyfriend. You're clearheaded, stubborn in the best way, and fair. You take your work and your future seriously. With university starting up for you, I really hope you get everything you've been working so hard for—good people, new opportunities, and moments where you're genuinely proud of yourself.",
    "I keep thinking back to Eid as well. Our matching red outfits, Dhaka traffic making me late, the white lilies, and just sitting at Brutown talking over tiramisu and a blueberry shake. Half the time I wasn't even keeping track of what we were saying—I was just happy sitting there across from you and didn't want the afternoon to wrap up.",
    'And Starry Night, our questionable play-dough sculptures, the Python Mario game, our English poster, walks by Dhanmondi Lake, anchoring events together—all those ordinary college days that turned into good memories just because you were there.',
    "You've also seen the messy parts of me—when I overthink, get insecure, or make things harder in my head than they need to be. And you were patient with me anyway. Thank you for that.",
    "I know things will get busier now. University for you, exams for me, days when spontaneous plans aren't so easy to pull off. I won't lie—I'd still take endless lazy afternoons wandering around for food and making dumb things together. But I also want to watch you grow and have the space to chase what matters to you.",
    "I don't know exactly what next year looks like, or pretend every week will be effortless. I just hope we keep making room for the small things—the bad jokes, the random food stops, and laughing at ourselves.",
    "Please don't ever stop being a little ridiculous with me, Boka. We still have plenty of places to eat, crafts to mess up, and bad jokes left to tell.",
    'Happy first anniversary, Maliha.',
    "Thank you for this year—for the flowers, the handmade gifts, your patience, and every quiet afternoon in between. I love you, and none of it has ever felt ordinary because it was with you.",
  ],
  closing: 'Always,',
  signature: 'Faysal (the one only you call by your name for me)',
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
