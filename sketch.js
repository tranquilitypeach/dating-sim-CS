let LucasAffection = 0;
let JamesAffection = 0;
let JaiAffection   = 0;

let buttons       = [];
let dialogueIndex = 0;
let shownText     = "";
let charIndex     = 0;
let currentScene;

// --- GAME STATE: "title" | "game" | "end" ---
let gameState = "title";

// --- SPRITE / BG SYSTEM ---
let sprites     = {};
let backgrounds = {};
let currentBg   = "";

// --- MUSIC SYSTEM ---
let musicTracks  = {};
let currentTrack = "";
let fadeOutTrack = "";
let fadeInTrack  = "";
let fadeProgress = 1;
let FADE_SPEED   = 0.008;

// --- SFX ---
let sfxChoice;
let sfxRain;

// --- AFFECTION POPUP ---
let affectionPopup = { visible: false, alpha: 0, amount: 0, negative: false };

// --- GLITCH EFFECT ---
let glitchEffect = { active: false, timer: 0, duration: 250 };
let glitchChars  = "!@#$%^&*<>?/\\|~`0123456789ABCXZ♥★☆∞≠±§";

// --- ERROR MSG ---
let errorMsg  = { visible: false, alpha: 0, lines: [], charIdx: 0, timer: 0 };
let errorPool = [
  ["ERROR: affection.value = undefined", "> rerouting emotional input...", "[ ♥ restored ]"],
  ["WARNING: sentiment overflow",         "> flushing cache...",           "[ stable ]"],
  ["EXCEPTION: logic.exe has stopped",   "> running diagnostics...",      "[ recovered ]"],
  ["NULL REFERENCE: feelings not found", "> searching...",                 "[ found anyway ]"],
  ["CRITICAL: heart.rate spiking",       "> attempting cooldown...",       "[ failed. continuing. ]"]
];

// --- TITLE SCREEN ---
let titleParticles  = [];
let titleGlitchTimer = 0;
let titleErrorMsg   = { visible: false, lines: [], charIdx: 0, timer: 0, alpha: 255 };
let titleErrorPool  = [
  ["SYSTEM: new_game.exe loading...",  "> initialising characters...", "[ press any key to begin ]"],
  ["WARNING: feelings detected ahead", "> proceed with caution...",    "[ press any key to continue ]"],
  ["LOADING: route_selection.js",      "> compiling emotional data...", "[ press any key ]"]
];

// --- END CARD ---
let endCardAlpha  = 0;
let endCardFadeIn = false;
let endCardTimer  = 0;

