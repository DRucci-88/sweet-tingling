// Every word in the room lives here. Edit freely: the site reads all text from this file.
// Photos and their captions are chosen in tools/photo_picks.json (then run tools/build_photos.py).

export const SITE = {
  name: "Sweet Tingling",
  motto: "Sweet Tingling around my heart, no wonder what would become.",
  from: "Rucci",
};

// Order of the sections (top menu, prev / next, arrow keys).
export const ORDER = ["home", "moments", "trips", "mirror", "booth", "lookbook", "garden", "tea", "reasons", "letter"];

// node = the clickable group in the 3D room (Click_<Name> in the Blender script).
export const SECTIONS = {
  home: { node: "Click_Home", icon: "💗", label: "Welcome", eyebrow: "a little room made of us", title: "Hello, Sweet Tingling" },
  moments: { node: "Click_Moments", icon: "📸", label: "Moments", eyebrow: "polaroids on a string of fairy lights", title: "Our Little Moments" },
  trips: { node: "Click_Trips", icon: "🧳", label: "Trips", eyebrow: "a suitcase full of getaways", title: "Our Getaways" },
  mirror: { node: "Click_Mirror", icon: "🪞", label: "Mirror", eyebrow: "the mirror only tells the truth", title: "Mirror, Mirror" },
  booth: { node: "Click_Booth", icon: "🎀", label: "Photobooth", eyebrow: "smile, sayang", title: "Sweet Photobooth" },
  lookbook: { node: "Click_Lookbook", icon: "👗", label: "Lookbook", eyebrow: "vol. 1 · every look a favorite", title: "Her Lookbook" },
  garden: { node: "Click_Garden", icon: "🌸", label: "Poems", eyebrow: "words that grew by the window", title: "Garden of Words" },
  tea: { node: "Click_Tea", icon: "🫖", label: "Tea", eyebrow: "pull up a chair, the tea is warm", title: "Tea for Two" },
  reasons: { node: "Click_Reasons", icon: "⭐", label: "Reasons", eyebrow: "a jar of folded paper stars", title: "Little Reasons" },
  letter: { node: "Click_Letter", icon: "💌", label: "Letter", eyebrow: "left on your pillow", title: "A Letter for You" },
};

export const HOME = {
  intro: "This room was made for you, one petal, one photo, one word at a time. Everything in here glows because you do.",
  explore: [
    ["moments", "the polaroids over the bed hold our moments"],
    ["trips", "the suitcases by the bed remember our getaways"],
    ["mirror", "the mirror remembers your prettiest days"],
    ["booth", "the ring light opens a real photobooth, just for you"],
    ["lookbook", "the clothing rack keeps your lookbook"],
    ["garden", "the window keeps my poems"],
    ["tea", "the pink armchair is yours: sit down, tea is ready"],
    ["reasons", "the jar is full of reasons"],
    ["letter", "and there's a letter waiting on the bed"],
  ],
  tip: "Tap the music box on the nightstand for a little song. The moon button switches day and night.",
};

export const COPY = {
  moments: "Every photobooth strip, every squeezed-in selfie. My favorite collection in the whole world.",
  mirror: "Mirror, mirror, don't even bother answering. We already know.",
  lookbook: "Every outfit is a little mood. Here are some of my favorites so far.",
  booth: "Your own little photobooth. Pick a frame, press start and strike your poses. The strip saves straight to your phone.",
  boothPrivacy: "Your camera stays on this device. Nothing is uploaded, ever.",
  reasons: "I folded a paper star for every reason I could think of. There are more, I just ran out of jar.",
  garden: "Poems that grew by the window while I was thinking of you.",
};

export const COMPLIMENTS = [
  "Not a single bad angle today.",
  "Glowing. Officially.",
  "The camera is the lucky one.",
  "Main-character lighting, as always.",
  "Pretty enough to make the fairy lights jealous.",
  "Ten out of ten. No filter needed.",
  "That smile should come with a warning.",
  "Blush level: perfect.",
];

