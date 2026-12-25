// Collection pages: one page per big search phrase ("chatgpt prompts", "midjourney prompts"...).
// Each lives at the site root (/chatgpt-prompts/) and lists the matching prompts.
import { PROMPTS, type Prompt } from './prompts';

export type Collection = {
  slug: string;
  keyword: string; // H1 and main search phrase
  title: string; // <title>, under 60 characters
  description: string; // meta description, 120–160 characters
  answer: string; // 2–3 sentence direct answer at the top (for Google snippets and AI answers)
  match: (p: Prompt) => boolean;
  faq: [string, string][];
};

const has = (p: Prompt, ...tools: string[]) => p.tools.some((t) => tools.some((x) => t.includes(x)));

export const COLLECTIONS: Collection[] = [
  {
    slug: 'chatgpt-prompts', keyword: 'ChatGPT prompts', title: 'Free ChatGPT prompts: copy-and-paste templates',
    description: 'Free ChatGPT prompts for work, careers, marketing and planning. Copy a template, fill in the blanks and get a finished answer, not a generic one.',
    answer: 'A good ChatGPT prompt gives the AI a role, your real details, the exact output you want and a limit (length, format or tone). Every prompt below follows that pattern: copy it, replace the [blanks] with your own details and paste it into ChatGPT, Claude or Gemini.',
    match: (p) => p.field === 'work',
    faq: [
      ['What makes a good ChatGPT prompt?', 'Four things: a role ("act as a recruiter"), your real details (paste your CV, notes or numbers), the exact output you want (a table, five options, under 120 words) and a rule that keeps it honest ("use only facts from my CV").'],
      ['Do these prompts work in Claude and Gemini too?', 'Yes. They are written in plain language, so they work in ChatGPT, Claude, Gemini and most other AI assistants.'],
      ['Are the prompts free?', 'Yes. Every prompt in the library is free to copy and use, for personal or business work.'],
    ],
  },
  {
    slug: 'midjourney-prompts', keyword: 'Midjourney prompts', title: 'Free Midjourney prompts with before-and-after examples',
    description: 'Free Midjourney prompts for cinematic shots, lighting, products and posters. Each one shows what a basic prompt gives versus the full template.',
    answer: 'The best Midjourney prompts describe the subject, the camera (shot size, angle, lens), the light and the mood, then add a format such as 16:9. The prompts below are built that way: copy one, fill in the [blanks] and add --ar with the aspect ratio shown.',
    match: (p) => has(p, 'Midjourney'),
    faq: [
      ['How do I set the aspect ratio in Midjourney?', 'Add --ar and the ratio at the end of the prompt, for example --ar 16:9 for widescreen or --ar 4:5 for an Instagram post. Each prompt below lists the format it was written for.'],
      ['Why do my Midjourney images look generic?', 'Usually because the prompt only names the subject. Adding camera terms (85mm lens, low angle), a light source (window light, golden hour) and a mood makes the result look like a real photograph.'],
      ['Can I use these prompts in other image tools?', 'Yes. They also work in Nano Banana (Gemini), ChatGPT images and Krea.'],
    ],
  },
  {
    slug: 'gemini-prompts', keyword: 'Gemini & Nano Banana prompts', title: 'Free Gemini and Nano Banana prompts for photos',
    description: 'Free Nano Banana prompts for Gemini: trending photo edits, action figures, film looks, portraits and product shots. Copy, fill in the blanks, upload your photo.',
    answer: 'Nano Banana is the image model inside Google Gemini. It is best at editing your own photos, so most prompts here start with "my photo": upload a picture, paste the prompt, replace the [blanks] and ask it to keep the face or product exactly the same.',
    match: (p) => has(p, 'Nano Banana', 'Veo'),
    faq: [
      ['What is Nano Banana?', 'Nano Banana is the nickname for Google\'s Gemini image model. You can use it for free in the Gemini app to create and edit images by describing what you want.'],
      ['How do I keep my face the same in Gemini edits?', 'Upload a clear, well-lit photo and add "keep the face exactly the same" to the prompt. Change one thing at a time if the likeness starts to drift.'],
      ['Are these the viral Gemini photo trends?', 'Yes, the AI photo trends section covers the popular looks: action figures, chibi figures, film and Y2K photos, colour grading, travel posters, miniature worlds and more.'],
    ],
  },
  {
    slug: 'ai-photo-prompts', keyword: 'AI photo prompts', title: 'Free AI photo prompts: trends, portraits and products',
    description: 'Free AI photo prompts for the latest trends, realistic portraits, selfies and product photos. Each prompt has blanks to fill in and a ready example.',
    answer: 'An AI photo prompt works best when it describes a real photograph: the subject, the lens, the light and what to keep unchanged. Pick a prompt below, upload your photo if it asks for one, fill in the [blanks] and paste it into Gemini, ChatGPT or Krea.',
    match: (p) => ['trends', 'people', 'product'].includes(p.field),
    faq: [
      ['How do I make AI photos look real?', 'Ask for real skin texture, name a lens and light source, and add "no beauty filter". Small imperfections are what make a photo believable.'],
      ['Which app should I use for AI photos?', 'Gemini (Nano Banana) and ChatGPT are best for editing your own photos. Midjourney and Krea are strong for creating new images from text.'],
      ['Can I use these photos for my business?', 'Yes for your own photos and products. Don\'t use other people\'s faces or brands without permission, and say an image is AI-made where the platform asks.'],
    ],
  },
  {
    slug: 'ai-video-prompts', keyword: 'AI video prompts', title: 'Free AI video prompts for Veo, Higgsfield and Kling',
    description: 'Free AI video prompts with camera moves like dolly-in, tracking and orbit shots, plus a Veo 3 product video template. Copy, fill in and generate.',
    answer: 'AI video tools follow structure: describe the shot, one camera movement, the light, the action and the sound, and give the length in seconds. The prompts below each describe one clear move so the video stays smooth.',
    match: (p) => has(p, 'Higgsfield', 'Veo', 'Kling'),
    faq: [
      ['How long should an AI video prompt be?', 'Two to five sentences: shot, camera move, light, action and sound. Longer prompts often make the video change direction halfway.'],
      ['Why does my AI video look shaky or random?', 'Usually the prompt asks for several moves at once. Use one camera move per clip and say "smooth, no cuts".'],
      ['Can I turn a photo into a video?', 'Yes. Most tools let you upload an image as the first frame and then describe the movement.'],
    ],
  },
  {
    slug: 'ai-portrait-prompts', keyword: 'AI portrait prompts', title: 'Free AI portrait prompts: headshots, LinkedIn, selfies',
    description: 'Free AI portrait prompts for realistic headshots, LinkedIn photos, editorial portraits and selfies that still look like you. Copy and fill in the blanks.',
    answer: 'A realistic AI portrait names the person, the expression, the lens (85mm flatters faces), the light and the background, and asks for natural skin texture. To keep your own likeness, upload a clear selfie and add "same face, no heavy retouching".',
    match: (p) => p.field === 'people',
    faq: [
      ['How do I get a professional headshot with AI?', 'Upload a sharp selfie taken in daylight, then use the headshot or LinkedIn prompt: it sets the framing, clothes, light and a plain background while keeping your face the same.'],
      ['Which lens should I put in a portrait prompt?', 'An 85mm lens at f/1.8–f/2 gives the classic flattering portrait with a soft background. Wide lenses distort faces.'],
      ['Is it OK to use an AI headshot on LinkedIn?', 'Yes, as long as it still looks like you. Avoid edits that change your face, age or body.'],
    ],
  },
];

export const promptsIn = (c: Collection) => PROMPTS.filter(c.match);
