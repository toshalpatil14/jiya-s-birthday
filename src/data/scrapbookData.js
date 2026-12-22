/**
 * Centralized Scrapbook Content & Photo Configuration
 * --------------------------------------------------
 * To replace any photograph:
 * 1. Drop your image into `public/photos/` (e.g., `public/photos/memory-1.jpg`), OR
 * 2. Update the `image` path below to point to your image file or URL.
 *
 * If a photo hasn't been added yet, the PolaroidFrame component automatically
 * displays a soft, illustrated placeholder so the scrapbook always looks complete.
 */

export const SCRAPBOOK_META = {
  recipientName: 'Jiya',
  creatorName: 'Toshal',
  creatorAlias: 'Dear 14',
  birthdayTitle: 'Happy Birthday, Jiya',
  heroSubtitle:
    'A little digital scrapbook of our favorite laughs, warm memories, and all the reasons you are so deeply appreciated.',
  coverPhoto: {
    image: '/images/memory-01.jpeg',
    caption: 'Here’s to another bright year of you ✨',
    date: 'Birthday Edition',
    placeholderLabel: 'Cover Photo (public/images/memory-01.jpeg)',
  },
};

export const BIRTHDAY_LETTER = {
  sectionTitle: 'Things I Might Not Say Often Enough...',
  greeting: 'Dear Jiya,',
  sealText: '14',
  paragraphs: [
    'Your ability to make people feel comfortable and valued is genuinely special.',
    'I admire how you encourage people, believe in them and remind them of their potential.',
    'Your expressions, random taunts, laughter and the way you look at things make you uniquely YOU.',
    "Never underestimate the impact your presence can have on someone's life.",
    'Keep being expressive, keep being crazy and never lose the little things that make you who you are.',
  ],
  closing: 'With all my warmth and appreciation,',
  signature: 'Toshal (Dear 14)',
};

export const MEMORY_PHOTOS = [
  {
    id: 'mem-1',
    image: '/photos/memory-1.jpg',
    title: 'Golden Hour Laughs',
    caption: 'The kind of laughter that makes your cheeks hurt.',
    note: 'Some moments are so naturally joyful that you wish you could bottle them up and keep them on a shelf forever.',
    date: 'Favorite Memory',
    category: 'Laughs',
    rotation: -2.5,
    placeholderLabel: 'memory-1.jpg',
  },
  {
    id: 'mem-2',
    image: '/photos/memory-2.jpg',
    title: 'Coffee & Long Talks',
    caption: 'Hours that felt like five minutes.',
    note: 'Nothing beats unhurried conversations where we jump from silly stories to big dreams without even checking the clock.',
    date: 'Cozy Days',
    category: 'Hangouts',
    rotation: 2,
    placeholderLabel: 'memory-2.jpg',
  },
  {
    id: 'mem-3',
    image: '/photos/memory-3.jpg',
    title: 'Candid & Unfiltered',
    caption: 'Pure, genuine sunshine in a frame.',
    note: 'My favorite photos of you are always the candid ones—right in the middle of a smile you didn’t even know was being captured.',
    date: 'Snapshots',
    category: 'Moments',
    rotation: -1.5,
    placeholderLabel: 'memory-3.jpg',
  },
  {
    id: 'mem-4',
    image: '/photos/memory-4.jpg',
    title: 'Little Adventures',
    caption: 'Turning simple plans into core memories.',
    note: 'Even the smallest outings turn into stories we end up smiling about months later.',
    date: 'Adventures',
    category: 'Hangouts',
    rotation: 3,
    placeholderLabel: 'memory-4.jpg',
  },
  {
    id: 'mem-5',
    image: '/photos/memory-5.jpg',
    title: 'Inside Jokes',
    caption: 'One look and we already know.',
    note: 'The best part of our friendship is having a whole language of silly references that only makes sense to us.',
    date: 'Always Fun',
    category: 'Laughs',
    rotation: -2,
    placeholderLabel: 'memory-5.jpg',
  },
  {
    id: 'mem-6',
    image: '/photos/memory-6.jpg',
    title: 'Here’s to Next Year',
    caption: 'So many more memories waiting to be made.',
    note: 'Save plenty of space in this scrapbook—the best chapters are still ahead of you.',
    date: 'Looking Ahead',
    category: 'Moments',
    rotation: 1.5,
    placeholderLabel: 'memory-6.jpg',
  },
];

export const TIMELINE_MOMENTS = [
  {
    id: 'tl-1',
    badge: 'Chapter 01',
    title: 'Where the Friendship Sparked',
    description:
      'From the very first easy conversations, it was clear how effortless and genuine talking to you felt.',
    accent: 'Warm beginnings',
  },
  {
    id: 'tl-2',
    badge: 'Chapter 02',
    title: 'Endless Inside Jokes',
    description:
      'Somewhere along the way, everyday words and tiny moments turned into our own collection of hilarious inside jokes.',
    accent: 'Pure comedy',
  },
  {
    id: 'tl-3',
    badge: 'Chapter 03',
    title: 'The Quiet Comfort of Knowing',
    description:
      'Whether we are sharing exciting news or just catching up on a slow afternoon, your presence always feels comforting and kind.',
    accent: 'True friendship',
  },
  {
    id: 'tl-4',
    badge: 'Chapter 04',
    title: 'Today: Celebrating You',
    description:
      'A whole day dedicated to celebrating your kindness, your bright spirit, and another wonderful trip around the sun.',
    accent: 'Happy Birthday, Jiya!',
  },
];