export const POEMS = [
  {
    title: "Sweet Tingling",
    lines: [
      "Something soft is blooming", "where my heart keeps its quiet,", "a tingling, pink and patient,", "like dawn learning your name.", "",
      "I never planned a garden.", "You walked in, and things grew:", "the light, the laughter, the mornings,", "the brave, small hope of “us”.", "",
      "No wonder what would become.", "I've stopped asking the stars;", "they only ever answer", "with the shape of your smile.",
    ],
  },
  {
    title: "Golden Hour",
    lines: [
      "You tilt your face toward the window", "and the evening forgets to leave.", "Light pools gold along your lashes;", "even the dust stands still to see.", "",
      "Take the picture, take a hundred,", "chase the angle, find the glow.", "I'll keep the one the lens forgot:", "you, laughing, when you didn't know.",
    ],
  },
  {
    title: "Cloud Dress",
    lines: [
      "If the clouds could choose a dress,", "they'd borrow something pink of yours,", "the soft one with the ribbon,", "the one that twirls through doors.", "",
      "You wear the day as if it's tailored,", "the sun a brooch, the breeze a seam,", "and every street becomes a runway", "for a girl who walks inside a dream.",
    ],
  },
  {
    title: "Plant Me by Your Window",
    lines: [
      "Plant me by your window;", "I'll grow toward your light,", "learn the hour that you wake in,", "learn the way you say goodnight.", "",
      "Some loves arrive like thunder.", "Ours came in like spring:", "a quiet seed, a first rain,", "and then, everything.",
    ],
  },
  {
    title: "Fairy Lights",
    lines: [
      "When the room goes soft and dim", "and the little lights come on,", "I count them like the moments", "I have loved you, one by one.", "",
      "There aren't enough bulbs, darling,", "not enough string or night,", "so I hung up all your photographs", "and let them be the light.",
    ],
  },
  {
    title: "Petal Weather",
    lines: [
      "Petals fall like they're in no hurry,", "pink on the sill, pink on the floor.", "Stay a little; the room is whispering", "this is what slow days are for.",
    ],
  },
];

export const REASONS = [
  "The way your whole face lights up when a selfie comes out perfect.",
  "You make a food court feel like a fancy date.",
  "Your real laugh, the one that scrunches your eyes.",
  "You can turn a red headband into a whole season.",
  "You send me pictures, and I get to see the world your way.",
  "You're brave enough to try every new look.",
  "The bow headband. Enough said.",
  "You make every photobooth feel like a celebration.",
  "Pizza makes you genuinely, adorably happy.",
  "You're soft and strong at the same time.",
  "You make me want to be better at everything, even at taking your photos.",
  "You listen to my nerdy explanations like they're bedtime stories.",
  "Ordinary days turn special the moment you're in them.",
  "You look at flowers like they're telling you secrets.",
  "Pink. On you. Always.",
  "You make me laugh when I'm tired.",
  "You're my favorite notification.",
  "You eat ice cream like it's an adventure.",
  "You turn every mirror into a little stage.",
  "The way you say my name.",
  "You remember the small things.",
  "With you, anywhere feels like home.",
  "Your kindness, even when nobody's watching.",
  "“Sweet Tingling” is the only way to describe you.",
  "You still give me butterflies.",
  "Your style: sweet, soft, and a little bit bold.",
  "You're beautiful without trying, and unstoppable when you try.",
  "You cook with your whole heart.",
  "Your sleepy face.",
  "Every photo of us looks like a happy ending.",
  "You chose me.",
  "You make plans feel like adventures and adventures feel like home.",
  "Your curls for the occasion. And your bangs. And your everything.",
  "You're the reason I look forward to weekends.",
  "You make silence feel comfortable.",
  "You believe in me on the days I don't.",
  "Your peace sign in every other picture.",
  "You make my heart do the tingling thing. Every single time.",
  "No wonder what would become; I just want it to become with you.",
  "Because you're you, and that's my favorite thing in the world.",
];

export const LETTER = {
  greeting: "My Sweet Tingling,",
  paragraphs: [
    "I'm not very good at saying soft things out loud. I'm better at building things. So I built you this: a little room where every corner is about you.",
    "The mirror is here because you love a good selfie, and because every time you show me one, I think the camera is the lucky one. The polaroids hang on fairy lights because our moments deserve to glow. The window keeps the words I'm too shy to say, and the jar keeps reasons I will never run out of.",
    "I call you Sweet Tingling because that is exactly what you are to me: a sweetness that tingles around my heart and never quite goes away. I don't know everything that will become of us. No wonder what would become, I just know I want to find out with you, one ordinary, beautiful day at a time.",
    "Come back to this room whenever you need reminding. It will always be here. So will I.",
  ],
  closing: "Yours, always,",
  signature: "Rucci",
};

