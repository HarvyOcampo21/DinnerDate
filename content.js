/* =====================================================================
   💌  YOUR PERSONAL CONTENT  —  this is the only file you need to edit
   =====================================================================
   RULES
   1. Change only the words between the quotes.
   2. Keep the quotes and the comma at the end of each line.
   3. Short text:  "like this"
      Several lines:  `use backticks
      like this` (the key above Tab on most keyboards)
   4. Emojis are welcome. 💕
   5. Write {partner}, {nickname} or {me} anywhere and the name is filled in.
   6. Leave something as "" to hide it.
   ===================================================================== */

window.CONTENT = {

  /* ---------- 1. PERSONAL INFORMATION ---------- */
  personal: {
    myName: "Your Name",
    partnerName: "Sachika",
    myNickname: "",                // signs your letters; if "", myName is used
    partnerNickname: "my love",    // used by {nickname}
    anniversaryDate: ""            // e.g. "14 February 2022"
  },

  /* ---------- 2. OPENING LOVE LETTER ---------- */
  opening: {
    welcomeSmall: "For someone special...",
    welcomeMessage: "I made a little something for you.",
    openButton: "Open Your Letter 💌",
    letterGreeting: "Dear {partner},",
    letterBody: `I wanted to give you more than an ordinary invitation.

So come with me for a minute, through a few of my favorite moments of us.
There is a question waiting at the end. 💕`,
    letterSignOff: "Always yours,",
    letterButton: "Walk with me →",

    // Little hidden notes. Tapping the tiny ✦ marks reveals them one by one.
    secretMessages: [
      "Psst... I still get butterflies. 🦋",
      "You found a secret. You're my favorite one. 💛",
      "I'd choose you again, every single time."
    ]
  },

  /* ---------- 3. MEMORY LANE ----------
     Put your photos in  assets/photos/  and write the exact file name here.
     To add a memory: copy one whole { ... }, block and paste it below.
     To remove one: delete its whole { ... }, block.                        */
  memoryLane: {
    heading: "Our Memory Lane",
    intro: "Before our next date, let's revisit some of my favorite memories of us.",
    continueButton: "Continue Our Story →",
    memories: [
      {
        photo: "memory-01.jpg",
        title: "Where It All Began",
        date: "Date of this memory",
        caption: "The day our story started.",
        story: "Write what you remember: where you were, what they wore, what you were thinking."
      },
      {
        photo: "memory-02.jpg",
        title: "One of My Favorite Days",
        date: "Date of this memory",
        caption: "Some moments just stay with you forever.",
        story: "Why is this day still on your mind? Tell them here."
      },
      {
        photo: "memory-03.jpg",
        title: "Us Against the World",
        date: "Date of this memory",
        caption: "My favorite person, always.",
        story: "A time you got through something together, or simply felt like a team."
      },
      {
        photo: "memory-04.jpg",
        title: "More Than Just a Photo",
        date: "Date of this memory",
        caption: "Every picture holds a story I never want to forget.",
        story: "The story behind the picture that only the two of you know."
      }
    ]
  },

  /* ---------- 4. THINGS I LOVE ABOUT YOU ----------
     Add or remove lines freely. Three to five cards look best.   */
  loveCards: {
    heading: "Little Things I Love About You",
    hint: "Tap to reveal ❤️",
    messages: [
      "Your smile makes even ordinary days feel special.",
      "You're my favorite person to make memories with.",
      "Life feels warmer with you beside me.",
      "Every moment with you is worth keeping."
    ],
    finishedText: "But there's one more thing...",
    revealButton: "Reveal My Invitation 💖"
  },

  /* ---------- 5. DINNER INVITATION ---------- */
  dinner: {
    eyebrow: "You're Invited",
    title: "A Romantic Dinner for Two",
    message: "Let's make another beautiful memory together.",
    date: "Monday, 21 December",            // e.g. "Saturday, 14 February"
    time: "7:00 PM",            // e.g. "8:00 PM"
    restaurantName: "Rowley's Steakhouse Restaurant",
    restaurantAddress: "Level P3, Central Park Towers - Zaa'beel Second - DIFC - Dubai",
    googleMapsLink: "https://maps.app.goo.gl/BGEhPquz5piCh4nm8",               // paste the "Share" link from Google Maps
    dressCode: "Already saw your dress haha",          // "" hides it

    /* Countdown: year-month-day T hour:minute (24-hour), then time zone.
       Example for 8 PM in Dubai:  "2027-02-14T20:00:00+04:00"
       Leave "" for no countdown.                                        */
    countdownDateTime: "2026-12-21T19:00:00+04:00",
    nextButton: "One last question →"
  },

  /* ---------- 6. FINAL RESPONSE ---------- */
  finale: {
    question: "Will you go on a dinner date with me?",
    yesButton: "Yes, of course! ❤️",
    thinkButton: "Let me think 🤭",
    // Shown in turn each time "Let me think" is tapped
    playfulResponses: [
      "Take your time, my love. 💕",
      "No rush. I'll be right here, being hopeful. 🥹",
      "Think about the dessert while you decide. 🍰"
    ],
    acceptanceMessage: "It's a date! ❤️",
    celebrationMessage: "I can't wait to make another beautiful memory with you.",
    finalLetter: `{partner}, thank you for saying yes, today and all the days before it.
My favorite place is still wherever you are.`,
    // The site has no server, so this button lets your partner send you the answer.
    sendButton: "Message me on WhatsApp 💌",
    sendText: "Yes! It's a date ❤️",
    whatsappNumber: "971525023052",   // with country code, digits only
    openWhatsAppOnYes: true,          // opens WhatsApp by itself after "Yes"
    replayButton: "Replay our story ↺"
  },

  /* ---------- 7. MUSIC ----------
     Put your song in  assets/audio/                                    */
  music: {
    enabled: true,
    fileName: "romantic-music.mp3",
    volume: 0.3          // 0 = silent, 1 = full
  }
};
