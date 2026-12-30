export type Skill = { text: string; serif?: boolean; work?: number };
/** `work` links a skill to the project that shows it off. */
export const skills: Skill[] = [
  { text: "3D Animation", work: 27 },
  { text: "Character Design", serif: true, work: 6 },
  { text: "Motion Graphics", work: 26 },
  { text: "Game Design", serif: true, work: 22 },
  { text: "UI/UX", work: 24 },
  { text: "Brand Identity", serif: true, work: 3 },
  { text: "Stage Visuals", work: 8 },
  { text: "Music Production", serif: true, work: 19 },
  { text: "DJing", work: 18 },
  { text: "Creative Coding", serif: true, work: 21 },
  { text: "Audio Plugins", work: 17 },
  { text: "Product Ads", serif: true, work: 1 },
  { text: "Web Development", work: 23 },
  { text: "Event Direction", serif: true, work: 11 },
];
