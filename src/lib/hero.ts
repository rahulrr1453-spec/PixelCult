export type Dialogue = {
  id: string;
  show: number;
  hide: number;
  quote: string;
  speaker: string;
  film: string;
};

export const DIALOGUES: Dialogue[] = [
  {
    id: "d1",
    show: 0.1,
    hide: 0.3,
    quote: "Fast, clear websites and booking tools built around your clients.",
    speaker: "Client Focus",
    film: "Web & Booking",
  },
  {
    id: "d2",
    show: 0.35,
    hide: 0.55,
    quote: "Hands-on software training and final-year project mentorship.",
    speaker: "NextSkills",
    film: "Practical Training",
  },
  {
    id: "d3",
    show: 0.6,
    hide: 0.8,
    quote: "Direct communication from requirements to launch and ongoing support.",
    speaker: "The Collective",
    film: "Bengaluru Team",
  },
];

export const HERO_TEXT_FADE_END = 0.08;