// Tea for Two: she sits in the shell armchair. "Pour the tea" tilts the teapot in the room and reveals
// today's blend (it changes every day). Tea talk = question cards for the two of you.
export const TEA = {
  lead: "Sit with me for a minute. The tea is warm, the cake is pink, and nobody is in a hurry.",
  seatTip: "You're sitting in the pink armchair now. Drag to look around the room from your seat.",
  blends: [
    { name: "Rose & Lychee", note: "Sweet, a little floral, impossible to stop at one cup. Remind you of anyone?" },
    { name: "Jasmine Pearl", note: "It unfolds slowly, like your laugh when you're trying not to laugh." },
    { name: "Strawberry Milk Oolong", note: "Pink, soft, and secretly strong. Very you." },
    { name: "Peach Blossom White", note: "Light enough for a lazy morning, warm enough for a long talk." },
    { name: "Honey Chamomile", note: "For the nights you've been brave all day. Rest now, sayang." },
    { name: "Lavender Earl Grey", note: "A little classy, a little dreamy, like your Sunday outfits." },
    { name: "Sakura Sencha", note: "Spring in a cup, for the girl who brings spring with her." },
    { name: "Vanilla Rooibos", note: "Cozy, golden, zero caffeine, all comfort." },
    { name: "Hibiscus Berry", note: "Bright pink and a bit bold. For red-lipstick days." },
    { name: "Matcha Latte, extra foam", note: "Calm, then sweet at the end, like the last minute of a long phone call." },
  ],
  talkIntro: "Tea talk: one question per card. Answer it out loud, or save it for our next date.",
  talk: [
    "What's one tiny moment from this week you want to keep forever?",
    "If we had a whole free day tomorrow, what's the first thing we'd do?",
    "Which outfit of yours should I see again soon?",
    "What song should be playing in this room right now?",
    "Where should we take our next photobooth strip?",
    "What did you think the first time we met? Be honest.",
    "What's your comfort food on a rainy day?",
    "If our story were a movie, what would the title be?",
    "What's a little thing I do that makes you smile?",
    "If time and money didn't matter, where would our next trip be?",
    "What's one thing you're proud of yourself for lately?",
    "Describe your dream Sunday, from morning to night.",
    "Which photo of us is your favorite, and why?",
    "What's a small habit of mine you secretly like?",
    "Besides me, who would you love to have tea with?",
    "What's something new you want us to try together?",
    "Perfect date: fancy dinner, street food, or staying in?",
    "Which flower matches you best?",
    "What do you want to be doing five years from now?",
    "What's a memory that still makes you laugh out loud?",
    "Pick a color for our next matching outfit.",
    "What's one wish you haven't told me yet?",
    "What makes a day feel like a good day to you?",
    "If this room had one more corner, what should it be?",
  ],
};

