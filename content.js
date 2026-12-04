/* =====================================================================
   خونه‌ی ما · Khooneye Ma · ALL THE WORDS LIVE HERE
   ---------------------------------------------------------------------
   Edit anything in this file. You never need to touch the layout code.

   Quick rules:
   • Text goes inside "quotes". If your text has a " in it, write \" instead.
   • Every item in a list ends with a comma.
   • Photos: just the file name (e.g. "june.jpg"). The file goes in /images/.
     A missing photo shows a soft heart placeholder, so nothing breaks.
   • Farsi text works as-is. Paste it straight in.
   • Anything marked TODO(Alireza) is waiting for you.
   ===================================================================== */

window.CONTENT = {

  /* ---------- The basics ---------- */
  her:  { en: "Saba", fa: "سبا" },
  me:   { en: "Alireza", fa: "علیرضا" },

  // The moment it all started: you asked, she said yes.
  // Time is Vancouver local time. Counters and doors are calculated from this.
  anniversary: { year: 2026, month: 6, day: 6, hour: 21, minute: 30, timeZone: "America/Vancouver" },

  home: {
    title:      "Khooneye Ma",
    titleFa:    "خونه‌ی ما",
    subtitle:   "Being with you feels like home.",
    subtitleFa: "کنار تو بودن یعنی خونه.",
    heroPhoto:  "hero.jpg",
    yearLabel:  "Until one whole year of us 🤍",
    yearLabelFa: "تا یک سالِ کاملِ ما",
  },

  footer: {
    en: "Dooset daram, eshghe man ❤️",
    fa: "دوستت دارم، عشق من",
    from: "Alireza",
  },

  /* =====================================================================
     CHAPTERS: one per milestone. These are the "doors" on the home page.
     • months: which monthiversary it's for
     • url:    only for chapters that live somewhere else (like the 5-month card)
     • opensOn: OPTIONAL, "YYYY-MM-DD". The door stays locked until that day
                (Vancouver time). Leave it out and the door is open right away.
     Months with no chapter yet show as locked doors automatically
     ("Opens Jan 6, 2027"), up to 1 year.
     See HOW-TO-ADD-A-CHAPTER.md for adding month 7.
     ===================================================================== */
  chapters: [
    {
      months: 5,
      emoji: "💌",
      title: "5 months",
      titleFa: "۵ ماهِ ما",
      url: "https://alirezakondori.github.io/saba-5-months-k7q2/",
    },
    {
      months: 6,
      emoji: "✨",
      title: "6 months of us",
      titleFa: "۶ ماهِ ما",
      // opensOn: "2026-12-06",   // ← uncomment to keep this door locked until Dec 6
      envelopeLabel: "For Saba ❤️",
      envelopeLabelFa: "برای سبا",
      momentsTitle: "6 moments",
      momentsTitleFa: "۶ لحظه",

      moments: [
        {
          month: "June", monthFa: "ژوئن",
          title: "Two words, then one question",
          text: "In June I finally told you I love you. Two days later I asked you to be my girlfriend. Best two days of my life.",
          photo: "june.jpg",
        },
        {
          month: "July", monthFa: "ژوئیه",
          title: "Fireworks at English Bay",
          text: "Watching the fireworks over English Bay with you. The sky was lit up, and I kept looking at you instead.",
          photo: "july.jpg",
        },
        {
          // TODO(Alireza): write August! Replace the title and text below.
          // This placeholder is what she sees until you change it.
          month: "August", monthFa: "اوت",
          title: "Summer, with you",
          text: "Long summer days, and every one of them better because you were in it.",
          photo: "august.jpg",
          placeholder: true,   // ← delete this line once you've written it
        },
        {
          month: "September", monthFa: "سپتامبر",
          title: "My new wallpaper",
          text: "Your birthday. I took you out to celebrate, and at Breka downtown I set you as my phone wallpaper. You've been the first thing I see ever since.",
          photo: "september.jpg",
        },
        {
          month: "October", monthFa: "اکتبر",
          title: "Superman & Superwoman",
          text: "We went out dressed as Superman and Superwoman. Honestly, the best duo in the city.",
          photo: "october.jpg",
        },
        {
          month: "November", monthFa: "نوامبر",
          title: "Movie night, our way",
          text: "Watching Subservience in the back of my car with you. Some of my favorite nights are the simple ones, just us.",
          photo: "november.jpg",
        },
      ],

      letter: {
        greetingFa: "عزیزِ دلم",
        paragraphs: [
          "Six months ago I asked you to be mine, and somewhere along the way you became my home.",
          "Every month with you is better than the last, and I can't wait to see what the next six bring.",
        ],
        signoff: "Always yours,",
        name: "Alireza",
      },
    },
  ],

  /* ---------- Open When… letters ---------- */
  letters: [
    {
      emoji: "📚", title: "Open when you're stressed about exams",
      text: "Hey azizam. Take a breath. You've worked so hard, and I've watched you do it. One exam doesn't define how smart you are. I already know how brilliant you are. Drink some water, take a 5-minute break, then go crush it. I'm so proud of you, no matter what. — Alireza",
    },
    {
      emoji: "🥺", title: "Open when you miss me",
      text: "I miss you too, probably more right now. Close your eyes and imagine the biggest, longest hug. That's waiting for you next time I see you. Text me, call me, I'm always here. Eshghe man, you're never far from me.",
    },
    {
      emoji: "🌙", title: "Open when you can't sleep",
      text: "Hey, sleepyhead who isn't sleeping. Put the phone down soon, okay? Think about the beach at Ambleside, the water, the two of us just sitting there. Breathe slowly. You're safe, you're loved, and tomorrow I'll still be here. Shab bekheir, azizedelam.",
    },
    {
      emoji: "🌧️", title: "Open when you've had a bad day",
      text: "I'm sorry today was hard. You don't have to be okay right now. Bad days end, and you're stronger than you think. Let me take you somewhere, get you a treat, or just listen. You're my favorite person on your good days and your bad days.",
    },
    {
      emoji: "😂", title: "Open when you need a laugh",
      text: "Reminder: we once went out dressed as Superman and Superwoman, and we pulled it off. If that doesn't make you smile, call me and I'll do something embarrassing until you do.",
    },
    {
      emoji: "✨", title: "Open when you're proud of yourself",
      text: "YES! I knew you could do it. I'm so proud of you, and I want to hear everything. Let's celebrate. You deserve all the good things, eshghe man.",
    },
    {
      emoji: "❤️", title: "Open when you need to remember how much I love you",
      text: "More than I can fit in a text. You're the person who makes me feel at home. Dooset daram, more every single day.",
    },
  ],

  /* ---------- Reasons Jar (add as many as you like) ---------- */
  reasons: [
    "You make me feel like I'm home.",
    "Your laugh, especially when you can't stop.",
    "The way you say \"azizam.\"",
    "Your brain. You're so smart, and I love hearing you think.",
    "You were my friend for years before you were my girlfriend, so you know the real me.",
    "You recharge me, even on my most tired days.",
    "How hard you work, even when you're exhausted.",
    "How much you care about your family.",
    "Your voice notes in the middle of my day.",
    "You tried to pay your share even when I told you not to.",
    "The way you look at me when you think I'm not noticing.",
    "You make ordinary nights feel special.",
    "Late-night talks with you.",
    "Your smile is my favorite thing to see.",
    "You dream about Europe, and I want to be the one who takes you there.",
    "You make me want to be a better person.",
    "You're honest with me.",
    "How you light up when you're excited about something.",
    "You're beautiful, inside and out.",
    "You make me laugh when I'm being too serious.",
    "Your kisses (obviously).",
    "The way you hug me like you mean it.",
    "How cozy everything feels when you're next to me.",
    "You turned seven years of friendship into the best relationship of my life.",
    "You choose me, every day.",
    "How cute you are when you're sleepy.",
    "You're my favorite person to do nothing with.",
    "You're my safe place.",
    "You make the future feel exciting.",
    "Because you're you, and there's no one else like you.",
  ],

  /* ---------- Our Story timeline (photo is optional) ---------- */
  story: [
    { when: "Fall 2019",              title: "We met.",                     text: "Somewhere between September and winter 2019. Neither of us knew yet.", photo: "story-2019.jpg" },
    { when: "2019–2021",              title: "Friends.",                    text: "Years of knowing each other, slowly growing closer." },
    { when: "2021",                   title: "Graduation & college.",       text: "We graduated and went to college together, and that's where we really got close.", photo: "story-2021.jpg" },
    { when: "College years",          title: "Still here.",                 text: "Even when the friend group drifted apart, our friendship stayed." },
    { when: "Late 2024 – early 2025", title: "A quiet stretch.",            text: "We stopped talking for a little while." },
    { when: "Feb 23, 2026",           title: "I reached out.",              text: "I told you I missed having you in my life and wanted to talk and hang out again. Best text I ever sent." },
    { when: "Apr 19, 2026",           title: "You told me.",                text: "At the Cypress Village pop-up, you told me you had feelings for me.", photo: "story-cypress.jpg" },
    { when: "Apr 22, 2026",           title: "Our first date.",             text: "", photo: "story-first-date.jpg" },
    { when: "Early June 2026",        title: "I love you.",                 text: "The first \"dooset daram.\"" },
    { when: "June 6, 2026",           title: "Will you be my girlfriend?",  text: "At Lonsdale Quay, around 9:30 PM. You said yes.", photo: "story-june6.jpg" },
    { when: "Dec 6, 2026",            title: "Six months.",                 text: "And this is just the beginning…", photo: "story-6months.jpg" },
  ],
  storyEnd: "To be continued… 🤍",

  /* ---------- Our Places map ----------
     lat/lng checked against map listings (Dec 2026). Change any of them freely. */
  places: [
    { name: "Ambleside Beach",          lat: 49.3234, lng: -123.1500, note: "One of our favorite spots. Also where we first went out to talk after we both decided to move forward.", photo: "place-ambleside.jpg" },
    { name: "Lonsdale Quay",            lat: 49.3104, lng: -123.0818, note: "One of our favorite spots, and where I asked you to be my girlfriend 💍", photo: "place-lonsdale.jpg" },
    { name: "Cypress Village pop-up",   lat: 49.3484, lng: -123.2216, note: "Where you told me you had feelings for me.", photo: "place-cypress.jpg" },
    { name: "Oxford St by Mountain Hwy", lat: 49.3056, lng: -123.0300, note: "Our parking-and-talking spot (by Stuffies).", photo: "place-oxford.jpg" },
    { name: "Lower Seymour Conservation Reserve", lat: 49.3504, lng: -123.0148, note: "Chilling, movies in the back of the car.", photo: "place-seymour.jpg" },
    { name: "English Bay",              lat: 49.2863, lng: -123.1435, note: "Fireworks in July 🎆", photo: "place-englishbay.jpg" },
    // Breka has two downtown spots. This pin is 812 Bute St.
    // If it was Davie St instead, use lat: 49.2786, lng: -123.1290
    { name: "Breka Bakery, downtown",   lat: 49.2856, lng: -123.1272, note: "Your birthday. You became my wallpaper.", photo: "place-breka.jpg" },
  ],

  /* ---------- Bucket list ----------
     done: true + doneDate to tick something off here.
     (She can also tap items on her phone; that's saved on her phone only.)
     featured: true gives it the big card with the little plane. */
  bucket: [
    { text: "Travel Europe together", emoji: "🇪🇺", featured: true },
    { text: "Our first trip together", emoji: "✈️" },
    { text: "Watch the sunset somewhere new", emoji: "🌅" },
    { text: "Celebrate our 1-year anniversary", emoji: "🎉" },
    { text: "Watch fireworks together", emoji: "🎆", done: true, doneDate: "English Bay, July 2026" },
    { text: "Dress up as a duo", emoji: "🦸", done: true, doneDate: "Superman & Superwoman, October 2026" },
    { text: "Car movie night", emoji: "🎬", done: true, doneDate: "November 2026" },
    // [PLACEHOLDER] slots: fill in the text and they appear. Empty ones are hidden.
    { text: "", emoji: "" },
    { text: "", emoji: "" },
    { text: "", emoji: "" },
  ],

  /* ---------- Our Words (flip cards) ---------- */
  words: [
    { word: "Azizedelam", fa: "عزیزِ دلم", meaning: "dear of my heart", note: "What I call you when nothing else is big enough." },
    { word: "Eshghe man", fa: "عشقِ من",  meaning: "my love",          note: "Simple, true, and all yours." },
    { word: "Nafase man", fa: "نفسِ من",  meaning: "my breath",        note: "Because you're as necessary as breathing." },
    { word: "Azizam",     fa: "عزیزم",    meaning: "my dear",          note: "My favorite word, especially when you say it." },
    { word: "Joonam",     fa: "جونم",     meaning: "my life / my dear", note: "The answer whenever you call my name." },

    // ---- Jefferson: delete this one block to remove the card ----
    { word: "Jefferson 👀", fa: "", meaning: "you know 😏", note: "" },
    // ---- end Jefferson ----

    // [PLACEHOLDER] slots for more inside jokes. Empty ones are hidden.
    { word: "", fa: "", meaning: "", note: "" },
    { word: "", fa: "", meaning: "", note: "" },
  ],

  /* ---------- Song of the month (optional) ----------
     The section stays hidden until at least one song is filled in.
     spotify: paste the Spotify share link of a track
     youtube: or a YouTube link
     Example:
     { month: "June", title: "Song name", artist: "Artist", spotify: "https://open.spotify.com/track/xxxxxxxx" },
  */
  songs: [
  ],

  /* ---------- Extra gallery photos (optional) ----------
     Add file names like "gallery-1.jpg". Missing ones are skipped. */
  gallery: [
  ],
};