// ============================================================
// SCENES
// ============================================================
let scenes = {

  // ----------------------------------------------------------
  // INTRO
  // ----------------------------------------------------------
  intro: {
    bg:    "blackBoard",
    music: "mainTheme",
    lines: [
      { speaker: "Professor", text: "Alright everyone, the final project for this term will be a group assignment. You'll all be working in groups of four for your final design project.", sprite: "professorSprite1" },
      { speaker: "Professor", text: "Yes, I know, group work.", sprite: "professorSprite3" },
      { speaker: "MC",        text: "Is it too late to drop out of the class?", type: "thought", sprite: "professorSprite3" },
      { speaker: "Professor", text: "But you all need to learn to collaborate. It's an important skill!", sprite: "professorSprite2" },
      { speaker: "Professor", text: "Now, I've chosen the groups. You can check the course page for details.", sprite: "professorSprite3" },
      { speaker: "Professor", text: "Take a few minutes now to introduce yourselves and exchange contact information.", sprite: "professorSprite2" },
      { speaker: "Professor", text: "You only have 2 weeks for the project. Good luck!", sprite: "professorSprite1" },
      { speaker: "MC",        text: "God, just my luck. Why do professors love group assignments so much anyways??", type: "thought" },
      { speaker: "MC",        text: "Ugh whatever, let's just get this over with I guess...", type: "thought" },
      { speaker: "MC",        text: "Uh, hi, you're in my group, right? Nice to meet you." },
      { speaker: "?",         text: "...Hello.", sprite: "lucas11" },
      { speaker: "MC",        text: "Okay... maybe he's shy or something?", type: "thought", sprite: "lucas11" },
      { speaker: "MC",        text: "What's your name?" },
      { speaker: "Lucas",     text: "Lucas.", sprite: "lucas1" },
      { speaker: "MC",        text: "Why does it feel like I'm interrogating him?", type: "thought", sprite: "lucas6" }
    ],
    choices: [
      { text: "What's your major?",            next: "majorResponse" },
      { text: "How are you liking this class?", next: "classResponse" }
    ]
  },

  majorResponse: {
    lines: [
      { speaker: "Lucas", text: "Computer science.", sprite: "lucas6" },
      { speaker: "Lucas", text: "Second year.",      sprite: "lucas1" },
      { speaker: "MC",    text: "Got it." },
      { speaker: "MC",    text: "Well, at least he'd be pretty useful in a group project.", type: "thought" }
    ],
    choices:  [],
    nextAuto: "scene2"
  },

  classResponse: {
    lines: [
      { speaker: "Lucas", text: "It's fine.", sprite: "lucas6" },
      { speaker: "MC",    text: "...Okay, cool." },
      { speaker: "MC",    text: "Can the other group members hurry up and just get here already.", type: "thought" }
    ],
    choices:  [],
    nextAuto: "scene2"
  },

  // ----------------------------------------------------------
  // SCENE 2
  // ----------------------------------------------------------
  scene2: {
    lines: [
      { speaker: "James", text: "Hey, you two are in my group right?", sprite: "james1" },
      { speaker: "MC",    text: "Finally. He seems normal at least??", type: "thought", sprite: "james1" },
      { speaker: "James", text: "I'm James. Fourth year business.", sprite: "james2" },
      { speaker: "James", text: "What about you guys?", sprite: "james3" },
      { speaker: "Lucas", text: "Oh, a Business student. Yeah, we're cooked.", sprite: "lucas10" },
      { speaker: "James", text: "....What is that supposed to mean?", sprite: "james2" },
      { speaker: "MC",    text: "Great. We've known each other for twelve seconds and somehow things are already falling apart.", type: "thought" },
      { speaker: "Lucas", text: "I think it's obvious.", sprite: "lucas7" }
    ],
    choices: [
      { text: "Let's just survive this and get a decent grade.", next: "diplomaticResponse" },
      { text: "His skills could be helpful too, right?",         next: "optimisticResponse" }
    ]
  },

  diplomaticResponse: {
    lines: [
      { speaker: "Lucas", text: "I guess you're right.", sprite: "lucas1" },
      { speaker: "James", text: "Wow, low expectations already?", sprite: "james2" },
      { speaker: "James", text: "Makes sense I guess.", sprite: "james6" }
    ],
    choices:  [],
    nextAuto: "scene3"
  },

  optimisticResponse: {
    lines: [
      { speaker: "Lucas", text: "Not really.", sprite: "lucas10" }
    ],
    choices:  [],
    nextAuto: "scene3"
  },

  // ----------------------------------------------------------
  // SCENE 3
  // ----------------------------------------------------------
  scene3: {
    lines: [
      { speaker: "James", text: "I'm choosing to ignore the negativity. Growth mindset.", sprite: "james1" },
      { speaker: "Lucas", text: "That is not what that means.", sprite: "lucas10" },
      { speaker: "?",     text: "Hey, sorry, am I late?", sprite: "jai1" },
      { speaker: "MC",    text: "No, you're good. Just getting started." },
      { speaker: "?",     text: "Oh, thank god. I was already preparing my apology speech haha...", sprite: "jai3" },
      { speaker: "Jai",   text: "I'm Jai, by the way.", sprite: "jai3" },
      { speaker: "MC",    text: "Maybe we're not doomed after all.", type: "thought" },
      { speaker: "James", text: "Nice to meet you Jai. I'm James, 4th year business. What about you?", sprite: "james2" },
      { speaker: "Jai",   text: "Oh nice! 2nd year Psych.", sprite: "jai3" },
      { speaker: "Lucas", text: "...I'm Lucas.", sprite: "lucas1" },
      { speaker: "James", text: "Oh, he can speak after all.", sprite: "james7" },
      { speaker: "Lucas", text: "Watch your mouth, freeloader.", sprite: "lucas10" },
      { speaker: "James", text: "Ha, freeloader? We haven't even started the project. I have useful skills too you know?", sprite: "james1" },
      { speaker: "Lucas", text: "I'm sure learning to colour inside the lines is going to be really helpful.", sprite: "lucas7" },
      { speaker: "MC",    text: "Are we sure these two are actually adults?", type: "thought" },
      { speaker: "James", text: "I'm going to pretend like I didn't hear that.", sprite: "james6" },
      { speaker: "James", text: "Alright anyway, before we leave we should probably exchange contacts.", sprite: "james1" },
      { speaker: "James", text: "Starting with you.", sprite: "james9" },
      { speaker: "MC",    text: "Huh?" },
      { speaker: "James", text: "Can I get your number?", sprite: "james3" }
    ],
    choices: [
      { text: "You're bold for someone who just met me.", next: "boldResponse" },
      { text: "Sure, but only for the project.",          next: "coldResponse" }
    ]
  },

  boldResponse: {
    lines: [
      { speaker: "James", text: "Bold works. Gets results faster.", sprite: "james1" },
      { speaker: "Lucas", text: "Or gets you blocked faster.", sprite: "lucas7" }
    ],
    choices:  [],
    nextAuto: "scene4"
  },

  coldResponse: {
    lines: [
      { speaker: "James", text: "Of course. Strictly professional.", sprite: "james6" },
      { speaker: "James", text: "I'm hurt you'd think otherwise.", sprite: "james2" },
      { speaker: "Lucas", text: "No one thought otherwise.", sprite: "lucas10" }
    ],
    choices:  [],
    nextAuto: "scene4"
  },

  // ----------------------------------------------------------
  // SCENE 4
  // ----------------------------------------------------------
  scene4: {
    lines: [
      { speaker: "Jai",   text: "Let's just make a group chat instead.", sprite: "jai3" },
      { speaker: "Lucas", text: "Good idea. That'll keep things organized.", sprite: "lucas1" },
      { speaker: "MC",    text: "I guess they're not totally braindead.", type: "thought" },
      { speaker: "Jai",   text: "We can discuss our project topic later.", sprite: "jai2" },
      { speaker: "James", text: "Good idea. I think that's enough for today.", sprite: "james2" },
      { speaker: "Lucas", text: "We have a direction at least.", sprite: "lucas6" },
      { speaker: "Jai",   text: "Yeah, this was actually really productive!", sprite: "jai3" },
      { speaker: "MC",    text: "We'll meet again tomorrow?" },
      { speaker: "James", text: "Library?", sprite: "james1" },
      { speaker: "Lucas", text: "Same time.", sprite: "lucas6" },
      { speaker: "Jai",   text: "Works for me.", sprite: "jai3" },
      { speaker: "MC",    text: "Alright. See you guys then." },
      { speaker: "",      text: "The group slowly packs up, conversations fading into the background..." },
      { speaker: "MC",    text: "Well, they seem somewhat competent at least.", type: "thought" },
      { speaker: "MC",    text: "Still... two weeks with them.", type: "thought" },
      { speaker: "MC",    text: "This is going to be interesting.", type: "thought" }
    ],
    choices:  [],
    nextAuto: "scene5"
  },

  // ----------------------------------------------------------
  // SCENE 5
  // ----------------------------------------------------------
  scene5: {
    bg: "classroom",
    lines: [
      { speaker: "MC",    text: "Sorry, I'm here." },
      { speaker: "James", text: "All good. We just got here too.", sprite: "james2" },
      { speaker: "Lucas", text: "We should probably start soon if we want to stay on schedule.", sprite: "lucas6" },
      { speaker: "Jai",   text: "Hi! Good to meet you properly.", sprite: "jai3" },
      { speaker: "MC",    text: "Yeah, nice to meet you guys." },
      { speaker: "James", text: "So, we need to decide on our project direction today.", sprite: "james1" },
      { speaker: "Lucas", text: "Preferably something measurable. Easier to analyze.", sprite: "lucas6" },
      { speaker: "Jai",   text: "Maybe something related to study habits or productivity?", sprite: "jai2" },
      { speaker: "James", text: "That could work if we define it properly.", sprite: "james2" },
      { speaker: "Jai",   text: "I can look for examples or sources if that helps.", sprite: "jai3" },
      { speaker: "MC",    text: "Okay, so we're aiming for something structured but still flexible enough to research." }
    ],
    choices: [
      { text: "Focus on something highly structured and data-driven.", next: "ChoiceLucas" },
      { text: "Focus on interpretation and broader analysis.",          next: "ChoiceJames" },
      { text: "Focus on user experience and accessibility first.",      next: "ChoiceJai" }
    ]
  },

  ChoiceLucas: {
    lines: [
      { speaker: "Lucas", text: "That makes analysis more straightforward.", sprite: "lucas1" },
      { speaker: "James", text: "As long as we don't overcomplicate the dataset.", sprite: "james2" },
      { speaker: "Jai",   text: "Clear structure will help a lot.", sprite: "jai3" }
    ],
    choices:  [],
    nextAuto: "scene6"
  },

  ChoiceJames: {
    lines: [
      { speaker: "James", text: "That gives us more room to discuss findings.", sprite: "james1" },
      { speaker: "Lucas", text: "We still need consistent metrics.", sprite: "lucas6" },
      { speaker: "Jai",   text: "I think that balance could work well.", sprite: "jai3" }
    ],
    choices:  [],
    nextAuto: "scene6"
  },

  ChoiceJai: {
    lines: [
      { speaker: "Jai",   text: "That would make it easier to meet course requirements overall.", sprite: "jai3" },
      { speaker: "James", text: "We just need to make sure it's not just pretty but useful.", sprite: "james2" },
      { speaker: "Lucas", text: "Simplicity is fine if it's not vague.", sprite: "lucas6" }
    ],
    choices:  [],
    nextAuto: "scene6"
  },

  // ----------------------------------------------------------
  // SCENE 6
  // ----------------------------------------------------------
  scene6: {
    lines: [
      { speaker: "James", text: "We should divide tasks early so we're not overlapping work.", sprite: "james1" },
      { speaker: "Lucas", text: "I'll focus on programming and managing data.", sprite: "lucas6" },
      { speaker: "Jai",   text: "I can work on the user interface and optimize things.", sprite: "jai3" },
      { speaker: "MC",    text: "So I'll probably help connect everything together?" },
      { speaker: "James", text: "That would make sense.", sprite: "james2" },
      { speaker: "Lucas", text: "Yes, integration is important.", sprite: "lucas1" },
      { speaker: "Jai",   text: "That actually sounds like a key role.", sprite: "jai3" },
      { speaker: "MC",    text: "Okay. That's manageable." }
    ],
    choices: [
      { text: "Focus on clarity and strong explanation.",               next: "JamesLean" },
      { text: "Let's keep everything very structured and consistent.",  next: "LucasLean" },
      { text: "Focus on making it easy to understand for the audience.", next: "JaiLean" }
    ]
  },

  LucasLean: {
    lines: [
      { speaker: "Lucas", text: "Good. That should keep the project consistent.", sprite: "lucas1" },
      { speaker: "James", text: "Yeah, no unnecessary complexity.", sprite: "james2" },
      { speaker: "Jai",   text: "It'll probably be really clean this way.", sprite: "jai3" }
    ],
    choices:  [],
    nextAuto: "scene7"
  },

  JamesLean: {
    lines: [
      { speaker: "James", text: "This should make the analysis clearer overall.", sprite: "james1" },
      { speaker: "Lucas", text: "As long as the data is still solid.", sprite: "lucas6" },
      { speaker: "Jai",   text: "I think it'll be easy to present too.", sprite: "jai3" }
    ],
    choices:  [],
    nextAuto: "scene7"
  },

  JaiLean: {
    lines: [
      { speaker: "Jai",   text: "That makes it really accessible.", sprite: "jai3" },
      { speaker: "James", text: "We just need to make sure we don't oversimplify it.", sprite: "james2" },
      { speaker: "Lucas", text: "Agreed, but it's workable.", sprite: "lucas1" }
    ],
    choices:  [],
    nextAuto: "scene7"
  },

  // ----------------------------------------------------------
  // SCENE 7 + PARTNER CHOICE
  // ----------------------------------------------------------
  scene7: {
    lines: [
      { speaker: "James", text: "How do you think we should split the work though?", sprite: "james1" },
      { speaker: "MC",    text: "Maybe we should each focus on our parts, but still check in often?" },
      { speaker: "Lucas", text: "That works. As long as communication is clear.", sprite: "lucas6" },
      { speaker: "Jai",   text: "Yeah, we don't want things drifting apart last minute.", sprite: "jai2" },
      { speaker: "James", text: "Agreed. Deadlines will matter too.", sprite: "james2" },
      { speaker: "MC",    text: "Should we maybe split into pairs? It might make things easier to manage." },
      { speaker: "Lucas", text: "Pairing could help speed things up.", sprite: "lucas1" },
      { speaker: "Jai",   text: "And less overwhelming than juggling four people at once.", sprite: "jai3" },
      { speaker: "James", text: "Alright. That could work.", sprite: "james2" }
    ],
    choices:  [],
    nextAuto: "choose_your_partner"
  },

  choose_your_partner: {
    lines: [
      { speaker: "MC",    text: "So... who's working with who?" },
      { speaker: "Lucas", text: "We should decide now so we can start right away.", sprite: "lucas6" },
      { speaker: "James", text: "Go ahead. You can pick.", sprite: "james3" }
    ],
    choices: [
      { text: "Work with Lucas", next: "partnerLucas" },
      { text: "Work with James", next: "partnerJames" },
      { text: "Work with Jai",   next: "partnerJai" }
    ]
  },

  partnerLucas: {
    lines: [
      { speaker: "MC",    text: "I'll work with Lucas." },
      { speaker: "Lucas", text: "Alright. That makes sense.", sprite: "lucas1" },
      { speaker: "James", text: "You sure you won't regret this? I'm always here in case you change your mind~", sprite: "james7" },
      { speaker: "Lucas", text: "I don't think anyone would regret working with me.", sprite: "lucas7" },
      { speaker: "Jai",   text: "I think me and James will get a lot done together!", sprite: "jai3" },
      { speaker: "MC",    text: "Sounds like a plan then." }
    ],
    choices:  [],
    nextAuto: "lucasScene1"
  },

  partnerJames: {
    lines: [
      { speaker: "MC",    text: "I'll work with James." },
      { speaker: "James", text: "Good choice~", sprite: "james9" },
      { speaker: "Lucas", text: "At least I don't have to work with him.", sprite: "lucas10" },
      { speaker: "MC",    text: "Okay, I feel better about this already." }
    ],
    choices:  [],
    nextAuto: "jamesScene1"
  },

  partnerJai: {
    lines: [
      { speaker: "MC",    text: "I'll work with Jai." },
      { speaker: "Jai",   text: "Let's work hard!", sprite: "jai3" },
      { speaker: "Jai",   text: "We'll make sure it looks amazing.", sprite: "jai2" },
      { speaker: "James", text: "Just make sure it still has substance.", sprite: "james2" },
      { speaker: "Lucas", text: "As long as it functions properly.", sprite: "lucas6" },
      { speaker: "MC",    text: "We'll handle it." }
    ],
    choices:  [],
    nextAuto: "jaiRoute_placeholder"
  },


  jaiRoute_placeholder: {
    lines: [
      { speaker: "",    text: "You move to sit beside Jai, settling into a quieter corner." },
      { speaker: "MC",  text: "So... what's the plan?" },
      { speaker: "Jai", text: "Hmm...", sprite: "jai1" },
      { speaker: "Jai", text: "Well, I was thinking we could start by getting to know each other a bit.", sprite: "jai3" },
      { speaker: "MC",  text: "That doesn't sound very productive." },
      { speaker: "Jai", text: "I think it is.", sprite: "jai2" },
      { speaker: "Jai", text: "Better teamwork that way.", sprite: "jai3" },
      { speaker: "MC",  text: "He has a point. I can only imagine what a mess Lucas and James are together right now.", type: "thought" },
      { speaker: "Jai", text: "So?", sprite: "jai1" },
      { speaker: "Jai", text: "Where do we start?", sprite: "jai3" },
      { speaker: "",    text: "You open your mouth to respond—" },
      { speaker: "",    text: "But the moment lingers, like something just about to begin." },
      { speaker: "",    text: "..." },
      { speaker: "",    text: "This route is currently in development." },
      { speaker: "",    text: "Looks like you'll have to come back to spend more time with Jai." },
      { speaker: "MC",  text: "I have to be forced to work with Lucas or James now? Don't do this to me." },
      { speaker: "Jai", text: "Oh cmon don't be like that. The developer needs a break too!", sprite: "jai2" },
      { speaker: "Jai", text: "I'll be waiting~", sprite: "jai3" }
    ],
    choices:  [],
    nextAuto: "choose_your_partner"
  },


  jamesScene1: {
    lines: [
      { speaker: "MC",    text: "Alright, we should probably find a spot to study." },
      { speaker: "James", text: "Hmm... no.", sprite: "james1" },
      { speaker: "MC",    text: "...No?" },
      { speaker: "James", text: "Get your things. You're not studying today.", sprite: "james3" },
      { speaker: "MC",    text: "That's not how assignments work." },
      { speaker: "James", text: "It is if I say it is.", sprite: "james1" },
      { speaker: "MC",    text: "That's not reassuring." },
      { speaker: "James", text: "Good~", sprite: "james7" },
      { speaker: "MC",    text: "He starts walking before I can respond properly.", type: "thought" },
      { speaker: "MC",    text: "Not rushing. Just certain. Like the decision was already made before I arrived.", type: "thought" },
      { speaker: "MC",    text: "So... where are we going?" },
      { speaker: "James", text: "You'll see~", sprite: "james9" },
      { speaker: "James", text: "In any case, it's better than just sitting here twiddling our thumbs and pretending to be productive.", sprite: "james1" },
      { speaker: "MC",    text: "We weren't pretending.", type: "thought" },
      { speaker: "MC",    text: "...at least I wasn't.", type: "thought" },
      { speaker: "MC",    text: "This is a date, isn't it?" },
      { speaker: "James", text: "Call it whatever you'd like. Now come with me.", sprite: "james3" },
      { speaker: "MC",    text: "It's definitely a date.", type: "thought" }
    ],
    choices: [
      { text: "Go along with him.",          next: "jamesScene1_follow" },
      { text: "Ask why he changed plans.",    next: "jamesScene1_probe_soft" },
      { text: "Insist on studying.",          next: "jamesScene1_insist" },
      { text: "Slow your pace to match his.", next: "jamesScene1_observe" }
    ]
  },

  jamesScene1_follow: {
    bg: "school",
    lines: [
      { speaker: "MC",    text: "Alright. Lead the way then." },
      { speaker: "James", text: "Oh? You're not going to fight my decision then?", sprite: "james1" },
      { speaker: "MC",    text: "Would it change anything?" },
      { speaker: "James", text: "...", sprite: "james6" },
      { speaker: "James", text: "It wouldn't.", sprite: "james6" },
      { speaker: "MC",    text: "Then I'll save my energy." },
      { speaker: "MC",    text: "He glances at me briefly. It's not surprise. More like recalibration.", type: "thought" },
      { speaker: "James", text: "Though I have to say, you're quieter than I expected hm?", sprite: "james2" },
      { speaker: "MC",    text: "Is that a problem?" },
      { speaker: "James", text: "Of course not~ As they say, words are like coupons. Use too many, and people stop taking you seriously.", sprite: "james1" },
      { speaker: "MC",    text: "I don't know anyone who says that." },
      { speaker: "James", text: "I made that up. But it doesn't make it incorrect does it?", sprite: "james7" },
      { speaker: "MC",    text: "I... I guess not." }
    ],
    choices: [
      { text: "Notice his pacing and match it.", next: "james_attunement" },
      { text: "Ask what he expected from you.", next: "jamesScene1_probe_soft" }
    ]
  },

  jamesScene1_probe_soft: {
    bg: "school",
    lines: [
      { speaker: "MC",    text: "You didn't really give me a choice back there." },
      { speaker: "James", text: "I did.", sprite: "james1" },
      { speaker: "MC",    text: "When?" },
      { speaker: "James", text: "Just now.", sprite: "james2" },
      { speaker: "MC",    text: "That's not an answer. That's a reframing.", type: "thought" },
      { speaker: "MC",    text: "Why change plans so suddenly?" },
      { speaker: "James", text: "Because I can't stand the thought of being in the same air as Lucas right now.", sprite: "james6" },
      { speaker: "MC",    text: "I mean we could just—" },
      { speaker: "James", text: "Too late for that now! Don't worry, we'll just take a break.", sprite: "james3" },
      { speaker: "MC",    text: "Oh, thanks." },
      { speaker: "James", text: "Of course. Studying wasn't going to help either of us right now anyway. Better to get some fresh air!", sprite: "james2" },
      { speaker: "MC",    text: "That 'either of us' sits oddly.", type: "thought" },
      { speaker: "MC",    text: "Sounds good then." },
      { speaker: "James", text: "Glad you agree.", sprite: "james1" }
    ],
    choices: [
      { text: "Let it go and follow.",   next: "james_attunement" },
      { text: "Press gently once more.", next: "james_probe2" }
    ]
  },

  jamesScene1_insist: {
     bg: "school",
    lines: [
      { speaker: "MC",    text: "I just think we should go back and study. We can still get a lot done." },
      { speaker: "James", text: "Oh, sorry. I didn't realise you just wanted to focus today.", sprite: "james6" },
      { speaker: "MC",    text: "Yeah, it is due in 2 weeks. Better we be productive." },
      { speaker: "James", text: "Fair enough, let's go back.", sprite: "james2" },
      { speaker: "MC",    text: "He's smiling but...", type: "thought" },
      { speaker: "MC",    text: "Something about his expression feels hollow.", type: "thought" },
      { speaker: "MC",    text: "It feels like I've just kicked a puppy.", type: "thought" },
      { speaker: "James", text: "Do you just wanna go back to the library then?", sprite: "james6" }
    ],
    choices: [
      { text: "Get back to studying.", next: "james_rejection_end" },
      { text: "Change your mind.",     next: "james_change_mind" }
    ]
  },

  james_change_mind: {
     bg: "school",
    lines: [
      { speaker: "MC",    text: "Nevermind. I changed my mind. Let's go." },
      { speaker: "James", text: "Oh? I thought you said we had to focus on the assignment.", sprite: "james2" },
      { speaker: "MC",    text: "For a second, his eyes lit up.", type: "thought" },
      { speaker: "MC",    text: "I just realized we have more than enough time. Plus, rest is crucial for productivity." },
      { speaker: "James", text: "You sound like Lucas.", sprite: "james7" },
      { speaker: "MC",    text: "Maybe I'm absorbing his personality through osmosis." },
      { speaker: "MC",    text: "That hollow expression is gone. He really didn't want to study that bad?", type: "thought" },
      { speaker: "MC",    text: "Still, it's nice to see him happy again." }
    ],
    choices:  [],
    nextAuto: "james_attunement"
  },

  james_rejection_end: {
     bg: "school",
    lines: [
      { speaker: "MC",    text: "We head back to the library together, but the air between us feels sharp, almost tense.", type: "thought" },
      { speaker: "James", text: "Um actually, I'm pretty tired. You can stay here, I'm just gonna go home.", sprite: "james6" },
      { speaker: "MC",    text: "What about the assignment?" },
      { speaker: "James", text: "Oh, yeah. I'll just do it at home and send you the files from my email.", sprite: "james2" },
      { speaker: "MC",    text: "But—" },
      { speaker: "James", text: "See you later then.", sprite: "james6" },
      { speaker: "",      text: "He leaves without another word, and the library feels colder in his absence." },
      { speaker: "MC",    text: "He seemed disappointed, upset, almost angry. His smile was so clearly fake, yet he just accepted it.", type: "thought" },
      { speaker: "MC",    text: "I hope me and James can still get along well...", type: "thought" }
    ],
    choices:  [],
    nextAuto: "route_end_james_bad"
  },

  jamesScene1_observe: {
     bg: "school",
    lines: [
      { speaker: "MC",    text: "I slow my steps a little without really deciding to.", type: "thought" },
      { speaker: "MC",    text: "He doesn't comment. Just adjusts. Like it was always the pace.", type: "thought" },
      { speaker: "James", text: "You walk slowly.", sprite: "james2" },
      { speaker: "MC",    text: "You walk fast." },
      { speaker: "James", text: "Fair.", sprite: "james6" },
      { speaker: "",      text: "A beat of quiet. Not uncomfortable — just two people existing at the same speed." },
      { speaker: "MC",    text: "I wasn't expecting him to just... accept that.", type: "thought" },
      { speaker: "James", text: "You know, most people try to keep up.", sprite: "james1" },
      { speaker: "MC",    text: "And?" },
      { speaker: "James", text: "And I usually let them fall behind.", sprite: "james2" },
      { speaker: "MC",    text: "That's kind of cruel." },
      { speaker: "James", text: "Maybe. But you didn't try to keep up.", sprite: "james6" },
      { speaker: "MC",    text: "So he slowed down for me?", type: "thought" }
    ],
    choices:  [],
    nextAuto: "james_attunement"
  },

  james_probe2: {
     bg: "school",
    lines: [
      { speaker: "MC",    text: "So, is this going anywhere?" },
      { speaker: "James", text: "What do you mean?", sprite: "james2" },
      { speaker: "MC",    text: "You know what I mean." },
      { speaker: "James", text: "Oh, well. It can if you want it to! I'm fine with whatever — I'm a 'go-with-the-flow' kind of guy, y'know?", sprite: "james3" },
      { speaker: "MC",    text: "He seems almost nervous.", type: "thought" },
      { speaker: "James", text: "I just... wanted to show you something nicer than a study table.", sprite: "james6" },
      { speaker: "MC",    text: "That's actually kind of sweet.", type: "thought" },
      { speaker: "MC",    text: "Alright. Show me then." }
    ],
    choices:  [],
    nextAuto: "james_attunement"
  },

  james_attunement: {
     bg: "school",
    lines: [
      { speaker: "MC",    text: "I start matching his pace without thinking, just letting him lead.", type: "thought" },
      { speaker: "MC",    text: "I just met him, but it feels like I can trust him.", type: "thought" },
      { speaker: "James", text: "You stopped questioning.", sprite: "james2" },
      { speaker: "MC",    text: "Was I supposed to keep asking?" },
      { speaker: "James", text: "Most people do.", sprite: "james6" },
      { speaker: "MC",    text: "You're not trying to abduct me are you?" },
      { speaker: "James", text: "I guess you'll just have to find out~", sprite: "james9" }
    ],
    choices: [
      { text: "Stay in silence with him.", next: "jamesScene1_end" },
      { text: "Ask where this is going.",  next: "james_probe2" }
    ]
  },

  jamesScene1_end: {
     bg: "blossoms",
    lines: [
      { speaker: "James", text: "We're here!", sprite: "james5" },
      { speaker: "MC",    text: "I slow down, looking around.", type: "thought" },
      { speaker: "MC",    text: "Cherry blossoms.", type: "thought" },
      { speaker: "MC",    text: "Soft scatters of pink against a vivid blue sky.", type: "thought" },
      { speaker: "MC",    text: "It's... breathtaking.", type: "thought" },
      { speaker: "MC",    text: "You picked this?" },
      { speaker: "James", text: "It was on the way.", sprite: "james2" },
      { speaker: "MC",    text: "That's a lie.", type: "thought" },
      { speaker: "MC",    text: "There's nothing else out here worth walking this far for.", type: "thought" },
      { speaker: "MC",    text: "It's beautiful." },
      { speaker: "James", text: "Just like you, right?~", sprite: "james9" }
    ],
    choices: [
      { text: "Bashful response.", next: "jamesScene1_bashful" },
      { text: "Teasing response.", next: "jamesScene1_teasing_response" }
    ]
  },

  jamesScene1_teasing_response: {
    lines: [
      { speaker: "MC",    text: "Flirting already? What's next, a proposal?" },
      { speaker: "James", text: "That's not what I—", sprite: "james2" },
      { speaker: "MC",    text: "Relax, I'm kidding. Thanks." },
      { speaker: "James", text: "...Anytime.", sprite: "james6" }
    ],
    choices:  [],
    nextAuto: "jamesScene1_final_scene"
  },

  jamesScene1_bashful: {
    lines: [
      { speaker: "MC",    text: "Oh... thank you." },
      { speaker: "James", text: "Aw, are you blushing? You're kinda cute, you know that?~", sprite: "james7" }
    ],
    choices:  [],
    nextAuto: "jamesScene1_final_scene"
  },

  jamesScene1_final_scene: {
    lines: [
      { speaker: "",      text: "He lets out a quiet laugh, hands slipping into his pockets as he walks a little ahead of you." },
      { speaker: "",      text: "Then he slows down — just enough for you to fall into step beside him." },
      { speaker: "James", text: "If I was going to take you somewhere, it couldn't be boring.", sprite: "james1" },
      { speaker: "MC",    text: "So this was intentional." },
      { speaker: "James", text: "Don't get ahead of yourself.", sprite: "james2" },
      { speaker: "",      text: "A petal lands on his shoulder. He doesn't notice." },
      { speaker: "",      text: "You reach out without thinking and brush it away." },
      { speaker: "James", text: "...Careful.", sprite: "james6" },
      { speaker: "MC",    text: "What?" },
      { speaker: "James", text: "If you keep doing things like that, I might start expecting it.", sprite: "james2" },
      { speaker: "MC",    text: "Expecting what?" },
      { speaker: "James", text: "That you'll keep paying attention to me.", sprite: "james6" },
      { speaker: "",      text: "His tone is light. Easy. Like everything he says." },
      { speaker: "",      text: "But he doesn't look at you when he says it." },
      { speaker: "",      text: "He smiles again — easy, practiced, a little too perfect." },
      { speaker: "",      text: "But this time, it lingers just a second longer than it needs to." }
    ],
    choices:  [],
    nextAuto: "jamesScene2"
  },

  jamesScene2: {
     bg: "school",
    lines: [
      { speaker: "",      text: "A few days later..." },
      { speaker: "",      text: "You spot James before he notices you." },
      { speaker: "",      text: "Leaning against the railing outside campus, staring at nothing in particular." },
      { speaker: "",      text: "He seems almost tense, or stressed." },
      { speaker: "MC",    text: "That's new.", type: "thought" },
      { speaker: "MC",    text: "You look busy." },
      { speaker: "James", text: "Do I?", sprite: "james2" },
      { speaker: "MC",    text: "Yes. That's why I said it." },
      { speaker: "",      text: "He huffs out a small laugh." },
      { speaker: "James", text: "Careful. You're getting good at reading me~", sprite: "james1" },
      { speaker: "MC",    text: "Someone has to." }
    ],
    choices: [
      { text: "Lighten the mood.", next: "jamesScene2_lighten" },
      { text: "Ask if he's okay.", next: "jamesScene2_checkin" }
    ]
  },

  jamesScene2_lighten: {
    lines: [
      { speaker: "MC",    text: "So what's the act today? Mysterious? Brooding?" },
      { speaker: "James", text: "Oh come on, you know I'm always both. I have to keep up the bad boy image, you know how it is.", sprite: "james7" },
      { speaker: "MC",    text: "Bad boy? Just the other day I could've sworn I saw your tail wagging." },
      { speaker: "James", text: "Shut up please.", sprite: "james6" },
      { speaker: "",      text: "He says it lightly." },
      { speaker: "",      text: "But his eyes flick to you like he's checking." }
    ],
    choices:  [],
    nextAuto: "jamesScene2_walk"
  },

  jamesScene2_checkin: {
    lines: [
      { speaker: "MC",    text: "Are you alright?" },
      { speaker: "James", text: "Wow. Straight to it.", sprite: "james2" },
      { speaker: "MC",    text: "You just seemed kind of out of it." },
      { speaker: "James", text: "Maybe I got bored.", sprite: "james1" },
      { speaker: "MC",    text: "Or maybe you're tired?" },
      { speaker: "",      text: "That one hits." },
      { speaker: "James", text: "...You notice too much.", sprite: "james6" },
      { speaker: "MC",    text: "If you're an open book, I'm going to read you." }
    ],
    choices:  [],
    nextAuto: "jamesScene2_walk"
  },

  jamesScene2_walk: {
     bg: "school",
    music: "jamesTheme",
    lines: [
      { speaker: "",      text: "You end up walking without deciding where to go." },
      { speaker: "",      text: "Side by side. Not quite close, not far either." },
      { speaker: "MC",    text: "You do this a lot?" },
      { speaker: "James", text: "What?", sprite: "james2" },
      { speaker: "MC",    text: "Disappear. You didn't show up to any of our library meetings and didn't talk on the group chat either." },
      { speaker: "",      text: "He glances at you." },
      { speaker: "James", text: "Only when I feel like it.", sprite: "james1" },
      { speaker: "MC",    text: "How convenient." },
      { speaker: "",      text: "A pause stretches between you." },
      { speaker: "MC",    text: "Do people ever get past that?" },
      { speaker: "James", text: "Past what?", sprite: "james2" },
      { speaker: "MC",    text: "The version of you that's always so... bubbly?" },
      { speaker: "James", text: "Bubbly?", sprite: "james1" },
      { speaker: "MC",    text: "You know what I mean." },
      { speaker: "James", text: "...Why would they need to?", sprite: "james6" }
    ],
    choices: [
      { text: "I want to know you.",      next: "james_mid_pull" },
      { text: "Forget it, just kidding.", next: "james_mid_deflect" }
    ]
  },

  james_mid_pull: {
    lines: [
      { speaker: "MC",    text: "Because I want to know you." },
      { speaker: "",      text: "He slows down slightly." },
      { speaker: "James", text: "You already do.", sprite: "james2" },
      { speaker: "MC",    text: "No. I know the version you show people." },
      { speaker: "James", text: "...That's enough isn't it?", sprite: "james6" },
      { speaker: "MC",    text: "Is it?" },
      { speaker: "",      text: "His jaw tightens just a little." },
      { speaker: "James", text: "What else would it be.", sprite: "james6" }
    ],
    choices:  [],
    nextAuto: "james_conflict"
  },

  james_mid_deflect: {
    lines: [
      { speaker: "MC",    text: "Nevermind, I was joking. Sorry." },
      { speaker: "James", text: "Good.", sprite: "james1" },
      { speaker: "",      text: "He smiles again." },
      { speaker: "MC",    text: "...Did that actually land wrong?", type: "thought" }
    ],
    choices:  [],
    nextAuto: "james_conflict"
  },

  james_conflict: {
    lines: [
      { speaker: "",      text: "You both stop without realizing it." },
      { speaker: "MC",    text: "You're pretty good at this." },
      { speaker: "James", text: "At what?", sprite: "james2" },
      { speaker: "MC",    text: "Not letting anyone in." },
      { speaker: "James", text: "...You think you're special?", sprite: "james6" },
      { speaker: "MC",    text: "No." },
      { speaker: "MC",    text: "I think there's something else." },
      { speaker: "",      text: "That hits harder than expected." },
      { speaker: "James", text: "You don't know anything.", sprite: "james6" },
      { speaker: "",      text: "A drop of rain lands between you." },
      { speaker: "",      text: "Then another." }
    ],
    choices:  [],
    nextAuto: "james_rain_main"
  },

  james_rain_main: {
     bg: "rainbg",
    rainStart: true,
    lines: [
      { speaker: "",      text: "The rain starts slow. Then all at once." },
      { speaker: "",      text: "Neither of you moves." },
      { speaker: "James", text: "You should go.", sprite: "rain5" },
      { speaker: "MC",    text: "Why?", sprite: "rain5" },
      { speaker: "MC",    text: "Something's not right.", type: "thought", sprite: "rain5" },
      { speaker: "MC",    text: "You have that hollow expression in your eyes again.", type: "thought", sprite: "rain5" },
      { speaker: "",      text: "He laughs. It's wrong.", sprite: "rain1" },
      { speaker: "James", text: "I'm fine.", sprite: "rain5" },
      { speaker: "",      text: "Rain soaks through everything now.", sprite: "rain5" },
      { speaker: "",      text: "His voice drops.", sprite: "rain5" },
      { speaker: "James", text: "What do you want from me?", sprite: "rain5" },
      { speaker: "MC",    text: "Nothing.", sprite: "rain5" },
      { speaker: "James", text: "...You make it hard.", sprite: "rain3" },
      { speaker: "MC",    text: "Make what hard?", sprite: "rain5" },
      { speaker: "James", text: "Keeping things normal.", sprite: "rain1" },
      { speaker: "",      text: "He laughs once. It breaks halfway.", sprite: "rain1" },
      { speaker: "James", text: "I don't usually... stay like this with people.", sprite: "rain3" },
      { speaker: "MC",    text: "Like what?", sprite: "rain3" },
      { speaker: "James", text: "Like. Whatever this is.", sprite: "rain3" },
      { speaker: "James", text: "It feels dangerous and exhilarating in a weird way. Like learning how to ride a bicycle.", sprite: "rain1" },
      { speaker: "James", text: "I just think I need to be alone for a bit.", sprite: "rain5" }
    ],
    choices: [
      { text: "Stay close.",     next: "james_emotional_vent", affectionRequired: 15 },
      { text: "Give him space.", next: "james_space_end" }
    ]
  },

  james_space_end: {
    lines: [
      { speaker: "MC",    text: "I'll give you some space then. Sorry.", sprite: "rain5" },
      { speaker: "James", text: "I'd appreciate that.", sprite: "rain1" },
      { speaker: "James", text: "Working together with you is always really fun. Thanks for listening to me.", sprite: "rain1" },
      { speaker: "MC",    text: "Anytime.", sprite: "rain1" },
      { speaker: "",      text: "He nods once, the practiced smile returning — softer this time.", sprite: "rain1" },
      { speaker: "MC",    text: "It doesn't feel like goodbye.", type: "thought" },
      { speaker: "MC",    text: "More like a pause.", type: "thought" }
    ],
    choices:  [],
    nextAuto: "route_end_james_neutral"
  },

  james_emotional_vent: {
    lines: [
      { speaker: "",      text: "He looks away like the ground might answer him.", sprite: "rain3" },
      { speaker: "James", text: "People usually like me... in small doses.", sprite: "rain3" },
      { speaker: "MC",    text: "That's not true.", sprite: "rain3" },
      { speaker: "James", text: "It is.", sprite: "rain3" },
      { speaker: "",      text: "Rain hits harder now. Everything slightly louder.", sprite: "rain3" },
      { speaker: "James", text: "I'm good at... first impressions.", sprite: "rain3" },
      { speaker: "James", text: "After that, I don't really know what I'm supposed to be.", sprite: "rain3" },
      { speaker: "MC",    text: "You're just you.", sprite: "rain3" },
      { speaker: "James", text: "That's what I'm afraid of.", sprite: "rain3" },
      { speaker: "",      text: "Silence.", sprite: "rain3" },
      { speaker: "James", text: "You see this version of me and think it's real.", sprite: "rain3" },
      { speaker: "James", text: "But I don't even show it to people who know me longer.", sprite: "rain3" },
      { speaker: "MC",    text: "Why?", sprite: "rain3" },
      { speaker: "",      text: "A pause that stretches too far.", sprite: "rain3" },
      { speaker: "James", text: "Because I don't think it fits anywhere.", sprite: "rain3" }
    ],
    choices:  [],
    nextAuto: "james_core_confession"
  },

  james_core_confession: {
    lines: [
      { speaker: "James", text: "I always feel like I'm one conversation away from being figured out.", sprite: "rain3" },
      { speaker: "MC",    text: "Figured out how?", sprite: "rain3" },
      { speaker: "James", text: "That I'm not actually as put together as I look.", sprite: "rain3" },
      { speaker: "James", text: "That I'm just performing something that works until it doesn't.", sprite: "rain3" },
      { speaker: "",      text: "His voice drops.", sprite: "rain3" },
      { speaker: "James", text: "And when it doesn't, people leave.", sprite: "rain3" },
      { speaker: "MC",    text: "Have I left?", sprite: "rain3" },
      { speaker: "James", text: "I don't know.", sprite: "rain3" }
    ],
    choices: [
      { text: "I'm not going anywhere.",        next: "james_stability_response" },
      { text: "You're not performing with me.", next: "james_stability_response" }
    ]
  },

  james_stability_response: {
    lines: [
      { speaker: "MC",    text: "I'm not going anywhere.", sprite: "rain5" },
      { speaker: "",      text: "He exhales like he didn't realize he was holding his breath.", sprite: "rain5" },
      { speaker: "James", text: "You say that like it's easy.", sprite: "rain4" },
      { speaker: "MC",    text: "It is. With you.", sprite: "rain5" },
      { speaker: "",      text: "That hits differently.", sprite: "rain5" },
      { speaker: "James", text: "...That's unfair.", sprite: "rain4" },
      { speaker: "MC",    text: "Why?", sprite: "rain5" },
      { speaker: "James", text: "Because I want to believe you too much.", sprite: "rain5" }
    ],
    choices:  [],
    nextAuto: "james_hug_branch"
  },

  james_hug_branch: {
    lines: [
      { speaker: "",      text: "You step closer instead of answering.", sprite: "rain5" },
      { speaker: "",      text: "The space between you collapses quietly.", sprite: "rain5" },
      { speaker: "James", text: "...Don't.", sprite: "rain5" },
      { speaker: "MC",    text: "Why?", sprite: "rain5" },
      { speaker: "James", text: "Because if you do that...", sprite: "rain5" },
      { speaker: "",      text: "He stops.", sprite: "rain5" },
      { speaker: "",      text: "Like he can't finish the sentence without losing something.", sprite: "rain5" },
      { speaker: "James", text: "...I won't be able to pretend I don't care.", sprite: "rain5" },
      { speaker: "",      text: "That's it. The final crack.", sprite: "rain5" },
      { speaker: "",      text: "It's not sudden. It's decided.", sprite: "rain5" },
      { speaker: "",      text: "You wrap your arms around his sturdy frame, rubbing soothing circles on the back of his rain-soaked shirt." },
      { speaker: "James", text: "Stay with me." },
      { speaker: "",      text: "He smiles again. This time it feels certain, and sincere." }
    ],
    choices:  [],
    nextAuto: "route_end_james_romance"
  },

  // James end cards
  route_end_james_romance: { endCard: true, music: "endTheme", endArt: null, lines: [{ speaker: "", text: "END: The Version You Keep" }, { speaker: "", text: "He showed you every version of himself." }, { speaker: "", text: "And you stayed for all of them." }], choices: [] },
  route_end_james_neutral:  { endCard: true, music: "endTheme", endArt: null, lines: [{ speaker: "", text: "END: Room to Breathe" }, { speaker: "", text: "Some things need space before they can grow." }, { speaker: "", text: "You left the door open. That's enough for now." }], choices: [] },
  route_end_james_soft:     { endCard: true, music: "endTheme", endArt: null, lines: [{ speaker: "", text: "END: Petals and Pretending" }, { speaker: "", text: "He showed you something beautiful and called it nothing." }, { speaker: "", text: "You're starting to think that's just how he is." }], choices: [] },
  route_end_james_bad:      { endCard: true, music: "endTheme", endArt: null, lines: [{ speaker: "", text: "END: Out of Step" }, { speaker: "", text: "Some days the timing just doesn't line up." }, { speaker: "", text: "Maybe next time." }], choices: [] },

  
  lucasScene1: {
  bg: "classroom",
    lines: [
      { speaker: "MC",    text: "So... it's just us working on this part now." },
      { speaker: "Lucas", text: "Yes.", sprite: "lucas6" },
      { speaker: "MC",    text: "Feels weirdly quiet." },
      { speaker: "Lucas", text: "Helps with concentration.", sprite: "lucas6" },
      { speaker: "MC",    text: "That's a very Lucas answer.", type: "thought" },
      { speaker: "MC",    text: "Alright, so where do we even start?" },
      { speaker: "Lucas", text: "Let's start with an outline.", sprite: "lucas1" },
      { speaker: "MC",    text: "Of course." },
      { speaker: "Lucas", text: "Without it, the content becomes inconsistent.", sprite: "lucas6" },
      { speaker: "MC",    text: "Makes sense." },
      { speaker: "MC",    text: "Alright. Show me what you've got so far then." },
      { speaker: "Lucas", text: "Here.", sprite: "lucas1" },
      { speaker: "MC",    text: "...Wow." },
      { speaker: "MC",    text: "This is actually pretty good so far." },
      { speaker: "Lucas", text: "It should be usable without interpretation.", sprite: "lucas6" },
      { speaker: "MC",    text: "That's kind of impressive, not gonna lie." },
      { speaker: "Lucas", text: "...Noted.", sprite: "lucas11" },
      { speaker: "MC",    text: "He has a cute side too it seems.", type: "thought" }
    ],
    choices: [
      { text: "Sit closer and start working together.",     next: "lucasScene1_collab" },
      { text: "Ask why he cares so much about structure.", next: "lucasScene1_worldview" },
      { text: "Tease him.",                                next: "lucasScene1_tease" },
      { text: "Stay quiet and follow his lead.",           next: "lucasScene1_observe" }
    ]
  },

  lucasScene1_collab: {
    lines: [
      { speaker: "MC",    text: "Let me help adjust this section." },
      { speaker: "Lucas", text: "Which part?", sprite: "lucas1" },
      { speaker: "MC",    text: "Here. Remove the functions and keep all the data stored in one array instead. It'll be easier to manage later." },
      { speaker: "Lucas", text: "...", sprite: "lucas6" },
      { speaker: "Lucas", text: "That is correct.", sprite: "lucas1" },
      { speaker: "MC",    text: "Wait. You agree?" },
      { speaker: "Lucas", text: "Yes. It is inefficient.", sprite: "lucas6" },
      { speaker: "MC",    text: "That might be the closest thing to a compliment I've ever heard from you." },
      { speaker: "Lucas", text: "I don't give unnecessary praise.", sprite: "lucas10" },
      { speaker: "MC",    text: "Good to know where I stand." },
      { speaker: "Lucas", text: "You stand in the correct position.", sprite: "lucas1" }
    ],
    choices: [
      { text: "Smile and keep working with him quietly.", next: "lucasScene1_flow_state" },
      { text: "Push him a little further on ideas.",      next: "lucasScene1_impress" }
    ]
  },

  lucasScene1_impress: {
    lines: [
      { speaker: "MC",    text: "Over-organizing can actually make things more inefficient." },
      { speaker: "Lucas", text: "That makes sense.", sprite: "lucas1" },
      { speaker: "MC",    text: "Then why use it?" },
      { speaker: "Lucas", text: "Because it works for me.", sprite: "lucas6" },
      { speaker: "MC",    text: "Not everything has to be optimal to be correct." },
      { speaker: "Lucas", text: "Explain.", sprite: "lucas10" },
      { speaker: "MC",    text: "If you wait for the perfect method, you'll never finish it. So just start messy and adjust." },
      { speaker: "Lucas", text: "I will take that into account then.", sprite: "lucas1" },
      { speaker: "Lucas", text: "Thank you.", sprite: "lucas11" },
      { speaker: "MC",    text: "He's kind of standoffish and blunt, but not as pretentious as I thought...", type: "thought" },
      { speaker: "Lucas", text: "It is not a compliment.", sprite: "lucas6" },
      { speaker: "MC",    text: "Sure." }
    ],
    choices:  [],
    nextAuto: "lucasScene1_after_impress"
  },

  lucasScene1_after_impress: {
    lines: [
      { speaker: "MC", text: "We keep working for a while in silence.", type: "thought" },
      { speaker: "MC", text: "It's not uncomfortable though. Just... focused.", type: "thought" }
    ],
    choices: [
      { text: "Keep working quietly.", next: "lucasScene1_flow_state" },
      { text: "Tease him again.",      next: "lucasScene1_tease_loop", affectionRequired: 2 }
    ]
  },

  lucasScene1_flow_state: {
    lines: [
      { speaker: "Lucas", text: "Your focus is improving.", sprite: "lucas1" },
      { speaker: "MC",    text: "Am I a lab rat?", type: "thought" },
      { speaker: "MC",    text: "His words are kind of encouraging, in a weird way.", type: "thought" },
      { speaker: "Lucas", text: "That is expected. Feedback loops reinforce performance.", sprite: "lucas6" },
      { speaker: "MC",    text: "You're studying psychology now? Maybe you should've matched with Jai instead." },
      { speaker: "Lucas", text: "No, he would slow us down.", sprite: "lucas10" },
      { speaker: "Lucas", text: "You're matching my rhythm now.", sprite: "lucas1" },
      { speaker: "MC",    text: "Wait... I am?", type: "thought" },
      { speaker: "Lucas", text: "Yes. Don't overthink it. Continue.", sprite: "lucas6" }
    ],
    choices:  [],
    nextAuto: "lucasScene1_end_soft"
  },

  lucasScene1_worldview: {
    lines: [
      { speaker: "MC",    text: "Why do you rely so much on structure?" },
      { speaker: "Lucas", text: "Because it reduces uncertainty.", sprite: "lucas6" },
      { speaker: "MC",    text: "Makes sense for the assignment. But isn't life mostly uncertainty?" },
      { speaker: "Lucas", text: "Not if you manage it well.", sprite: "lucas10" },
      { speaker: "MC",    text: "That's kind of boring though." },
      { speaker: "Lucas", text: "It is accurate.", sprite: "lucas6" },
      { speaker: "MC",    text: "Don't you ever just go with the flow?" },
      { speaker: "Lucas", text: "A lack of routine only causes problems later down the line.", sprite: "lucas13" }
    ],
    choices: [
      { text: "Challenge him.", next: "lucasScene1_worldview_shift" },
      { text: "Agree with him.", next: "lucasScene1_flow_state" }
    ]
  },

  lucasScene1_worldview_shift: {
    lines: [
      { speaker: "MC",    text: "Not all errors are bad though." },
      { speaker: "Lucas", text: "Explain.", sprite: "lucas10" },
      { speaker: "MC",    text: "Sometimes the mistake leads somewhere better than what you planned." },
      { speaker: "Lucas", text: "That is an inefficient way to operate.", sprite: "lucas6" },
      { speaker: "MC",    text: "Maybe. But it's also kind of human." },
      { speaker: "Lucas", text: "...", sprite: "lucas11" },
      { speaker: "Lucas", text: "I will consider that.", sprite: "lucas1" },
      { speaker: "MC",    text: "That might be the most open he's been so far.", type: "thought" }
    ],
    choices:  [],
    nextAuto: "lucasScene1_flow_state"
  },

  lucasScene1_tease: {
    lines: [
      { speaker: "MC",    text: "Do you dream in spreadsheets too?" },
      { speaker: "Lucas", text: "No.", sprite: "lucas6" },
      { speaker: "MC",    text: "That was too fast. You've thought about it before." },
      { speaker: "Lucas", text: "Wrong.", sprite: "lucas10" },
      { speaker: "MC",    text: "You're being too defensive, don't you think?" },
      { speaker: "Lucas", text: "I should correct false assumptions.", sprite: "lucas6" },
      { speaker: "MC",    text: "So I was a false assumption?" },
      { speaker: "Lucas", text: "...Yes.", sprite: "lucas11" },
      { speaker: "MC",    text: "You hesitated." },
      { speaker: "Lucas", text: "I did not.", sprite: "lucas10" }
    ],
    choices: [
      { text: "Laugh and go back to work.",     next: "lucasScene1_flow_state" },
      { text: "Keep working with him properly.", next: "lucasScene1_collab" }
    ]
  },

  lucasScene1_tease_loop: {
    lines: [
      { speaker: "MC",    text: "Are you sure you're a human and not some humanoid robot?" },
      { speaker: "Lucas", text: "Of course I'm human.", sprite: "lucas6" },
      { speaker: "MC",    text: "Humans have weaknesses though. No one's perfect all the time." },
      { speaker: "Lucas", text: "...Sweets.", sprite: "lucas11" },
      { speaker: "MC",    text: "What was that?" },
      { speaker: "Lucas", text: "My weakness is sweets. I like desserts, a lot.", sprite: "lucas1" },
      { speaker: "MC",    text: "That's kind of cute.", type: "thought" },
      { speaker: "MC",    text: "I didn't expect that." },
      { speaker: "Lucas", text: "Well, I don't eat them often. I need to be healthy.", sprite: "lucas6" },
      { speaker: "MC",    text: "Makes sense." }
    ],
    choices:  [],
    nextAuto: "lucasScene1_flow_state"
  },

  lucasScene1_observe: {
    lines: [
      { speaker: "MC",    text: "I watch him work for a moment.", type: "thought" },
      { speaker: "MC",    text: "He doesn't really hesitate when he writes things down.", type: "thought" },
      { speaker: "MC",    text: "Like everything already exists in his head before it reaches the page.", type: "thought" },
      { speaker: "Lucas", text: "You are not contributing.", sprite: "lucas6" },
      { speaker: "MC",    text: "I am observing." },
      { speaker: "Lucas", text: "Observation without input slows output.", sprite: "lucas10" },
      { speaker: "MC",    text: "You really think in productivity metrics, huh." }
    ],
    choices: [
      { text: "Start helping him properly.",        next: "lucasScene1_collab" },
      { text: "Ask him something instead.",         next: "lucasScene1_observe_question" },
      { text: "Stay quiet and continue observing.", next: "lucasScene1_end_soft" }
    ]
  },

  lucasScene1_observe_question: {
    lines: [
      { speaker: "MC",    text: "Do you actually enjoy this kind of work?" },
      { speaker: "Lucas", text: "Yes.", sprite: "lucas1" },
      { speaker: "MC",    text: "Just yes?" },
      { speaker: "Lucas", text: "The process is satisfying. When something functions correctly, it is its own reward.", sprite: "lucas6" },
      { speaker: "MC",    text: "That's kind of beautiful in a weird way.", type: "thought" },
      { speaker: "MC",    text: "You're not just doing it for the grade?" },
      { speaker: "Lucas", text: "The grade is a byproduct.", sprite: "lucas11" },
      { speaker: "MC",    text: "I've never heard anyone describe homework like that before." },
      { speaker: "Lucas", text: "Then you have been surrounded by the wrong people.", sprite: "lucas7" },
      { speaker: "MC",    text: "He says it completely seriously.", type: "thought" },
      { speaker: "MC",    text: "And yet somehow it doesn't sound arrogant.", type: "thought" }
    ],
    choices: [
      { text: "That's actually impressive.",       next: "lucasScene1_collab" },
      { text: "Start working quietly beside him.", next: "lucasScene1_flow_state" }
    ]
  },

  lucasScene1_end_soft: {
    lines: [
      { speaker: "Lucas", text: "We have enough for now.", sprite: "lucas1" },
      { speaker: "MC",    text: "That was surprisingly productive." },
      { speaker: "Lucas", text: "It was expected.", sprite: "lucas6" },
      { speaker: "MC",    text: "Of course it was.", type: "thought" },
      { speaker: "Lucas", text: "We continue tomorrow.", sprite: "lucas6" },
      { speaker: "MC",    text: "Yeah. See you tomorrow then." },
      { speaker: "MC",    text: "I glance at him as we pack up.", type: "thought" },
      { speaker: "MC",    text: "Still hard to read him, but he's less distant than before.", type: "thought" },
      { speaker: "MC",    text: "Being with him is almost kind of fun.", type: "thought" }
    ],
    choices:  [],
    nextAuto: "lucasScene2"
  },

  lucasScene2: {
    lines: [
      { speaker: "",      text: "The next day..." },
      { speaker: "MC",    text: "I spot him already sitting at the same table.", type: "thought" },
      { speaker: "MC",    text: "Of course he's early.", type: "thought" },
      { speaker: "MC",    text: "Hey." },
      { speaker: "Lucas", text: "You're on time.", sprite: "lucas1" }
    ],
    choices: [
      { text: "Don't sound so surprised.", next: "lucasScene2_surprise" },
      { text: "No criticism today?",       next: "lucasScene2_criticism" }
    ]
  },

  lucasScene2_criticism: {
    lines: [
      { speaker: "MC",    text: "Wow, no criticism today? Who are you and what have you done to Lucas?" },
      { speaker: "Lucas", text: "There is nothing to criticize.", sprite: "lucas1" }
    ],
    choices:  [],
    nextAuto: "lucasScene2_merge"
  },

  lucasScene2_surprise: {
    lines: [
      { speaker: "MC",    text: "Don't sound so surprised. I was only late one time." },
      { speaker: "Lucas", text: "Then I may have misjudged your consistency.", sprite: "lucas6" }
    ],
    choices:  [],
    nextAuto: "lucasScene2_merge"
  },

  lucasScene2_merge: {
    lines: [
      { speaker: "MC",    text: "He's warming up to me.", type: "thought" },
      { speaker: "MC",    text: "So! What's the plan today?" },
      { speaker: "Lucas", text: "We refine what we started.", sprite: "lucas6" },
      { speaker: "Lucas", text: "Yesterday's structure was functional, but it still needs polishing before submission. Jai and James have sent us their work too.", sprite: "lucas1" },
      { speaker: "MC",    text: "Makes sense." },
      { speaker: "MC",    text: "It was actually kinda nice working like that.", type: "thought" },
      { speaker: "Lucas", text: "It was productive.", sprite: "lucas6" },
      { speaker: "MC",    text: "That's not what I meant." },
      { speaker: "Lucas", text: "...", sprite: "lucas11" },
      { speaker: "Lucas", text: "It was, acceptable.", sprite: "lucas1" },
      { speaker: "MC",    text: "Acceptable, huh.", type: "thought" },
      { speaker: "MC",    text: "I'll take it." },
      { speaker: "",      text: "You both settle back into work. The silence feels less sharp this time." },
      { speaker: "MC",    text: "He doesn't feel as distant anymore.", type: "thought" },
      { speaker: "MC",    text: "Or maybe I'm just getting used to him.", type: "thought" },
      { speaker: "Lucas", text: "You're hesitating.", sprite: "lucas6" },
      { speaker: "MC",    text: "I'm thinking." },
      { speaker: "Lucas", text: "Thinking should not interrupt working.", sprite: "lucas10" },
      { speaker: "MC",    text: "You never pause for no reason?" },
      { speaker: "Lucas", text: "No.", sprite: "lucas6" },
      { speaker: "MC",    text: "Yeah. That tracks." }
    ],
    choices: [
      { text: "You really don't know how to relax, do you?", next: "lucas_mid_tease" },
      { text: "I think pausing is important.",               next: "lucas_mid_reflect" },
      { text: "Never mind. Let's just keep working.",        next: "lucas_mid_focus" }
    ]
  },

  lucas_mid_tease: {
    lines: [
      { speaker: "MC",    text: "You really don't know how to relax, do you?" },
      { speaker: "Lucas", text: "That is incorrect.", sprite: "lucas10" },
      { speaker: "MC",    text: "Oh? Then how do you relax?" },
      { speaker: "Lucas", text: "Don't get distracted. Focus.", sprite: "lucas6" },
      { speaker: "MC",    text: "You got it, boss." }
    ],
    choices:  [],
    nextAuto: "lucas_mid_merge_after"
  },

  lucas_mid_reflect: {
    lines: [
      { speaker: "MC",    text: "I think pausing is important though." },
      { speaker: "Lucas", text: "Explain.", sprite: "lucas10" },
      { speaker: "MC",    text: "If you never stop, how do you know you're going in the right direction?" },
      { speaker: "Lucas", text: "...", sprite: "lucas11" },
      { speaker: "Lucas", text: "That is a valid point.", sprite: "lucas1" },
      { speaker: "MC",    text: "Really?" },
      { speaker: "Lucas", text: "Pausing allows reassessment.", sprite: "lucas6" },
      { speaker: "MC",    text: "Wow. I'm influencing you now.", type: "thought" },
      { speaker: "Lucas", text: "Do not exaggerate.", sprite: "lucas10" }
    ],
    choices:  [],
    nextAuto: "lucas_mid_merge_after"
  },

  lucas_mid_focus: {
    lines: [
      { speaker: "MC",    text: "Never mind. Let's just keep working." },
      { speaker: "Lucas", text: "Okay.", sprite: "lucas1" }
    ],
    choices:  [],
    nextAuto: "lucas_mid_merge_after"
  },

  lucas_mid_merge_after: {
    lines: [
      { speaker: "MC",    text: "Working with him isn't as exhausting as I expected.", type: "thought" },
      { speaker: "MC",    text: "I thought he'd micromanage my every move, but he actually listens and takes my input too.", type: "thought" },
      { speaker: "",      text: "Time passes quicker than expected." },
      { speaker: "Lucas", text: "We made good progress.", sprite: "lucas1" },
      { speaker: "MC",    text: "We did. Nice work." },
      { speaker: "Lucas", text: "At this rate, we will finish ahead of schedule.", sprite: "lucas6" },
      { speaker: "MC",    text: "Wow... I didn't know he could smile like that.", type: "thought" },
      { speaker: "MC",    text: "Yeah. We're a good team.", type: "thought" },
      { speaker: "Lucas", text: "I think you might've mixed up your internal dialogue and speech dialogue.", sprite: "lucas1" },
      { speaker: "MC",    text: "Huh?" },
      { speaker: "Lucas", text: "Never mind.", sprite: "lucas6" },
      { speaker: "MC",    text: "Still...", type: "thought" },
      { speaker: "MC",    text: "I don't really want to pack up just yet.", type: "thought" }
    ],
    choices: [
      { text: "Go home.",                next: "lucas_end_go_home" },
      { text: "Suggest taking a break.", next: "lucas_cafe_end", affectionRequired: 8 }
    ]
  },

  lucas_end_go_home: {
    lines: [
      { speaker: "MC",    text: "We pack up in silence." },
      { speaker: "MC",    text: "It feels heavier than usual, leaving like this.", type: "thought" },
      { speaker: "Lucas", text: "We are done for today.", sprite: "lucas6" },
      { speaker: "MC",    text: "Yeah." },
      { speaker: "Lucas", text: "Rest is required to study well.", sprite: "lucas1" },
      { speaker: "MC",    text: "Thanks, Lucas." },
      { speaker: "Lucas", text: "You're welcome.", sprite: "lucas1" }
    ],
    choices:  [],
    nextAuto: "lucas_end_next_day"
  },

  lucas_end_next_day: {
    lines: [
      { speaker: "",      text: "The next week arrives too quickly." },
      { speaker: "",      text: "We finished ahead of the deadline, and the professor asked to see us." },
      { speaker: "",      text: "I can't tell if it's good news or bad news." },
      { speaker: "MC",    text: "We meet outside the classroom.", type: "thought" },
      { speaker: "MC",    text: "Lucas looks the same. But not exactly.", type: "thought" },
      { speaker: "Lucas", text: "We proceed.", sprite: "lucas6" },
      { speaker: "MC",    text: "Right." },
      { speaker: "MC",    text: "For some reason, I feel like I should say something more.", type: "thought" }
    ],
    choices:  [],
    nextAuto: "lucas_end_presentation"
  },

  lucas_end_presentation: {
     bg: "blackBoard",
    lines: [
      { speaker: "Professor", text: "Haha, don't worry, you're not in trouble.", sprite: "professorSprite2" },
      { speaker: "Professor", text: "I just called you in here to remark on the impressive work. This is one of the most organized and well-written submissions I've seen.", sprite: "professorSprite1" },
      { speaker: "MC",        text: "Thank you." },
      { speaker: "Professor", text: "The collaboration clearly worked in your favor.", sprite: "professorSprite2" },
      { speaker: "Lucas",     text: "As expected.", sprite: "lucas7" },
      { speaker: "MC",        text: "He says that like it's obvious.", type: "thought" },
      { speaker: "MC",        text: "But honestly... it was a good experience.", type: "thought" },
      { speaker: "MC",        text: "Even if I can't quite say why.", type: "thought" },
      { speaker: "",          text: "The room feels hollow as we leave. There is an almost unsettling stillness between us." },
      { speaker: "MC",        text: "I glance at Lucas one last time.", type: "thought" },
      { speaker: "MC",        text: "The assignment is over. Time we go our separate ways now.", type: "thought" }
    ],
    choices:  [],
    nextAuto: "route_end_lucas_bad"
  },

  lucas_end_high: {
    lines: [
      { speaker: "Professor", text: "As expected from Lucas. Keep it up.", sprite: "professorSprite2" },
      { speaker: "MC",        text: "He did do most of the programming I guess.", type: "thought" },
      { speaker: "Lucas",     text: "That's inaccurate.", sprite: "lucas10" },
      { speaker: "MC",        text: "...?" },
      { speaker: "Lucas",     text: "My partner also contributed significantly to optimizing the workflow.", sprite: "lucas1" },
      { speaker: "Professor", text: "Oh? Go on.", sprite: "professorSprite3" },
      { speaker: "Lucas",     text: "By challenging common assumptions and offering a newer perspective. The result would not be the same without that input.", sprite: "lucas6" },
      { speaker: "Professor", text: "That's exactly what I like to hear! Strong teamwork!", sprite: "professorSprite1" },
      { speaker: "Professor", text: "In that case, I'd like to offer both of you a research internship under me.", sprite: "professorSprite1" },
      { speaker: "MC",        text: "Wait -- really?" },
      { speaker: "Lucas",     text: "Acceptable outcome.", sprite: "lucas3" },
      { speaker: "MC",        text: "He says that like it's nothing.", type: "thought" },
      { speaker: "Professor", text: "Don't be modest. This was excellent work from both of you.", sprite: "professorSprite2" }
    ],
    choices:  [],
    nextAuto: "lucas_end_close"
  },

  lucas_end_close: {
    lines: [
      { speaker: "",      text: "The room empties slowly as we leave." },
      { speaker: "MC",    text: "I glance at Lucas one last time.", type: "thought" },
      { speaker: "Lucas", text: "You performed well.", sprite: "lucas1" },
      { speaker: "MC",    text: "Wow. Emotionally devastating praise.", type: "thought" },
      { speaker: "Lucas", text: "That was not emotional input.", sprite: "lucas6" },
      { speaker: "MC",    text: "Sure it wasn't." },
      { speaker: "MC",    text: "I might've misjudged you at the start, but I enjoyed it. Working together." },
      { speaker: "Lucas", text: "Duly noted.", sprite: "lucas6" },
      { speaker: "Lucas", text: "...", sprite: "lucas11" },
      { speaker: "Lucas", text: "I did too.", sprite: "lucas1" }
    ],
    choices:  [],
    nextAuto: "route_end_lucas"
  },

 
  lucas_cafe_end: { 
     bg: "cafe",
    lines: [
      { speaker: "",      text: "We end up at a small dessert cafe a few streets away, one that Lucas chose." },
      { speaker: "MC",    text: "You actually agreed to this." },
      { speaker: "Lucas", text: "It is a necessary pause. Productivity requires recovery.", sprite: "lucas1" },
      { speaker: "",      text: "The bell above the door gives a soft chime as you step inside." },
      { speaker: "",      text: "Warm light spills across wooden tables. The air smells like sugar, coffee, and faintly vanilla — the kind that makes everything feel slower." },
      { speaker: "MC",    text: "Oh, this is actually kind of nice.", type: "thought" },
      { speaker: "Lucas", text: "Sit. I will choose.", sprite: "lucas7" },
      { speaker: "MC",    text: "That sounds less like a suggestion and more like a command." },
      { speaker: "Lucas", text: "It is.", sprite: "lucas6" },
      { speaker: "",      text: "He leaves before you can argue." },
      { speaker: "MC",    text: "He really just delegated dessert.", type: "thought" },
      { speaker: "",      text: "A few minutes later, Lucas returns with two plates." },
      { speaker: "",      text: "A slice of strawberry cheesecake on one plate, and on the other a stack of crepes with fruit and whipped cream." },
      { speaker: "MC",    text: "You picked both of these?" },
      { speaker: "Lucas", text: "Yes.", sprite: "lucas1" },
      { speaker: "",      text: "He slides both plates toward you without looking away." },
      { speaker: "MC",    text: "Are you... sharing?" },
      { speaker: "Lucas", text: "Yes.", sprite: "lucas1" },
      { speaker: "MC",    text: "Since when do you share things?" },
      { speaker: "Lucas", text: "Since it only makes sense to share things that are enjoyable.", sprite: "lucas3" },
      { speaker: "MC",    text: "That is not a real reason.", type: "thought" },
      { speaker: "MC",    text: "I'll allow it." }
    ],
    choices: [
      { text: "Taste the dessert.",         next: "lucas_cafe_taste" },
      { text: "Feed Lucas a bite.",         next: "lucas_cafe_feed" },
      { text: "Tease him.",                 next: "lucas_cafe_tease" },
      { text: "Ask him if he enjoys this.", next: "lucas_cafe_soft_question" }
    ]
  },

  lucas_cafe_taste: {
    lines: [
      { speaker: "MC",    text: "You take a bite without saying anything.", type: "thought" },
      { speaker: "",      text: "It's good. Too good for something he chose this quickly." },
      { speaker: "MC",    text: "This is actually really good. Here, you have some too." },
      { speaker: "Lucas", text: "Glad to hear.", sprite: "lucas1" },
      { speaker: "MC",    text: "You sound proud of that." },
      { speaker: "Lucas", text: "Of course I am, though I'm not surprised.", sprite: "lucas3" },
      { speaker: "MC",    text: "I could get used to this.", type: "thought" }
    ],
    choices:  [],
    nextAuto: "lucas_cafe_romance_check"
  },

  lucas_cafe_feed: {
    lines: [
      { speaker: "",      text: "You pick up a bite and hold it out toward him." },
      { speaker: "Lucas", text: "What are you doing?", sprite: "lucas6" },
      { speaker: "MC",    text: "Testing a theory." },
      { speaker: "Lucas", text: "This is no theory worth testing.", sprite: "lucas10" },
      { speaker: "",      text: "He doesn't move away." },
      { speaker: "MC",    text: "Open your mouth." },
      { speaker: "Lucas", text: "...", sprite: "lucas11" },
      { speaker: "",      text: "A pause. Then, unexpectedly compliant, he leans forward and takes it." },
      { speaker: "MC",    text: "Oh my god.", type: "thought" },
      { speaker: "Lucas", text: "It's good.", sprite: "lucas2" },
      { speaker: "MC",    text: "It's delicious right?" },
      { speaker: "Lucas", text: "Yes.", sprite: "lucas2" },
      { speaker: "MC",    text: "But his ears are slightly redder than before.", type: "thought" },
      { speaker: "MC",    text: "I think I just broke him, haha.", type: "thought" }
    ],
    choices:  [],
    nextAuto: "lucas_cafe_romance_check"
  },

  lucas_cafe_tease: {
    lines: [
      { speaker: "MC",    text: "I didn't know I was hanging out with a dessert connoisseur now." },
      { speaker: "Lucas", text: "I am not a connoisseur.", sprite: "lucas10" },
      { speaker: "MC",    text: "Sure you're not." },
      { speaker: "Lucas", text: "I'm simply correct.", sprite: "lucas7" },
      { speaker: "MC",    text: "That might be your most Lucas sentence ever.", type: "thought" },
      { speaker: "",      text: "He exhales lightly. Almost like a sigh that forgot to become one." },
      { speaker: "Lucas", text: "You are distracting.", sprite: "lucas6" },
      { speaker: "MC",    text: "And yet you keep responding." },
      { speaker: "Lucas", text: "...", sprite: "lucas11" }
    ],
    choices:  [],
    nextAuto: "lucas_cafe_romance_check"
  },

  lucas_cafe_soft_question: {
    lines: [
      { speaker: "MC",    text: "Do you actually like this, or are you just tolerating it?" },
      { speaker: "Lucas", text: "It is what it is.", sprite: "lucas6" },
      { speaker: "MC",    text: "That's not an answer." },
      { speaker: "Lucas", text: "...", sprite: "lucas11" },
      { speaker: "Lucas", text: "It is... not unpleasant.", sprite: "lucas1" },
      { speaker: "MC",    text: "That is basically emotional vulnerability for you." },
      { speaker: "Lucas", text: "Don't interpret it excessively.", sprite: "lucas6" }
    ],
    choices:  [],
    nextAuto: "lucas_cafe_romance_check"
  },

  lucas_cafe_romance_check: {
    lines: [
      { speaker: "", text: "The cafe hum quiets between you two." }
    ],
    choices: [
      { text: "Stay a while longer.",           next: "lucas_cafe_normal_end" },
      { text: "Ask if he wants to do this again.", next: "lucas_cafe_high_end", affectionRequired: 15 }
    ]
  },

  lucas_cafe_normal_end: {
    lines: [
      { speaker: "MC",    text: "Let's stay a little longer." },
      { speaker: "Lucas", text: "Fine by me. We're not behind schedule.", sprite: "lucas1" },
      { speaker: "Lucas", text: "....", sprite: "lucas11" },
      { speaker: "Lucas", text: "If you require a study partner again, you may inform me.", sprite: "lucas6" },
      { speaker: "MC",    text: "That almost sounds like you'd miss me." },
      { speaker: "Lucas", text: "That is not what I said.", sprite: "lucas10" },
      { speaker: "MC",    text: "So what you're saying is you can help me find a study partner then?" },
      { speaker: "Lucas", text: "That's not what I'm saying either.", sprite: "lucas6" },
      { speaker: "MC",    text: "Sure.", type: "thought" },
      { speaker: "Lucas", text: "It's just...", sprite: "lucas11" },
      { speaker: "Lucas", text: "You're productive and we have good working chemistry. So we should continue to collaborate on future projects.", sprite: "lucas1" },
      { speaker: "MC",    text: "He's being sincere.", type: "thought" },
      { speaker: "MC",    text: "Let's do that then." }
    ],
    choices:  [],
    nextAuto: "route_end_lucas_soft"
  },

  lucas_cafe_high_end: {
    lines: [
      { speaker: "MC",    text: "Do you want to do this again sometime?" },
      { speaker: "Lucas", text: "Again?", sprite: "lucas1" },
      { speaker: "MC",    text: "Yeah. Like this. Us." },
      { speaker: "",      text: "He looks at you for a moment. Not calculating anymore. Just deciding." },
      { speaker: "Lucas", text: "Yes.", sprite: "lucas3" },
      { speaker: "MC",    text: "That was fast." },
      { speaker: "Lucas", text: "It was already decided.", sprite: "lucas7" },
      { speaker: "MC",    text: "When?" },
      { speaker: "Lucas", text: "A while ago.", sprite: "lucas11" },
      { speaker: "MC",    text: "That's not an answer either.", type: "thought" },
      { speaker: "",      text: "His fingers shift slightly against the table. Like something in him is finally moving without permission from logic." },
      { speaker: "Lucas", text: "I like you.", sprite: "lucas1" },
      { speaker: "MC",    text: "..." },
      { speaker: "MC",    text: "You what?" },
      { speaker: "Lucas", text: "I like you.", sprite: "lucas3" },
      { speaker: "MC",    text: "Lucas... are you confessing right now?" },
      { speaker: "Lucas", text: "Yes.", sprite: "lucas3" },
      { speaker: "",      text: "He doesn't look away. That's what makes it impossible to pretend it isn't real." },
      { speaker: "Lucas", text: "I do not want to stop spending time with you.", sprite: "lucas1" },
      { speaker: "MC",    text: "You're unbelievable.", type: "thought" }
    ],
    choices: [
      { text: "Hold his hand.",  next: "lucas_cafe_handhold",  glitch: true },
      { text: "Kiss his cheek.", next: "lucas_cafe_cheekkiss", glitch: true }
    ]
  },

  lucas_cafe_handhold: {
    lines: [
      { speaker: "",      text: "You reach across the table and take his hand. It's warm, and a bit bigger than yours." },
      { speaker: "Lucas", text: "...", sprite: "lucas1" },
      { speaker: "",      text: "He goes completely still." },
      { speaker: "MC",    text: "Is this okay?" },
      { speaker: "Lucas", text: "Yes.", sprite: "lucas2" },
      { speaker: "MC",    text: "You're overthinking this." },
      { speaker: "Lucas", text: "I am not.", sprite: "lucas2" },
      { speaker: "",      text: "His fingers finally curl around yours. Careful, but too deliberate to be accidental." },
      { speaker: "Lucas", text: "Your hand is warm.", sprite: "lucas2" },
      { speaker: "MC",    text: "That's normal." },
      { speaker: "Lucas", text: "It is distracting.", sprite: "lucas2" },
      { speaker: "MC",    text: "That sounds like a you problem." },
      { speaker: "Lucas", text: "It is.", sprite: "lucas2" }
    ],
    choices:  [],
    nextAuto: "route_end_lucas_romance"
  },

  lucas_cafe_cheekkiss: {
    lines: [
      { speaker: "",      text: "Before he can adjust, you lean in and press a quick kiss to his cheek." },
      { speaker: "Lucas", text: "...", sprite: "lucas2" },
      { speaker: "",      text: "He freezes completely." },
      { speaker: "MC",    text: "What's wrong? Your CPU overheating?" },
      { speaker: "Lucas", text: "No.", sprite: "lucas2" },
      { speaker: "MC",    text: "You're red." },
      { speaker: "Lucas", text: "I am not.", sprite: "lucas2" },
      { speaker: "MC",    text: "You are absolutely red." },
      { speaker: "",      text: "His gaze drops to the table. Then to the food. Then anywhere except you." },
      { speaker: "Lucas", text: "It was just unexpected.", sprite: "lucas11" },
      { speaker: "MC",    text: "Good unexpected or bad unexpected?" },
      { speaker: "Lucas", text: "...", sprite: "lucas2" },
      { speaker: "Lucas", text: "Good.", sprite: "lucas2" },
      { speaker: "Lucas", text: "Do not do it without warning next time.", sprite: "lucas11" },
      { speaker: "MC",    text: "So there will be a next time?", type: "thought" }
    ],
    choices:  [],
    nextAuto: "route_end_lucas_romance"
  },

  // Lucas end cards
  route_end_lucas_soft:    { endCard: true, music: "endTheme", endArt: null, lines: [{ speaker: "", text: "END: Same Class, Different Stories" }, { speaker: "", text: "You and Lucas finish the project and go your separate ways." }, { speaker: "", text: "But somehow, you don't think it'll be the last time you work together." }], choices: [] },
  route_end_lucas:         { endCard: true, music: "endTheme", endArt: null, lines: [{ speaker: "", text: "END: Almost Familiar" }, { speaker: "", text: "The internship was the last thing you expected." }, { speaker: "", text: "Working beside him again doesn't feel like a coincidence anymore." }], choices: [] },
  route_end_lucas_bad:     { endCard: true, music: "endTheme", endArt: null, lines: [{ speaker: "", text: "END: A Quiet Departure" }, { speaker: "", text: "You both finished what you came here to do." }, { speaker: "", text: "That's enough." }], choices: [] },
  route_end_lucas_romance: { endCard: true, music: "endTheme", endArt: null, lines: [{ speaker: "", text: "END: The Answer Was Always You." }, { speaker: "", text: "He chose you before you even noticed." }, { speaker: "", text: "That might be the most Lucas thing he's ever done." }], choices: [] }

};


