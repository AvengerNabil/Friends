export interface TimelineEntry {
  id: number;
  chapter: string;
  title: string;
  subtitle: string;
  /** Edit this with your real year or timeframe (e.g. "2019") when ready */
  dateLabel: string;
  /** Edit this with your personal memory for this chapter */
  description: string;
  isSpecialPlace?: boolean;
  specialQuote?: string;
  /** Optional photo path in public/memories/ (e.g. "/memories/college-corner.jpg") */
  optionalPhoto?: string;
  /** Optional external Google Maps URL for the highlight place link */
  mapUrl?: string;
}

export interface FunnyMemoryItem {
  id: string;
  category: string;
  emoji: string;
  /** Short teaser shown on the card face */
  teaser: string;
  /** Revealed when Sami clicks the card — edit with your real story */
  revealNote: string;
  tag: string;
}

export interface MemoryPhoto {
  id: number;
  /**
   * Primary path inside public/memories/.
   * Supported extensions: .jpg, .jpeg, .png, .webp (auto-checked if the primary file isn't found).
   */
  src: string;
  /** Expected base filename shown in placeholder hints */
  filename: string;
  caption: string;
  /** Optional editable memory date or location note */
  note: string;
  /** Controls visual rhythm in the masonry/polaroid layout */
  orientation: 'portrait' | 'landscape' | 'square';
  tiltDeg: number;
}

export interface FriendshipConfig {
  meta: {
    creator: string;
    friend: string;
    nickname: string;
    approxYears: number;
    /**
     * Optional ISO start date (YYYY-MM-DD), e.g. "2019-07-15".
     * Leave empty ("") if you prefer not to show an exact day count.
     * When set, the Friendship Counter automatically calculates real days of friendship.
     */
    friendshipStartDate: string;
    origin: string;
    originFlag: string;
    destination: string;
    destinationFlag: string;
    specialPlaceBengali: string;
  };
  hero: {
    openingGreeting: string;
    openingLead: string;
    supportingText: string;
    ctaLabel: string;
    mainTitleLines: [string, string, string];
    subtitle: string;
    taglineBeforePlace: string;
    taglineAfterPlace: string;
    signature: string;
  };
  timeline: {
    sectionEyebrow: string;
    title: string;
    subtitle: string;
    entries: TimelineEntry[];
  };
  collegeCorner: {
    eyebrow: string;
    title: string;
    bengaliHeading: string;
    supportingText: string;
    additionalLine: string;
    /** Editable personal reflection about your special corner */
    editableNote: string;
    /** Optional real photograph path placed in public/memories/college-corner.jpg */
    photoSrc: string;
    photoCaption: string;
  };
  funnyMemories: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FunnyMemoryItem[];
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    photos: MemoryPhoto[];
  };
  australiaJourney: {
    eyebrow: string;
    routeOrigin: string;
    routeDestination: string;
    bangladeshPhotoSrc: string;
    bangladeshCaption: string;
    australiaPhotoSrc: string;
    australiaCaption: string;
    heading: string;
    paragraphs: string[];
  };
  letter: {
    eyebrow: string;
    title: string;
    salutation: string;
    paragraphs: string[];
    signOffLead: string;
    signOffName: string;
  };
  finalSurprise: {
    buttonLabel: string;
    eyebrow: string;
    paragraphs: string[];
    finalHeadlineLines: [string, string];
    brothersMark: string;
    closingMotto: string;
    heartMessageLines: string[];
  };
  secretMessage: {
    enabled: boolean;
    eyebrow: string;
    title: string;
    subtitle: string;
    /**
     * Playful client-side password (case-insensitive).
     * Change this to an inside word only Sami knows (e.g. a nickname or place).
     */
    password: string;
    hint: string;
    revealedHeading: string;
    revealedMessage: string[];
  };
  music: {
    /**
     * Optional path to a copyright-safe audio file in public/audio/ (e.g. "/audio/theme.mp3").
     * When left empty, the player uses a built-in original Web Audio ambient soundscape.
     */
    customAudioSrc: string;
    trackTitle: string;
    trackSubtitle: string;
    defaultVolume: number;
  };
}

