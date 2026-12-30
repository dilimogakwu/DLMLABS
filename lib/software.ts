export type App = { id: string; no: string; title: string; kind: string; platform: string; body: string; label: string; ink: string; look: "lined" | "number" | "dark" | "index"; description: string };
export type Game = { id: string; title: string; kind: string; art: string; spine: string; ink: string; caption?: boolean; zoom?: number; description: string };

export const apps: App[] = [
  { id: "sampler", no: "01", title: "SAMPLER!", kind: "Mobile sampler", platform: "iOS / Android / Web", body: "#e8322f", label: "#ffffff", ink: "#111", look: "number", description: "A thumb-driven sampler for sketching beats fast. Sixteen pads, slicing, pitch shifting and instant export." },
  { id: "cookie", no: "02", title: "COOKIE", kind: "Chord explorer", platform: "Web / iPadOS", body: "#ffd400", label: "#1f7a3f", ink: "#fff", look: "index", description: "Turns chord progressions into a playable grid, so you can find voicings and substitutions without theory getting in the way." },
  { id: "dbdj", no: "03", title: "Deadbeat DJ", kind: "Synth + sequencer", platform: "Web / Android", body: "#26262a", label: "#d7ff1f", ink: "#111", look: "lined", description: "An interactive synth with keyboard and honeycomb layouts, scale locking and an 8-channel step sequencer." },
  { id: "filterer", no: "04", title: "Filterer", kind: "AI clean edits", platform: "Desktop", body: "#cfccc6", label: "#17171a", ink: "#ff4b1f", look: "dark", description: "Isolates the vocal, finds explicit words with word-level timing, then mutes, beeps or ducks them while the instrumental plays on." },
  { id: "offcut", no: "05", title: "Offcut", kind: "Granular instrument", platform: "VST3 / AU", body: "#1b2cff", label: "#ff5bb8", ink: "#111", look: "index", description: "A plugin that turns micro-samples of percussion and found sound into playable pads and rhythm beds." },
  { id: "bassface", no: "06", title: "BassFace", kind: "Sample synth", platform: "VST3", body: "#ff8fcb", label: "#ffffff", ink: "#111", look: "lined", description: "An 8-voice sample synthesizer built with JUCE. Drag in a sound, repitch it and trigger it from any MIDI controller." },
];

export const games: Game[] = [
  { id: "doomscrollers", title: "DOOMSCROLLERS", kind: "Rhythm game", art: "doomscrollers", spine: "#f0479f", ink: "#fff", description: "The scroll, turned into a rhythm game. Tap to the beat, climb the leaderboard and upload your own songs." },
  { id: "traffic", title: "Traffic Rush", kind: "Arcade", art: "traffic", spine: "#126b4b", ink: "#fff", description: "Keep the junction clear. Tap cars to stop or go and swipe to boost, on the streets of Lagos or Downtown." },
  { id: "survivors", title: "Survivors", kind: "3D horde roguelite", art: "survivors", spine: "#7a3fe0", ink: "#fff", zoom: 1.55, description: "A sticker-styled 3D horde survival roguelite with heroes, unlocks and maps, built in Godot." },
  { id: "beadfall", title: "Beadfall", kind: "Peg shooter", art: "beadfall", spine: "#1f7a4a", ink: "#ffd27a", zoom: 1.2, description: "A browser peg-shooter drawn from African textile patterns. Fifty boards. Every bounce counts." },
  { id: "ludo", title: "Ludo Arena", kind: "Online multiplayer", art: "ludo", spine: "#2b8df0", ink: "#fff", caption: true, description: "Real-time Ludo against friends, strangers or bots, on web and mobile." },
  { id: "bonanza", title: "Bonanza Bandits", kind: "Retro heist", art: "bonanza", spine: "#0b0d2a", ink: "#ffd400", zoom: 1.12, description: "A retro heist adventure. Sneak in, stun the guards and collect every bag to advance." },
  { id: "party", title: "Party Connect", kind: "Social party game", art: "party", spine: "#ffe000", ink: "#ff00e5", description: "Create a room, share the code, pick an avatar and play together from your phones." },
  { id: "squeegee", title: "Squeegee Speedster", kind: "Arcade", art: "squeegee", spine: "#ff2288", ink: "#fff", caption: true, description: "Clean as many windscreens as you can before the light turns green." },
];