function preload() {
  backgrounds["blackBoard"] = loadImage("assets/profBackground.png");
  backgrounds["blossoms"] = loadImage("assets/blossom.png");
  backgrounds["classroom"] = loadImage("assets/classroom.png");
  backgrounds["library"] = loadImage("assets/library.png");
  backgrounds["rainbg"] = loadImage("assets/rain_bg.png");
  backgrounds["cafe"] = loadImage("assets/cafe.png");
  backgrounds["school"] = loadImage("assets/school_bg.png");

  sprites["professorSprite1"] = loadImage("assets/professorSprite1.png");
  sprites["professorSprite2"] = loadImage("assets/professorSprite2.png");
  sprites["professorSprite3"] = loadImage("assets/professorSprite3.png");

  sprites["lucas1"]  = loadImage("assets/lucas1.png");
  sprites["lucas2"]  = loadImage("assets/lucas2.png");
  sprites["lucas3"]  = loadImage("assets/lucas3.png");
  sprites["lucas4"]  = loadImage("assets/lucas4.png");
  sprites["lucas5"]  = loadImage("assets/lucas5.png");
  sprites["lucas6"]  = loadImage("assets/lucas6.png");
  sprites["lucas7"]  = loadImage("assets/lucas7.png");
  sprites["lucas8"]  = loadImage("assets/lucas8.png");
  sprites["lucas9"]  = loadImage("assets/lucas9.png");
  sprites["lucas10"] = loadImage("assets/lucas10.png");
  sprites["lucas11"] = loadImage("assets/lucas11.png");
  sprites["lucas12"] = loadImage("assets/lucas12.png");
  sprites["lucas13"] = loadImage("assets/lucas13.png");

  sprites["james1"]  = loadImage("assets/james_sprite1.png");
  sprites["james2"]  = loadImage("assets/james_sprite2.png");
  sprites["james3"]  = loadImage("assets/james_sprite3.png");
  sprites["james4"]  = loadImage("assets/james_sprite4.png");
  sprites["james5"]  = loadImage("assets/james_sprite5.png");
  sprites["james6"]  = loadImage("assets/james_sprite6.png");
  sprites["james7"]  = loadImage("assets/james_sprite7.png");
  sprites["james8"]  = loadImage("assets/james_sprite8.png");
  sprites["james9"]  = loadImage("assets/james_sprite9.png");

  sprites["rain1"]   = loadImage("assets/james_rain1.png");
  sprites["rain2"]   = loadImage("assets/james_rain2.png");
  sprites["rain3"]   = loadImage("assets/james_rain3.png");
  sprites["rain4"]   = loadImage("assets/james_rain4.png");
  sprites["rain5"]   = loadImage("assets/james_rain5.png");

  sprites["jai1"]    = loadImage("assets/Untitled_Artwork-1.png");
  sprites["jai2"]    = loadImage("assets/Untitled_Artwork-2.png");
  sprites["jai3"]    = loadImage("assets/Untitled_Artwork-3.png");


  sfxChoice = loadSound("assets/shine_se.mp3");
  sfxRain   = loadSound("assets/rain_sfx.mp3");

  musicTracks["mainTheme"]  = loadSound("assets/main_theme.wav");
  musicTracks["jamesTheme"] = loadSound("assets/jamesMusic.wav");
  musicTracks["endTheme"]   = loadSound("assets/end_screen_music.wav");


}


  sfxChoice = loadSound("assets/shine_se.mp3"); 
  sfxRain = loadSound("assets/rain_sfx.mp3");

  musicTracks["mainTheme"]  = loadSound("assets/main_theme.wav");
  musicTracks["jamesTheme"] = loadSound("assets/jamesMusic.wav");
  musicTracks["endTheme"]   = loadSound("assets/end_screen_music.wav");