export const APPRECIATION_NOTES = [
  {
    id: 'app-1',
    frontTitle: 'Your Warmth',
    emoji: '☀️',
    backText:
      'You have a rare gift for making people feel genuinely heard, welcomed, and valued just by being yourself.',
  },
  {
    id: 'app-2',
    frontTitle: 'Your Laugh',
    emoji: '✨',
    backText:
      'Your laughter is completely contagious—the second you start laughing, everyone around you can’t help smiling too.',
  },
  {
    id: 'app-3',
    frontTitle: 'Your Thoughtfulness',
    emoji: '🌷',
    backText:
      'You notice the little details others miss and always show up with such sincere care and kindness.',
  },
  {
    id: 'app-4',
    frontTitle: 'Your Bright Spirit',
    emoji: '🦋',
    backText:
      'No matter the day, you bring a gentle, uplifting energy that makes every hangout feel like a breath of fresh air.',
  },
  {
    id: 'app-5',
    frontTitle: 'Your Creativity',
    emoji: '🎨',
    backText:
      'The way you see beauty in small things and express yourself is something I always admire about you.',
  },
  {
    id: 'app-6',
    frontTitle: 'Simply Being You',
    emoji: '🤍',
    backText:
      'You don’t ever have to try to be anything other than yourself—because who you are is already wonderful.',
  },
];

export const BIRTHDAY_WISHES = [
  'May your year ahead be filled with peaceful mornings and soft sunlight.',
  'May every goal you’ve been quietly working toward bloom beautifully.',
  'May you always be surrounded by people who appreciate your kind heart.',
  'May your coffee always be warm and your playlists always hit right.',
  'May you find reasons to laugh until your stomach hurts every single week.',
  'May new adventures bring you unforgettable stories and happy surprises.',
  'May you always feel proud of how far you’ve come and excited for what’s next.',
  'May your days be gentle, your nights be restful, and your heart be light.',
  'May you never lose that playful sparkle that makes you, you.',
  'May good health, calm minds, and bright opportunities follow you everywhere.',
  'May every photo you take this year capture a moment of genuine joy.',
  'May you always know how deeply appreciated you are as a friend.',
  'May this new chapter feel like your favorite one yet.',
  'Happy Birthday, Jiya! Cheers to you — today and always. — Dear 14',
];

export const INSIDE_JOKES = [
  {
    id: 'joke-1',
    phrase: 'Zyada jhaad pe mat chadna!',
    reaction: 'Friendly reminder from Dear 14 🌿😌',
    sticker: '🌿',
    tag: 'Classic Warning',
    colorClass: 'bg-[#FBF0D9] border-[#EAD5AD]',
    tapeClass: 'bg-blush/70',
    rotation: -2.5,
  },
  {
    id: 'joke-2',
    phrase: 'CHAOS WALA PART IS TRUEEE!!',
    reaction: 'And honestly, we wouldn’t want it any other way 😂✨',
    sticker: '⚡',
    tag: '100% Verified',
    colorClass: 'bg-[#F9E3E6] border-[#EBC0C7]',
    tapeClass: 'bg-beige-warm/80',
    rotation: 2.2,
  },
  {
    id: 'joke-3',
    phrase: 'Always give me reasons to tease you.',
    reaction: 'Literally effortless—every single time 😜',
    sticker: '🎯',
    tag: 'Daily Duty',
    colorClass: 'bg-[#E9F0E6] border-[#CBDAC5]',
    tapeClass: 'bg-blush/70',
    rotation: -1.8,
  },
  {
    id: 'joke-4',
    phrase: 'Dear 14 remembers. 👀',
    reaction: 'Full archive. Zero things forgotten. 📝',
    sticker: '👀',
    tag: 'Memory Vault',
    colorClass: 'bg-[#F7E6D4] border-[#E6C9AD]',
    tapeClass: 'bg-[#CBDAC5]/80',
    rotation: 2.6,
  },
  {
    id: 'joke-5',
    phrase: 'Pyaara hu, mein!',
    reaction: 'Certified cute & unbothered 🤍✨',
    sticker: '✨',
    tag: 'Signature Line',
    colorClass: 'bg-[#F3E8F2] border-[#DFC9DD]',
    tapeClass: 'bg-blush/70',
    rotation: -1.5,
  },
];

export const GOING_PLACES = {
  title: "To The Girl Who's Going Places...",
  subtitle: 'A wish for your future',
  paragraphs: [
    'Jiya, I genuinely believe you are capable of achieving things beyond what you currently imagine.',
    'You have so much potential, and I hope you never underestimate yourself.',
    "I hope you get opportunities that challenge you, experiences that teach you, people who appreciate you and moments that remind you how far you've come.",
    'May you achieve everything you secretly dream about.',
    'May you always have the courage to chase your dreams, the strength to overcome difficult days and enough reasons to smile along the way.',
    'I hope the coming years bring you growth, happiness, exciting adventures and all the beautiful things you deserve.',
  ],
  closingLine:
    'And please, never lose your craziness. The world needs a little more of it.',
};

export const ONE_LAST_THING = {
  badge: 'One Last Thing',
  heading: "Here's To YOU, Jiya! 🎂",
  paragraphs: [
    'May life surprise you in the most beautiful ways.',
    'May your efforts turn into achievements, your dreams turn into reality and your ordinary days become extraordinary memories.',
    'Keep smiling, keep growing and keep being unapologetically yourself.',
  ],
  highlightLine: 'You deserve the very best!',
  finalPhoto: {
    image: '/images/memory-15.jpeg',
    caption: 'To many more birthdays & bright memories ♡',
    date: 'Forever Grateful',
  },
  signOff: 'With all my warmth, always cheering for you,',
  signature: 'Toshal (Dear 14)',
};