export const friendshipConfig: FriendshipConfig = {
  meta: {
    creator: 'Nokib',
    friend: 'Sami',
    nickname: 'Sami',
    approxYears: 7,
    friendshipStartDate: '', // Set like "2019-06-01" to unlock the live exact days counter
    origin: 'Bangladesh',
    originFlag: '🇧🇩',
    destination: 'Australia',
    destinationFlag: '🇦🇺',
    specialPlaceBengali: 'সরকারি আব্দুল জব্বার কলেজের কর্ণার',
  },

  hero: {
    openingGreeting: 'HEY SAMI, BRO!',
    openingLead: 'Before you fly away, I have something special for you.',
    supportingText:
      'Seven years of memories. Thousands of laughs. One brotherhood that distance cannot change.',
    ctaLabel: "LET'S REVISIT OUR JOURNEY",
    mainTitleLines: ['7 YEARS.', 'COUNTLESS MEMORIES.', 'ZERO DISTANCE.'],
    subtitle: 'Two brothers. One unforgettable journey.',
    taglineBeforePlace: 'From ',
    taglineAfterPlace: ' to Australia. Brotherhood has no borders.',
    signature: 'Made by Nokib, especially for Sami.',
  },

  timeline: {
    sectionEyebrow: 'THE CHRONICLE',
    title: 'Seven Years. One Brotherhood.',
    subtitle:
      'Every chapter holds moments that shaped who we are. we are brother from another mother.',
    entries: [
      {
        id: 1,
        chapter: 'Chapter 01',
        title: 'The Beginning',
        subtitle: 'Where our story started.',
        dateLabel: 'Year 1 · Editable Date',
        description:
          'সেই রফিক স্যারের বাসা। হিরো হোন্ডা আর লাল শার্ট পড়া হাবাগোবা এক ছেলে.... but the rest is history✨',
      },
      {
        id: 2,
        chapter: 'Chapter 02',
        title: 'Becoming Brothers',
        subtitle: 'When ordinary friendship became something special.',
        dateLabel: 'Year 2 · Editable Date',
        description:
          'হাবাগোবা কিন্তু সেম হিউমারের, আমারে ফ্রেন্ডশিপ না হয়ে কি পারে? রতনে তো রতন চিনবেই...  এর জন্য স্পেশাল টাইম এর প্রয়োজন হয়না',
      },
      {
        id: 3,
        chapter: 'Chapter 03',
        title: 'The Crazy Days',
        subtitle: 'Our funniest experiences.',
        dateLabel: 'Year 3 · Editable Date',
        description:
          'Crazy day? Every day was fucking crazy when we were together. I hope the universe gives us another chance to be together.',
      },
      {
        id: 4,
        chapter: 'Chapter 04',
        title: 'Our Special Place',
        subtitle: 'লতিফ হোস্টেল ও হাতিরঝিল',
        dateLabel: 'Forever Spot · Editable Date',
        description:
          'লতিফ হোস্টেল তোর ছিলো, বিছানা টেবিল সবই তোর। কিন্তু, তোর অবস্থানের অলিখিত মালিকানা আমার কাছেও ছিলো। তোর ইন্সটিটিউশনের বন্ধুবান্ধব কাছে থাকা স্বত্তেও তুই যে টাইম আমারে দিসোস তা কি ভুলে যাওয়া যায়?',
        isSpecialPlace: true,
        specialQuote:
          'Some places are not just places. They become part of our story. And this corner will always remind us of seven unforgettable years.',
        optionalPhoto: '/memories/college-corner.jpg',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Hatirjheel%2C+Dhaka%2C+Bangladesh',
      },
      {
        id: 5,
        chapter: 'Chapter 05',
        title: 'The Unforgettable Memories',
        subtitle: 'Moments worth keeping forever.',
        dateLabel: 'Year 5 · Editable Date',
        description:
          'আমারে হিউজ Unforgettable মেমোরি আছে। ধরতে গেলে আমাদের সব মেমোরিই  unforgettable।  বিশেষ করে যদি একটা বলতেই হয় তাহলে বলবো ১০২° জ্বর সহ আমারে মিরপুর ১৪ থেকে উত্তরবাড্ডা নিয়ে আসা এবং নিয়ে যাওয়া। ( কারণ তো জানোসই 👀)',
      },
      {
        id: 6,
        chapter: 'Chapter 06',
        title: 'Brotherhood',
        subtitle: 'Standing beside each other.',
        dateLabel: 'Year 6 · Editable Date',
        description:
          'Brotherhood শব্দটা না আসলে আমি তেমন বুঝিনা। নিজের বড় ভাই তো নাই। কিন্তু তুই বুঝাইসোস ভাই আপনা হওয়া লাগেনা। \nএইটুকু বুঝসি, আপন বড় ভাই থাকলেও তোর চেয়ে বেশি করতোনা',
      },
      {
        id: 7,
        chapter: 'Chapter 07',
        title: 'A New Chapter',
        subtitle: "Sami's journey to Australia.",
        dateLabel: 'Year 7 · New Horizon',
        description:
          'নতুন গন্তব্য, নতুন জীবন, নতুন পরিবেশ। তোর উপর আমার বিশ্বাস আছে তুই যেকোনো পরিবেশে মানায় দিতে পারিস, এবারো পারবি। \nপ্যারা খাইলে ডাক দিস ভাই, হয়ত সমাধান দিতে পারবোনা কিন্তু শুনতে তো পারবো।\nনতুন দিনের জন্য শুভকামনা 👍',
      },
    ],
  },

  collegeCorner: {
    eyebrow: 'CHAPTER OF NOSTALGIA',
    title: 'OUR FOREVER PLACE',
    bengaliHeading: 'বাধন স্কুল বিল্ডিং',
    supportingText: 'One corner. Countless conversations. Unlimited memories.',
    additionalLine:
      "One day, we'll meet there again. Maybe older, maybe busier, but still the same two idiots.",
    editableNote:
      'এখানেই আমাদের প্লান হইসিলো ঢাকায় মুভ করার। একি কলেজ, একি জায়গা আরো কত্ত কি! \nযদিও ভাগ্য আমাদের জার্নি আলাদা করে দিসিলো কিন্তু ডেস্টিনেশন একি রাখসে। \nএখন তো মানোস? যা হয় ভালোর জন্যই হয়? \nদোয়া করি আরো ভালো থাক 💙',
    photoSrc: '/memories/badhon-school-building.jpg',
    photoCaption: 'বাধন স্কুল বিল্ডিং',
  },

  funnyMemories: {
    eyebrow: 'TWO IDIOTS. ONE BROTHERHOOD.',
    title: 'Things Only We Understand 😂',
    subtitle:
      'Tap any card to flip open a brotherhood vault slot. Replace the placeholders in src/data/friendship.ts with your real inside stories.',
    items: [
      {
        id: 'inside-jokes',
        category: 'Our Inside Jokes',
        emoji: '😂',
        teaser: 'One word, zero context, instant laughter.',
        revealNote:
          'আমরা দুইজনই হইলাম দুইটা লিভিং জোক্স 😂 নতুন করে আর জোক্স কি আসবে।\n- আমরা খালাতো ভাইয়ের ইনবক্স নিয়েও হাসছি\n- আমরা উত্তরা খালপারে গিয়েও হাসছি।\n  (if you know, know 😉)\n- আমরা কামাল ভাইরে নিয়েও হাসছি আবার আমরা ইব্রাহিম ভাইরে নিয়েও হাসছি 😂\n\nফুল জার্নিই জোক্স 🔥\nকখনো যদি মনে হয় জীবন থেকে হাসি কমে গেসে ডাক দিস!  জীবন নিয়ে আবারো হাসবো না হয়.....!',
        tag: 'Classified #01',
      },
      {
        id: 'funny-conversations',
        category: 'Funny Conversations',
        emoji: '🗣️',
        teaser: 'Serious talks that turned ridiculous in 10 seconds.',
        revealNote:
          'আব্বাসসসসসসসস, মারা খাওয়ার পর আমার কাছেই আসিস। এক প্লেট বিরিয়ানি খাওয়াবোনে 😂',
        tag: 'Classified #02',
      },
      {
        id: 'random-adventures',
        category: 'Random Adventures',
        emoji: '🛵',
        teaser: 'No plan, wrong turns, somehow the best day ever.',
        revealNote:
          'পুরো ৭ টা বছরই র‍্যান্ডম এডভেঞ্চার ছিলো। \nসেই রফিক স্যারের বাসার কোনা থেকে পাওয়ার প্ল্যান্ট রোড। \nতেজগাও থেকে বনানী। \nকালশী থেকে শের এ বাংলা নগর। \nহুটহাট বিজয় স্বরণী থেকে তেজগাও বা চন্দ্রিমা। \nসাতরাস্তা থেকে রিক্সায় সদরঘাট। \nসংসদ ভবনের সামনে বসে জীবন দেখা। \nকাঠগোলাপের ডাল নিয়ে হেটে নতুনবাজার। \nর‍্যান্ডমলি গুলশান বনানীর রাস্তায় হাটা।\nসবই তো এডভেঞ্চার। \n\nহাকিমউদ্দিন লঞ্চ ঘাট, নদীর পাড়, তেতুলিয়ায় লাফালাফি কোনটা বাদ দিবো?\n\nতবে এখন থেকে আমার লঞ্চে একা ৭/৮ ঘন্টা জার্নি করা লাগবে 🙁',
        tag: 'Classified #03',
      },
      {
        id: 'silly-arguments',
        category: 'Silly Arguments',
        emoji: '😤',
        teaser: 'Debating completely pointless topics like lawyers.',
        revealNote:
          'আমরা কি আর্গুমেন্ট করসিলাম? তাও আবার সিলি? \nনাহ,  আমরা তর্ক করসি ঠিকি কিন্তু তা দুইজন দুইজনের ভালোর জন্য।  \nতবে যত যা ই কস, Messi is GOAT ✨',
        tag: 'Classified #04',
      },
      {
        id: 'embarrassing-moments',
        category: 'Embarrassing Moments',
        emoji: '💀',
        teaser: 'We agreed never to tell anyone else about this.',
        revealNote:
          'মিরপুরের রাস্তায় হাটো, রিক্সায় ঘুরো, কওনা 😏\nEmbarrassed হওয়া উচিত তোমার 😁',
        tag: 'Classified #05',
      },
      {
        id: 'zero-sense',
        category: 'Things That Make No Sense to Anyone Else',
        emoji: '🤝',
        teaser: 'Pure two-braincell brotherhood logic.',
        revealNote:
          'আমার মত গুড ফর নাথিং রে যে সাত বছর ধরে বন্ধুর মত ট্রিট করে গেসোস এইটাই তো সেন্স মেক করেনা 😂',
        tag: 'Classified #06',
      },
    ],
  },

  gallery: {
    eyebrow: 'TEN REAL FRAMES · SEVEN REAL YEARS',
    title: 'Our 10 Photographs',
    subtitle:
      'Every frame below is reserved exclusively for our 10 real photographs in public/memories/. Click any photo to open the cinematic viewer.',
    photos: [
      {
        id: 1,
        src: '/memories/memory-01-kochi-sami.jpg',
        filename: 'memory-01-kochi-sami.jpg',
        caption: 'The Beginning (কচি সামি)',
        note: '',
        orientation: 'landscape',
        tiltDeg: -1.4,
      },
      {
        id: 2,
        src: '/memories/memory-02-boro-sami.jpg',
        filename: 'memory-02-boro-sami.jpg',
        caption: 'বড় হয়ে গেসে সামি ভাই',
        note: '',
        orientation: 'landscape',
        tiltDeg: 1.1,
      },
      {
        id: 3,
        src: '/memories/memory-03-real.jpg',
        filename: 'memory-03-real.jpg',
        caption: 'সেই ঐতিহাসিক ভবিষ্যৎবানী',
        note: '',
        orientation: 'square',
        tiltDeg: -0.9,
      },
      {
        id: 4,
        src: '/memories/memory-04-real.jpg',
        filename: 'memory-04-real.jpg',
        caption: 'যখন আমি মোটা ছিলাম',
        note: '',
        orientation: 'landscape',
        tiltDeg: 1.5,
      },
      {
        id: 5,
        src: '/memories/memory-05-real.jpg',
        filename: 'memory-05-real.jpg',
        caption: 'জীবনে প্রথম গিফট পাওয়া টি- শার্ট, (থ্যাংক য়্যু)',
        note: '',
        orientation: 'landscape',
        tiltDeg: -1.1,
      },
      {
        id: 6,
        src: '/memories/memory-06-real.jpg',
        filename: 'memory-06-real.jpg',
        caption: 'পোকোর চিকনা মালিক 👀',
        note: '',
        orientation: 'landscape',
        tiltDeg: 0.9,
      },
      {
        id: 7,
        src: '/memories/memory-07-real.jpg',
        filename: 'memory-07-real.jpg',
        caption: 'জার্নি টু ঢাকা',
        note: '',
        orientation: 'landscape',
        tiltDeg: -1.2,
      },
      {
        id: 8,
        src: '/memories/memory-08-real.jpg',
        filename: 'memory-08-real.jpg',
        caption: 'জার্নি টূ বরিশাল',
        note: '',
        orientation: 'landscape',
        tiltDeg: 1.3,
      },
      {
        id: 9,
        src: '/memories/memory-09-real.jpg',
        filename: 'memory-09-real.jpg',
        caption: 'Two Idiot',
        note: '',
        orientation: 'portrait',
        tiltDeg: -0.8,
      },
      {
        id: 10,
        src: '/memories/memory-10-real.jpg',
        filename: 'memory-10-real.jpg',
        caption: 'আবার দেখা হবে....',
        note: '',
        orientation: 'landscape',
        tiltDeg: 1.0,
      },
    ],
  },

  australiaJourney: {
    eyebrow: 'ACROSS OCEANS · SAME BROTHERHOOD',
    routeOrigin: 'BANGLADESH 🇧🇩',
    routeDestination: 'AUSTRALIA 🇦🇺',
    bangladeshPhotoSrc: '/images/bangladesh.jpg',
    bangladeshCaption: 'Home · Where seven years of brotherhood began',
    australiaPhotoSrc: '/images/australia.jpg',
    australiaCaption: 'New Horizon · Big dreams waiting ahead',
    heading: 'A NEW COUNTRY. A NEW BEGINNING.',
    paragraphs: [
      'Bro, go chase your dreams.',
      'Explore the world. Meet new people. Learn new things. Work hard. Make your family proud.',
      'I genuinely want to see you succeed.',
      'Australia is getting a great brother.',
      'But don’t forget the people, places, and memories that made your journey special.',
      'And whenever you miss home, remember that your brother Nokib is always cheering for you from Bangladesh.',
    ],
  },

  letter: {
    eyebrow: 'FROM NOKIB TO SAMI',
    title: "Something I Don't Say Every Day...",
    salutation: 'Dear Sami,',
    paragraphs: [
      'Seven years, bro.',
      "It's actually crazy how quickly time passes.",
      'When I look back, I remember all those ordinary days that somehow became extraordinary memories.',
      'The random conversations, the laughter, the stupid jokes, the college days, and especially সরকারি আব্দুল জব্বার কলেজের কর্ণার.',
      'Those moments may have looked ordinary at the time, but now they mean so much.',
      "And today, you're going to Australia.",
      "I'm genuinely happy for you. I want you to achieve everything you've dreamed of.",
      "I hope you find happiness, success, amazing opportunities, and everything you've been working for.",
      'But honestly, things will feel different here.',
      'There will be moments when I remember our old days and wish we could go back for just one more conversation, one more laugh, one more ordinary day together.',
      'অনেকটা টাইম একসাথে কাটাইসি মামা। তুই অবশ্য হারাচ্ছিস না। কিন্তু চাইলেই একসাথে চা খাওয়া হবেনা, র‍্যান্ডম হাটাহাটি হবে, লঞ্চের ছাদে বসে জীবনমুখী আলোচনা হবে। \nসময় তোরে আর আমারে একসাথে অনেক কিছু শিখাইসে , মনে রাখিস সব কিছু।',
      "But that's life, brother.",
      'People move. Life changes. New chapters begin.',
      "What doesn't need to change is our friendship.",
      'Never think that distance makes you any less important.',
      'Seven years of brotherhood cannot be measured in kilometers.',
      'Go make your dreams come true, Sami.',
      'Take care of yourself.',
      "Stay the same genuine person you've always been.",
      "And don't forget your brother back in Bangladesh.",
      'ভালো থাকিস সবসময়! \nremember the rule? -"একজন রে একজন পচাবো তাও একা কান্নাকাটি করবোনা"।',
      'সর্বপরি ভালো থাকিস।',
      'আবার দেখা হবে, আড্ডাও হবে 💙 জার্নি মনে রাখিস।',
      "One day, we'll meet again and laugh about all of this.",
      "This isn't goodbye.",
      "It's just see you later, brother.",
    ],
    signOffLead: 'Your brother,',
    signOffName: 'Nokib ❤️',
  },

  finalSurprise: {
    buttonLabel: 'ONE LAST THING, SAMI...',
    eyebrow: 'A MESSAGE ACROSS THE SKY',
    paragraphs: [
      'Hey Sami,',
      "If you're seeing this from Australia, remember something.",
      "You didn't leave your brotherhood behind.",
      'You just started a new chapter of it.',
      'Thank you for seven years of friendship, laughter, memories, and everything in between.',
      "One day, we'll sit together again at our favorite corner and laugh like nothing ever changed.",
      'Until then, keep winning, bro.',
      "I'm always cheering for you.",
    ],
    finalHeadlineLines: [
      'THOUSANDS OF KILOMETERS APART.',
      'ZERO DISTANCE BETWEEN BROTHERS.',
    ],
    brothersMark: 'NOKIB × SAMI',
    closingMotto: 'BROTHERS. ALWAYS.',
    heartMessageLines: [
      'Distance changes locations, not brotherhood.',
      'Seven years behind us. A lifetime of brotherhood ahead.',
      'From Nokib to Sami.',
      'BROTHERS. ALWAYS. ❤️',
    ],
  },

  secretMessage: {
    enabled: true,
    eyebrow: 'BROTHERHOOD VAULT',
    title: 'A Hidden Note Just For You',
    subtitle:
      'Enter our secret brotherhood word to unlock a private note. (Editable in src/data/friendship.ts)',
    password: 'sami',
    hint: 'Default demo passcode: "sami" — Nokib can change this in src/data/friendship.ts before sharing.',
    revealedHeading: 'You Unlocked the Brotherhood Vault',
    revealedMessage: [
      '[Editable secret message] Write a private inside-joke or personal note here that only Sami will know how to unlock.',
      'No matter what time zone you are in, call me whenever you need your brother.',
    ],
  },

  music: {
    customAudioSrc: '', // Optional: place a copyright-safe file at public/audio/theme.mp3 and set "/audio/theme.mp3"
    trackTitle: 'Zero Distance (Ambient Mix)',
    trackSubtitle: 'Original gentle synth soundscape',
    defaultVolume: 0.35,
  },
};