function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("Trebuchet MS");
  textSize(24);
  for (let i = 0; i < 60; i++) titleParticles.push(newParticle());
  spawnTitleError();
}

function draw() {
  if      (gameState === "title") drawTitleScreen();
  else if (gameState === "game")  drawGame();
  else if (gameState === "end")   drawEndCard();
}



function newParticle() {
  return {
    x: random(windowWidth), y: random(windowHeight),
    size: random(4, 14), speedY: random(-0.4, -1.2),
    alpha: random(80, 200),
    col: random() < 0.5 ? [255, 180, 210] : [255, 220, 235]
  };
}

function spawnTitleError() {
  let pool = titleErrorPool[floor(random(titleErrorPool.length))];
  titleErrorMsg.visible = true;
  titleErrorMsg.lines   = pool;
  titleErrorMsg.charIdx = 0;
  titleErrorMsg.timer   = 300;
  titleErrorMsg.alpha   = 255;
}

function drawTitleScreen() {
  background(15, 10, 20);

  // Particles
  for (let p of titleParticles) {
    noStroke();
    fill(p.col[0], p.col[1], p.col[2], p.alpha);
    ellipse(p.x, p.y, p.size);
    p.y += p.speedY;
    p.alpha -= 0.3;
    if (p.y < -20 || p.alpha <= 0) {
      p.x = random(windowWidth); p.y = windowHeight + 10;
      p.alpha = random(80, 200); p.size = random(4, 14);
    }
  }

  titleGlitchTimer++;
  let isGlitching = titleGlitchTimer % 90 < 6;
  textAlign(CENTER, CENTER);
  textSize(64);
  textStyle(BOLD);
  if (isGlitching) {
    fill(255, 60, 120, 200);  text("SAVE FILE: You", windowWidth/2+4, windowHeight/2-80);              
    fill(60, 200, 255, 200);  text("SAVE FILE: You", windowWidth/2-4, windowHeight/2-80);        
    fill(255, 255, 255, 240); text("SAVE FILE: You", windowWidth/2,   windowHeight/2-80);
  } else {
    fill(255, 160, 200, 40);  text("SAVE FILE: You", windowWidth/2+2, windowHeight/2-78);
    fill(255, 200, 225, 230); text("SAVE FILE: You", windowWidth/2,   windowHeight/2-80);
  }

  textSize(18); textStyle(ITALIC);
  fill(200, 160, 180, 180);
  text("CS 105 FINAL PROJECT BY MANNAT KAUR", windowWidth/2, windowHeight/2-30);
  textStyle(NORMAL);

  let pulse = (sin(frameCount * 0.05) + 1) / 2;
  textSize(16);
  fill(255, 200, 220, 120 + pulse * 100);
  text("— press any key to begin —", windowWidth/2, windowHeight/2+30);

  drawTitleErrorMsg();


  if (!titleErrorMsg.visible && frameCount % 200 === 0) spawnTitleError();
}