// Trips: the suitcases by the bed. Newest trip first; each one gets a luggage tag on the suitcase (up to 3 show).
// Photos come from photo_picks.json "trips" (each photo has trip + stop keys that match the keys below).
export const TRIPS = {
  lead: "Every getaway gets a tag on the suitcase. Pick a boarding pass and we'll walk through it again, day by day.",
  more: "More stamps to collect. Where to next, sayang?",
  pass: { passengers: "Rucci & Sweet Tingling", from: "Home", seat: "next to you", class: "holiday" },
  list: [
    {
      key: "vilo-prewed-2026",
      place: "Vilo",
      region: "pre-wedding shoot",
      from: "2026-07-05",
      to: "2026-07-20",
      by: "heart",
      via: "💍",
      theme: "wedding",
      passNote: "pre-wedding · class: forever",
      icon: "💍",
      tag: { color: "#fbf1e7", ink: "#b3283d", sub: "Jul 2026", heart: true },
      title: "Tied with a red string",
      intro: "Our pre-wedding day at Vilo: a lake, a tiny house, a white home we pretended was ours, a big tree to dance under, one clear umbrella and a red string between our fingers. The rings came first, of course.",
      days: [
        { date: "2026-07-05", title: "The rings", stops: [
          { key: "rings", icon: "💍", name: "Choosing our rings", note: "A late-night ring hunt, two hands on an escalator and a little gold circle that suddenly made everything real." } ] },
        { date: "2026-07-20", title: "Our pre-wedding day", stops: [
          { key: "lakeside", icon: "🌿", name: "Talking by the lake", note: "Striped chairs, a table by the water and the easiest conversation in the world. A few head pats were involved." },
          { key: "little-house", icon: "🛖", name: "The little house", note: "A tiny house built for two. I went down on one knee, you laughed, and the shutter kept clicking." },
          { key: "our-home", icon: "🏡", name: "Looking at our future home", note: "We stood in front of the white house and pretended it was ours. Someday we'll have a door of our own to come home to." },
          { key: "dance", icon: "💃", name: "Dancing under the tree", note: "No music, just the leaves. One hand up, one more twirl, and you in that black dress." },
          { key: "red-string", icon: "🧵", name: "The red string", note: "They say the people we're meant for are tied to us with an invisible red string. Ours isn't invisible anymore." },
          { key: "umbrella", icon: "☂️", name: "Under one umbrella", note: "Sun, not rain, but I'll hold the umbrella over you anyway. Today, and every day after." },
          { key: "grass", icon: "🌱", name: "Face to face on the grass", note: "Knees touching, laughing at nothing, talking about everything that comes next." },
          { key: "props", icon: "🤍", name: "Veil, shoes and lilies", note: "The little things that made the day: your veil, our shoes side by side, calla lilies and the clear umbrella." },
          { key: "golden-hour", icon: "🌅", name: "Golden hour", note: "The Vilo boat on the lake, the fountain path and the white houses glowing as our day ended." } ] },
      ],
      postcard: {
        photo: "2026-07-20_125540_vilo",
        front: "Our someday starts here",
        back: "We practiced forever today: a dance under the tree, a little house for two and a red string I never want to untie. Next stop, the real thing.",
        sign: "R.",
      },
    },
    {
      key: "banyuwangi-2025",
      place: "Banyuwangi",
      region: "East Java",
      from: "2025-11-24",
      to: "2025-11-30",
      by: "train",
      icon: "🌊",
      tag: { color: "#f6c9d6", ink: "#b4577a", sub: "Nov 2025" },
      title: "Sea, mist and sambal",
      intro: "Seven days at the eastern tip of Java: a long train ride, a swing by the sea, a misty morning in the hills and far too many photos of you. No regrets.",
      days: [
        { date: "2025-11-24", title: "All aboard", stops: [
          { key: "train-in", icon: "🚃", name: "The long train ride", note: "A whole day on the train, and somehow it went by fast. Noodles, naps and your head on my shoulder." } ] },
        { date: "2025-11-25", title: "Seafood by the sea", stops: [
          { key: "seafood-night", icon: "🦐", name: "Dinner on the dark sand", note: "Grilled seafood, then a walk along the water at night. You danced, and the sea kept time." } ] },
        { date: "2025-11-26", title: "Breakfast that slaps", stops: [
          { key: "sego-tempong", icon: "🌶️", name: "Sego tempong", note: "Rice, greens and a sambal so hot it feels like a slap. It did. We loved it anyway." } ] },
        { date: "2025-11-27", title: "Into the mist", stops: [
          { key: "bobocabin", icon: "🏕️", name: "Bobocabin morning", note: "Up before the sun for the mist on the hills. You turned a field of cabins into a photo shoot." } ] },
        { date: "2025-11-28", title: "Swing by the sea", stops: [
          { key: "beach", icon: "🏖️", name: "The beach with the swing", note: "Boats, clouds rolling in, sand everywhere. My favorite afternoon of the whole trip." },
          { key: "cafe-after-beach", icon: "☕", name: "Coffee after the beach", note: "Salty hair, iced coffee and that soft glow after a long day in the sun." } ] },
        { date: "2025-11-29", title: "Palms, then the train home", stops: [
          { key: "dessert", icon: "🍨", name: "Dessert, round two", note: "We liked that café so much we went back the next morning." },
          { key: "beach-cafetaria", icon: "🌴", name: "Lunch under the palms", note: "Palm trees, a sea breeze and croissants. You in pink, me with the camera." },
          { key: "night-train", icon: "🌙", name: "The night train", note: "The comfy train home. Window seat for you, of course." } ] },
        { date: "2025-11-30", title: "Home again", stops: [
          { key: "home", icon: "🏡", name: "Back home", note: "Sleepy, sun-kissed and already missing it." } ] },
      ],
      postcard: {
        photo: "2025-11-28_165830_bwi",
        front: "Greetings from Banyuwangi",
        back: "Wish you were here? You were, and that was the whole point. Next trip, you pick the place.",
        sign: "R.",
      },
    },
  ],
};
