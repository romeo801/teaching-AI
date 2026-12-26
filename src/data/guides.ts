// Free guides: answer real questions people search for (and ask AI assistants), then point to the matching workshop.
// Each section: h = heading, p = paragraphs, steps = numbered list (optional).
export type Guide = {
  slug: string;
  title: string;
  seoTitle?: string; // shorter browser title when the headline is long
  description: string;
  published: string; // YYYY-MM-DD
  updated?: string; // YYYY-MM-DD, when facts were last checked
  workshop?: string; // slug of the related workshop
  course?: string; // slug of the related hands-on course
  answer: string; // the short direct answer shown first (what answer engines quote)
  sections: { h: string; p?: string[]; steps?: string[]; table?: { head: string[]; rows: string[][] }; compare?: string[] }[];
  faq: [string, string][];
};

import { MORE_GUIDES } from './guides-more';

const BASE_GUIDES: Guide[] = [
  {
    slug: 'ai-product-photos-from-a-phone-photo',
    title: 'How to make product photos with AI from one phone photo',
    description: 'A step-by-step method to turn one plain photo of your product into shop and social images with AI, without a studio.',
    published: '2026-12-25',
    workshop: 'product-photos-from-your-phone',
    answer:
      'Take one clear, well-lit photo of your product on a plain background. Upload it to an AI image tool that accepts a reference image, describe the scene you want around the product, and generate several versions. Keep the ones where the product looks exactly like the real thing, then fix small details with an image editor that works from text instructions.',
    sections: [
      {
        h: 'What you need',
        p: [
          'A phone, daylight from a window, and a plain background such as a white wall or a sheet of paper. The cleaner the starting photo, the more accurate the AI result. You do not need a studio, a camera or editing skills.',
        ],
      },
      {
        h: 'Step by step',
        steps: [
          'Photograph the product straight on, in soft daylight, with nothing else in the frame.',
          'Open an image tool that lets you upload a reference image (for example Nano Banana, Midjourney, Krea or Freepik).',
          'Describe the scene, not the product: where it stands, the light, the mood, the camera angle. For example: "on a marble bathroom shelf, soft morning light, shallow depth of field".',
          'Generate four to eight versions and compare them with the real product: shape, label, colour and size.',
          'Keep only the accurate ones. Fix small errors by asking the editor in plain words, such as "make the label text sharper".',
          'Export in the sizes you need: square for social, wide for banners, white background for marketplaces.',
        ],
      },
      {
        h: 'Common mistakes',
        p: [
          'The most common problem is a product that changes: a different logo, extra details or the wrong colour. Always compare with the original before you publish, because showing a product that looks different from what people receive leads to returns and complaints.',
          'The second is a scene that is too busy. One clear setting sells better than a crowded one.',
        ],
      },
    ],
    faq: [
      ['Can AI product photos replace a photoshoot?', 'For many shop, marketplace and social images, yes. For hero campaigns or products with fine detail, many brands still combine a real shoot with AI variations.'],
      ['Do I need a paid AI tool?', 'Most image tools have a free plan or trial. Paid plans usually give higher resolution and more images per month.'],
      ['Is it OK to sell with AI product photos?', 'Yes, as long as the image shows the real product accurately. Avoid changing the product itself, and check each tool\'s terms for commercial use.'],
    ],
  },
  {
    slug: 'get-chatgpt-and-claude-to-finish-tasks',
    title: 'How to get ChatGPT and Claude to finish whole tasks',
    description: 'Why one-line questions give average results, and a simple way to brief an AI assistant so it delivers finished work.',
    published: '2026-12-25',
    workshop: 'delegate-to-ai-assistants',
    answer:
      'Brief the assistant like a new colleague: say what the finished result is, who it is for, what to use as source material and what "good" looks like. Ask it to plan first, then do the work in steps, and review each step before it continues. Give it your own files instead of asking it to guess.',
    sections: [
      {
        h: 'Why one question gives average results',
        p: [
          'A short question leaves the assistant guessing your audience, your goal and your standards, so it gives the safest, most average answer. The quality of the result follows the quality of the brief.',
        ],
      },
      {
        h: 'A brief that works',
        steps: [
          'The result: "A 10-slide deck for our investors" rather than "help with a presentation".',
          'The reader: who will use it and what they already know.',
          'The material: attach your notes, data, examples or previous work.',
          'The standard: tone, length, format and one example you like.',
          'The process: "First show me an outline. Wait for my OK. Then write it section by section."',
        ],
      },
      {
        h: 'Review like an editor',
        p: [
          'Give specific feedback: "slide 3 is too long, cut it to three points" works better than "make it better". Check facts, numbers and names yourself before anything is shared, because assistants can state wrong details with confidence.',
        ],
      },
    ],
    faq: [
      ['Should I use ChatGPT or Claude?', 'Both can handle most everyday work. Many people keep both and pick per task; the briefing method above works the same in either.'],
      ['Can I give an AI assistant my company files?', 'Only if your company rules allow it and the plan you use protects your data. When in doubt, remove names and sensitive numbers first.'],
      ['How long should a prompt be?', 'As long as it needs to be to remove guesswork. A good brief is often a short paragraph plus your attached material.'],
    ],
  },
  {
    slug: 'keep-the-same-character-in-ai-images',
    title: 'How to keep the same person or product across AI images',
    description: 'A practical method to keep a character or product looking identical from one AI image to the next.',
    published: '2026-12-25',
    workshop: 'consistent-characters-and-products',
    answer:
      'Start from one strong reference image of the person or product, reuse that same reference every time, and describe the subject with the same fixed words in every prompt. Change only one thing per image, such as the pose or the location, and reject any result where the face, shape or colours drift.',
    sections: [
      {
        h: 'Why AI images drift',
        p: [
          'Each new image is generated fresh, so unless you anchor it, the model invents small differences: a new nose, a different logo, another shade of blue. Consistency comes from giving the model the same anchors every time.',
        ],
      },
      {
        h: 'The method',
        steps: [
          'Create or choose one clear reference image: front-facing, even light, plain background.',
          'Write a fixed description of the subject and copy it unchanged into every prompt.',
          'Upload the same reference image with every new request.',
          'Change one thing per image: pose, outfit, place or camera angle, never all at once.',
          'Compare each result with the reference and keep only the matching ones.',
          'Save your best results as extra references for the next round.',
        ],
      },
      {
        h: 'Using real people',
        p: [
          'If the character is based on a real person, get their clear permission first, and say when images are AI-made where that matters to your audience.',
        ],
      },
    ],
    faq: [
      ['Which tools can keep a character consistent?', 'Most current image tools that accept reference images can do it. The method matters more than the tool.'],
      ['Can I make a brand mascot with AI?', 'Yes. Design it once, save a clear reference sheet, and reuse it with the method above for every new image.'],
      ['Why does the face still change slightly?', 'Small drift is normal. Generate a few versions per scene and keep the closest match.'],
    ],
  },
];

export const GUIDES: Guide[] = [...BASE_GUIDES, ...MORE_GUIDES];
export const GUIDE_BY_SLUG = Object.fromEntries(GUIDES.map((g) => [g.slug, g]));