function drawTitleErrorMsg() {
  if (!titleErrorMsg.visible) return;
  titleErrorMsg.timer--;
  if (titleErrorMsg.timer <= 0) {
    titleErrorMsg.alpha -= 4;
    if (titleErrorMsg.alpha <= 0) { titleErrorMsg.visible = false; return; }
  }
  if (frameCount % 2 === 0) titleErrorMsg.charIdx++;
  let fullText = titleErrorMsg.lines.join("\n");
  let shown = fullText.substring(0, titleErrorMsg.charIdx);
  let bx = windowWidth/2 - 180, by = windowHeight/2 + 70;
  noStroke();
  fill(0, 0, 0, titleErrorMsg.alpha * 0.6);
  rect(bx, by, 360, 72, 6);
  textAlign(LEFT, TOP); textSize(13); textStyle(NORMAL);
  fill(180, 255, 180, titleErrorMsg.alpha);
  text(shown, bx+12, by+10, 336, 60);
}



function drawGame() {
  if (currentScene && currentScene.bg) currentBg = currentScene.bg;
  if (currentBg !== "" && backgrounds[currentBg]) {
    image(backgrounds[currentBg], -260, -400, 2200, 1800);
  } else {
    background(150);
  }
  if (!currentScene) return;

  tickCrossfade();
  if (currentScene.music && currentScene.music !== currentTrack) {
    startCrossfade(currentScene.music);
  }

  if (currentScene.rainStart && sfxRain && !sfxRain.isPlaying()) {
  sfxRain.loop();
  sfxRain.setVolume(0.45);
}

  let atEnd = dialogueIndex >= currentScene.lines.length;
  if (!atEnd) {
    drawDialogue();
  } else {
    if (currentScene.endCard) {
      gameState = "end";
      endCardAlpha = 0; endCardFadeIn = true; endCardTimer = 0;
      if (currentScene.music) startCrossfade(currentScene.music);
      return;
    }
    drawChoices();
  }

  if (currentScene && currentScene.lines[dialogueIndex]) {
    let ft = currentScene.lines[dialogueIndex].text;
    if (frameCount % 2 === 0 && charIndex < ft.length) { shownText += ft[charIndex]; charIndex++; }
  }

  drawAffectionPopup();
  drawErrorMsg();
  drawGlitchOverlay();
  if (glitchEffect.active) { glitchEffect.timer--; if (glitchEffect.timer <= 0) glitchEffect.active = false; }
}


