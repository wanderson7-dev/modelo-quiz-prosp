// DATA FOR THE "ARCHANGEL MICHAEL" QUIZ (start + quiz flow)

export type Question =
  | { type: "number"; text: string; placeholder: string }
  | { type: "choice"; text: string; options: string[] };

export const QUESTIONS: Question[] = [
  // BLOCK 1 — Financial Awakening
  { type: "number", text: "[NAME], if you looked at your bank account today, how much would you have available?", placeholder: "Enter numbers only (e.g. 1500)" },
  { type: "choice", text: "[NAME], do you feel like you're living the life God dreamed for you?",
    options: ["Yes, but I know I can live more", "No, I feel I'm far from it", "Sometimes I wonder about this..."] },
  { type: "choice", text: "How often do you feel an emptiness in your chest... as if something is missing?",
    options: ["Every day", "A few times a week", "Rarely"] },
  { type: "choice", text: "Do you feel stuck in the same negative cycles for years?",
    options: ["Yes, it feels like a loop", "Sometimes I feel this", "I'm not sure"] },
  { type: "choice", text: "If the life you live today was the direct result of your own choices... would you be satisfied?",
    options: ["No, I want to change", "More or less", "Yes, but I want more"] },
  { type: "choice", text: "How many times have you asked God for a sign to change your life?",
    options: ["Many times", "A few times", "I don't usually ask for signs", "This is my first time"] },
  // BLOCK 2 — Faith & Commitment
  { type: "choice", text: "[NAME], if today were your final faith test… what would you do right now?",
    options: ["I would take action like someone who believes in miracles", "I'd take a small, scared step... but still take a step", "I'd stay frozen... one more time... just like the other times I gave up"] },
  { type: "choice", text: "Do you believe God can transform your life with just one single decision from you?",
    options: ["Yes, absolutely", "I have doubts", "I don't know"] },
  { type: "choice", text: "Are you willing to make TODAY your day of faith and responsibility for your new life?",
    options: ["Yes, I'm ready", "I need a clearer sign", "No"] },
  // BLOCK 3 — Vision & Desire
  { type: "choice", text: "If God gave you the chance to win your dream home… what would it look like?",
    options: ["Large, with several rooms", "A modern apartment", "A simple house, but full of peace", "I don't think much about it"] },
  { type: "choice", text: "What car do you imagine parked in front of your ideal home?",
    options: ["A luxury SUV", "A comfortable sedan", "A simple but reliable car", "I don't care about cars"] },
  { type: "choice", text: "What is your family life like today?",
    options: ["I feel there's a lack of unity", "I miss someone special", "I have a good family, but we can be happier", "I don't think much about it"] },
  { type: "choice", text: "If you could wake up tomorrow with perfect health… what would be different?",
    options: ["More energy to chase my dreams", "Being able to play sports without pain", "Feeling good about my body", "My health is good, but I want more vitality"] },
  { type: "choice", text: "If you received a large sum of money today… what would you do first?",
    options: ["Pay off my debts", "Buy a house", "Fulfill my family's dream", "Invest in my future"] },
  { type: "choice", text: "Imagine that 30 days from now, your life is 100% transformed. Which of these images represents your future?",
    options: ["Luxury home and financial freedom", "Perfect health and vitality", "Happy family and love", "Travel and new experiences"] },
  // BLOCK 4 — Breaking Blocks
  { type: "choice", text: "Do you feel there's something spiritual or emotional blocking you?",
    options: ["Yes, a weight I can't explain", "Sometimes I feel this", "No"] },
  { type: "choice", text: "Which of these statements best describes you?",
    options: ["I feel cursed, nothing ever works out for me", "My life has never been easy", "I don't feel worthy", "I lack energy and motivation"] },
  { type: "choice", text: "Do you accept to be part of a group of people who decided to create their dream life through the power of faith?",
    options: ["Yes, I accept", "I'm not sure", "I need to think about it"] },
  { type: "choice", text: "If you could change just one thing right now... what would it be?",
    options: ["My financial situation", "My relationships", "My health", "My purpose in life"] },
  { type: "choice", text: "If God gave you the chance to start over today… would you accept?",
    options: ["Yes, without hesitation", "Yes, but with some fear", "I'm not ready"] },
];

