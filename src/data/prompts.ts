// Free prompt library. Write [blanks] in square brackets: they are highlighted and listed as "Fill in".
export type Prompt = {
  slug: string;
  title: string;
  category: 'Cinematic' | 'Product' | 'Portraits' | 'Work';
  summary: string;
  prompt: string;
  blanks: Record<string, string>; // blank -> example value
  tools: string[];
  tips: string[];
  workshop: string; // related workshop slug
  ratio: string;
  image?: string; // result of the full prompt, e.g. /img/p/neon-rain-street.webp
  basic: string; // the lazy one-line prompt most people type
  basicImage?: string; // result of the basic prompt, for the drag-to-compare preview
};

export const PROMPTS: Prompt[] = [
  {
    slug: 'neon-rain-street',
    title: 'Neon rain street at night',
    category: 'Cinematic',
    summary: 'A moody film still: one figure, a wet street, neon reflections and haze.',
    prompt:
      'Cinematic film still of [subject] walking alone through a narrow city street at night, just after rain. Wet cobblestones reflect [colour] neon signs. Shot on a 35mm lens at eye level, shallow depth of field, soft haze in the air. Moody high-contrast light, gentle film grain, [aspect ratio] widescreen frame.',
    blanks: { subject: 'a woman in a long trench coat', colour: 'red and teal', 'aspect ratio': '2.39:1' },
    tools: ['Nano Banana (Gemini)', 'Midjourney', 'Krea'],
    tips: [
      'Change the lens to change the feeling: 24mm feels wide and lonely, 85mm feels close and personal.',
      'Keep one light colour dominant. Two neon colours look cinematic; five look like a video game.',
      'For a series, keep the subject description identical and only change the street or time.',
    ],
    workshop: 'make-ai-images-look-real',
    ratio: '2.39:1',
    basic: 'a woman walking in a street at night',
  },
];
export const PROMPT_BY_SLUG = Object.fromEntries(PROMPTS.map((p) => [p.slug, p]));