function drawEndCard() {
  if (sfxRain && sfxRain.isPlaying()) sfxRain.stop();

  background(10, 8, 15);
  let scene = currentScene;

  if (scene.endArt && sprites[scene.endArt]) {
    tint(255, endCardAlpha);
    image(sprites[scene.endArt], 0, 0, windowWidth, windowHeight);
    noTint();
  }

  if (endCardFadeIn) {
    endCardAlpha = min(endCardAlpha + 2, 255);
    if (endCardAlpha >= 255) endCardFadeIn = false;
  }


  noFill();
  for (let r = min(windowWidth, windowHeight)*0.9; r > 0; r -= 4) {
    stroke(10, 8, 15, map(r, 0, min(windowWidth,windowHeight), 80, 0));
    ellipse(windowWidth/2, windowHeight/2, r, r);
  }
  noStroke();

  if (scene.lines && scene.lines.length > 0) {
    textAlign(CENTER, CENTER); textStyle(NORMAL);
    textSize(42);
    fill(255, 200, 220, endCardAlpha);
    text(scene.lines[0].text, windowWidth/2, windowHeight/2 - 60);
    textSize(20);
    fill(200, 170, 185, endCardAlpha * 0.85);
    for (let i = 1; i < scene.lines.length; i++) {
      text(scene.lines[i].text, windowWidth/2, windowHeight/2 - 10 + (i-1)*34);
    }
  }

  endCardTimer++;
  if (endCardTimer > 180) {
    let pulse = (sin(frameCount*0.04)+1)/2;
    textSize(15);
    fill(180, 150, 165, (100+pulse*80)*(endCardAlpha/255));
    text("— press any key to return to title —", windowWidth/2, windowHeight*0.82);
  }
}