export function tagFor(i: number): string {
  if (i <= 5) return "Financial Awakening";
  if (i <= 8) return "Faith & Commitment";
  if (i <= 14) return "Vision & Desire";
  return "Breaking Blocks";
}

export type Achievement = {
  name: string;
  img: string;   // file inside /public/achievements (emoji is the fallback if it fails to load)
  emoji: string;
  sub: string;
  btn: string;
};

export const ACH: Record<string, Achievement> = {
  mult:      { name: "100x Multiplication", img: "100x-god.webp", emoji: "✨", sub: "", btn: "⚡ YES! I receive 100x more!" },
  future:    { name: "I Choose My Future", img: "i-choose-my-future.jpg", emoji: "🔮", sub: "The power to change your life is in your hands!", btn: "⚡ Continue Evolution" },
  faith:     { name: "Faith Decision", img: "faith.webp", emoji: "🙏", sub: "🙏 Your Faith Will Move Mountains", btn: "⚡ Continue Evolution" },
  home:      { name: "Dream Home", img: "dream-house.webp", emoji: "🏠", sub: "🏠 Your Dream Home Is on Its Way", btn: "⚡ Continue Evolution" },
  car:       { name: "Dream Car", img: "dream-car.webp", emoji: "🚗", sub: "🚗 Your Dream Car Is Reserved", btn: "⚡ Continue Evolution" },
  family:    { name: "Happy Family", img: "family.webp", emoji: "👨‍👩‍👧‍👦", sub: "👨‍👩‍👧‍👦 The Happy Family You Deserve", btn: "⚡ Continue Evolution" },
  health:    { name: "Perfect Health", img: "health.jpg", emoji: "❤️", sub: "❤️ Your Perfect Health Is Activated", btn: "⚡ Continue Evolution" },
  abundance: { name: "Abundance", img: "abundance.webp", emoji: "💸", sub: "💸 Imagine… $277,000 being deposited into your account right now!", btn: "⚡ YES! I believe, I receive!" },
  boost:     { name: "100x Boost", img: "100x-boost.webp", emoji: "⚡", sub: "⚡ Your Manifestation Power Just Multiplied by 100x", btn: "⚡ Continue Evolution" },
  blocks:    { name: "Blocks Broken", img: "blocks-broken.webp", emoji: "🔓", sub: "🔓 All Mental Blocks Have Been Removed", btn: "⚡ Continue Evolution" },
};

// question index -> achievement unlocked right after answering it
export const UNLOCK_AFTER: Record<number, string> = {
  0: "mult", 4: "future", 7: "faith", 9: "home", 10: "car",
  11: "family", 12: "health", 13: "abundance", 14: "boost", 15: "blocks",
};

/* Video -> step map: v1 name · v2 vow · v3 question 1 · v4 questions 2-6
   v5 questions 7-9 · v6 questions 10-15 · v7 questions 16-20 · v8 loading */
export const CLIPS: Record<string, string> = {
  entrance: "v1", affirm: "v2", q0: "v3", q1: "v4", q6: "v5", q9: "v6", q15: "v7", loading: "v8",
};

// fixed order of the speech clips, used to know which one to preload next
export const CLIP_ORDER = ["v1", "v2", "v3", "v4", "v5", "v6", "v7", "v8"];

export const MEDIA_PATH = "/videos/michael/";
export const MEDIA_V = "?v=1"; // bump when the video files change (busts the mobile cache)
export const BGM_SRC = "/songs/bgm.mp3"; // optional background track (silently skipped if missing)

export const LOADING_STAGES: [number, string][] = [
  [0, "Starting transformation..."],
  [22, "Reading the desires of your heart..."],
  [45, "Aligning your energy with the divine..."],
  [68, "Breaking spiritual blocks..."],
  [85, "Writing your Sacred Script, word by word..."],
  [97, "Finalizing your manifestation..."],
];