function drawDialogue() {
  let boxHeight = 150, boxWidth = windowWidth*0.7-40;
  let y = windowHeight - boxHeight - 80;
  let line = currentScene.lines[dialogueIndex];
  if (!line) return;

  if (line.sprite && sprites[line.sprite]) image(sprites[line.sprite], 215, -50, 1106, 1030);

  fill(240, 165, 190, 200);
  strokeWeight(2); stroke(77, 36, 49, 240);
  rect((windowWidth-boxWidth)/2, y, boxWidth, boxHeight, 26);

  let x = (windowWidth-boxWidth)/2 + 20;
  if (line.speaker && line.speaker !== "MC" && line.type !== "thought") {
    drawNameBox(line.speaker, (windowWidth-boxWidth)/2+10, y-35);
  }

  stroke(51, 39, 33); strokeWeight(3);
  textAlign(LEFT, TOP); textSize(19);
  let displayText;
  if (line.type === "thought") {
    displayText = "(" + shownText + ")";
    fill(252, 220, 234, 200); textStyle(ITALIC);
  } else {
    displayText = shownText;
    fill(252, 220, 234); textStyle(NORMAL);
  }
  text(displayText, x, y+24, boxWidth-60, boxHeight-40);
}


function drawChoices() { for (let b of buttons) drawButton(b); }

function drawButton(b) {
  if (b.locked) {
    fill(200, 200, 200, 190); stroke(150, 150, 150, 180); strokeWeight(2);
    rect(b.x, b.y, b.w, b.h, 10);
    let lx = b.x+24, ly = b.y+b.h/2-2;
    noFill(); stroke(120, 120, 120, 200); strokeWeight(2);
    arc(lx, ly-5, 11, 11, 3.14, 6.28);
    fill(120, 120, 120, 200); noStroke();
    rect(lx-7, ly-1, 14, 11, 2);
    fill(130, 130, 130, 200); textSize(20); noStroke();
    textAlign(LEFT, CENTER); textStyle(ITALIC);
    text("...", b.x+42, b.y+b.h/2); textStyle(NORMAL);
  } else {
    if (b.glowing) {
      let pulse = (frameCount%60)/60;
      if (pulse>0.5) pulse=1-pulse; pulse*=3;
      noFill();
      for (let i=5;i>0;i--) { stroke(255,170,210,50); strokeWeight(3+i+pulse); rect(b.x,b.y,b.w,b.h,17); }
      stroke(255,255,255,200); strokeWeight(2+pulse); noFill(); rect(b.x,b.y,b.w,b.h,14);
    }
    if (hit(b)) fill(240,180,200,180); else fill(240,165,190,150);
    stroke(90,40,60,180); strokeWeight(2);
    rect(b.x, b.y, b.w, b.h, 10);
    fill(77,36,49,230); textSize(22); noStroke();
    textAlign(CENTER, CENTER); textStyle(NORMAL);
    text(b.label, b.x+b.w/2, b.y+b.h/2);
  }
}

function drawNameBox(name, x, y) {
  let space = 10; textSize(20);
  let w = textWidth(name)+space*2, h = 30;
  stroke(94, 25, 52); strokeWeight(3); fill(255, 245, 249);
  rect(x, y, w, h, 10);
  fill(55, 28, 40); noStroke(); textAlign(LEFT, CENTER);
  text(name, x+space, y+h/2); textSize(24);
}


function triggerAffectionPopup(amount, isNegative) {
  affectionPopup = { visible: true, alpha: 255, amount, negative: isNegative || false };
}

function drawAffectionPopup() {
  if (!affectionPopup.visible) return;
  affectionPopup.alpha -= 4;
  if (affectionPopup.alpha <= 0) { affectionPopup.visible = false; return; }
  let x = windowWidth/2, y = 60;
  let label = affectionPopup.negative ? "- "+affectionPopup.amount+" ♥" : "+ "+affectionPopup.amount+" ♥";
  let col = affectionPopup.negative ? [100,100,180] : [255,120,170];
  textAlign(CENTER, CENTER); textSize(22); textStyle(NORMAL); noStroke();
  fill(0,0,0,affectionPopup.alpha*0.35); rect(x-60,y-18,120,36,14);
  fill(col[0],col[1],col[2],affectionPopup.alpha*0.35); text(label,x+1,y+1); text(label,x-1,y-1);
  fill(col[0],col[1],col[2],affectionPopup.alpha); text(label,x,y);
}


function triggerErrorMsg() {
  let pool = errorPool[floor(random(errorPool.length))];
  errorMsg = { visible: true, alpha: 255, lines: pool, charIdx: 0, timer: 250 };
}

function drawErrorMsg() {
  if (!errorMsg.visible) return;
  errorMsg.timer--;
  if (errorMsg.timer <= 0) {
    errorMsg.alpha -= 5;
    if (errorMsg.alpha <= 0) { errorMsg.visible = false; return; }
  }
  let fullText = errorMsg.lines.join("\n");
  if (frameCount%2===0 && errorMsg.charIdx < fullText.length) errorMsg.charIdx++;
  let shown = fullText.substring(0, errorMsg.charIdx);
  noStroke(); fill(0,0,0,errorMsg.alpha*0.5);
  rect(windowWidth/2-180, 80, 360, 82, 6);
  textAlign(LEFT, TOP); textSize(13); textStyle(NORMAL);
  fill(180,255,180,errorMsg.alpha);
  text(shown, windowWidth/2-168, 90, 336, 72);
}


function triggerGlitch() { glitchEffect = { active: true, timer: 250, duration: 250 }; }

function drawGlitchOverlay() {
  if (!glitchEffect.active) return;
  let t = glitchEffect.timer, intensity = t/glitchEffect.duration;
  for (let i=0;i<6;i++) {
    let gy=random(windowHeight), gh=random(2,8), gw=random(windowWidth*0.3,windowWidth*0.9), gx=random(windowWidth-gw);
    noStroke(); fill(255,100,180,random(30,80)*intensity); rect(gx,gy,gw,gh);
  }
  if (t>20) {
    textAlign(CENTER,CENTER); textSize(22); textStyle(NORMAL); noStroke();
    let gStr=""; for (let i=0;i<floor(random(4,10));i++) gStr+=glitchChars[floor(random(glitchChars.length))];
    fill(255,50,100,180*intensity);  text(gStr,windowWidth/2+3,60);
    fill(50,200,255,180*intensity);  text(gStr,windowWidth/2-3,60);
    fill(255,255,255,220*intensity); text(gStr,windowWidth/2,60);
  }
  if (random()<0.04*intensity) { noStroke(); fill(255,180,220,30*intensity); rect(0,0,windowWidth,windowHeight); }
}


function startCrossfade(newTrack) {
  if (!musicTracks[newTrack] || newTrack === currentTrack) return;
  // Stop ALL playing tracks first
  for (let k in musicTracks) {
    if (musicTracks[k].isPlaying()) musicTracks[k].stop();
  }
  fadeOutTrack = ""; fadeInTrack = newTrack; fadeProgress = 0; currentTrack = newTrack;
  musicTracks[newTrack].loop();
  musicTracks[newTrack].setVolume(0);
}

function tickCrossfade() {
  if (fadeProgress >= 1) return;
  fadeProgress = min(fadeProgress + FADE_SPEED, 1);
  if (fadeOutTrack && musicTracks[fadeOutTrack]) {
    musicTracks[fadeOutTrack].setVolume((1-fadeProgress)*0.3);
    if (fadeProgress >= 1) musicTracks[fadeOutTrack].stop();
  }
  if (fadeInTrack && musicTracks[fadeInTrack]) musicTracks[fadeInTrack].setVolume(fadeProgress*0.3);
}


function createButtons() {
  buttons = [];
  if (!currentScene.choices) return;
  let boxWidth = windowWidth*0.38, startY = windowHeight-380, x = (windowWidth-boxWidth)/2;
  for (let i=0; i<currentScene.choices.length; i++) {
    let c = currentScene.choices[i];
    let lucasLock = c.affectionRequired && c.next && c.next.toLowerCase().includes("lucas") && LucasAffection < c.affectionRequired;
    let jamesLock = c.affectionRequired && c.next && c.next.toLowerCase().includes("james") && JamesAffection < c.affectionRequired;
    let genericLock = c.affectionRequired && c.next && !c.next.toLowerCase().includes("lucas") && !c.next.toLowerCase().includes("james") && LucasAffection < c.affectionRequired;
    let isLocked  = lucasLock || jamesLock || genericLock;
    let isGlowing = c.affectionRequired && !isLocked;
    buttons.push({ x, y: startY+i*95, w: boxWidth, h: 78, label: c.text, next: c.next, locked: isLocked, glowing: isGlowing, glitch: c.glitch||false });
  }
}

function keyPressed() {
  if (gameState === "title") { startGame(); return; }
  if (gameState === "end" && endCardTimer > 180) returnToTitle();
}

function mousePressed() {
  if (gameState === "title") { startGame(); return; }
  if (gameState === "end")   { if (endCardTimer > 180) returnToTitle(); return; }

  shownText = ""; charIndex = 0;
  if (!currentScene) return;
  let atEnd = dialogueIndex >= currentScene.lines.length;

  if (atEnd && currentScene.choices && currentScene.choices.length > 0) {
    for (let b of buttons) {
      if (hit(b) && !b.locked) {
        if (sfxChoice && sfxChoice.isLoaded()) sfxChoice.play();

        // Lucas affection
        let lp = 0;
        if (b.next==="majorResponse")               lp=1;
        if (b.next==="ChoiceLucas")                 lp=2;
        if (b.next==="LucasLean")                   lp=2;
        if (b.next==="partnerLucas")                lp=2;
        if (b.next==="lucasScene1_impress")         lp=3;
        if (b.next==="lucasScene1_worldview_shift") lp=3;
        if (b.next==="lucasScene1_tease")           lp=2;
        if (b.next==="lucasScene1_tease_loop")      lp=2;
        if (b.next==="lucasScene1_collab")          lp=2;
        if (b.next==="lucasScene1_observe_question")lp=2;
        if (b.next==="lucas_mid_reflect")           lp=3;
        if (b.next==="lucas_mid_tease")             lp=1;
        if (b.next==="lucas_cafe_feed")             lp=4;
        if (b.next==="lucas_cafe_soft_question")    lp=1;
        if (b.next==="lucas_cafe_tease")            lp=2;
        if (b.next==="lucas_cafe_handhold")         lp=10;
        if (b.next==="lucas_cafe_cheekkiss")        lp=10;
        if (lp!==0) { LucasAffection+=lp; triggerAffectionPopup(Math.abs(lp),lp<0); }

        // James affection
        let jp = 0;
        if (b.next==="ChoiceJames")                 jp=1;
        if (b.next==="JamesLean")                   jp=1;
        if (b.next==="partnerJames")                jp=2;
        if (b.next==="jamesScene1_follow")          jp=2;
        if (b.next==="james_attunement")            jp=2;
        if (b.next==="james_change_mind")           jp=3;
        if (b.next==="jamesScene1_bashful")         jp=2;
        if (b.next==="jamesScene1_teasing_response")jp=2;
        if (b.next==="jamesScene2_checkin")         jp=2;
        if (b.next==="james_mid_pull")              jp=3;
        if (b.next==="james_emotional_vent")        jp=3;
        if (b.next==="james_stability_response")    jp=3;
        if (b.next==="jamesScene1_insist")          jp=-2;
        if (b.next==="james_rejection_end")         jp=-2;
        if (b.next==="jamesScene2_lighten")         jp=-1;
        if (b.next==="james_mid_deflect")           jp=-1;
        if (b.next==="james_space_end")             jp=-3;
        if (jp!==0) { JamesAffection+=jp; if(JamesAffection<0)JamesAffection=0; triggerAffectionPopup(Math.abs(jp),jp<0); }

        if (b.glitch) { triggerGlitch(); triggerErrorMsg(); }

        let dest = b.next;
        if (dest==="lucas_end_presentation" && LucasAffection>=15) dest="lucas_end_high";

        currentScene = scenes[dest]; dialogueIndex = 0; createButtons(); return;
      }
    }
    return;
  }

  if (dialogueIndex < currentScene.lines.length-1) dialogueIndex++;
  else dialogueIndex = currentScene.lines.length;
  createButtons();
  if (currentScene.choices.length===0 && dialogueIndex>=currentScene.lines.length && currentScene.nextAuto) {
    currentScene = scenes[currentScene.nextAuto]; dialogueIndex=0; createButtons();
  }
}


function startGame() {
  gameState = "game";
  currentScene = scenes.intro;
  dialogueIndex = 0;
  shownText = ""; charIndex = 0;
  createButtons();
  if (currentScene.music) startCrossfade(currentScene.music);
}

function returnToTitle() {
  if (sfxRain && sfxRain.isPlaying()) sfxRain.stop();
  gameState = "title";
  endCardTimer = 0; endCardAlpha = 0; endCardFadeIn = false;
  LucasAffection = 0; JamesAffection = 0; JaiAffection = 0;
  dialogueIndex = 0; shownText = ""; charIndex = 0;
  currentScene = null; currentTrack = ""; fadeProgress = 1;
  for (let k in musicTracks) if (musicTracks[k].isPlaying()) musicTracks[k].stop();
  titleParticles = []; for (let i=0;i<60;i++) titleParticles.push(newParticle());
  spawnTitleError();
}

function hit(b) { return mouseX>b.x && mouseX<b.x+b.w && mouseY>b.y && mouseY<b.y+b.h; }
function windowResized() { resizeCanvas(windowWidth,windowHeight); createButtons(); }