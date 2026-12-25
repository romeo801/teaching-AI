// Public information about the interactive courses (used on sales pages and in the account).
// Lesson content lives in the other files of this folder and is only rendered for buyers.
export type CourseMeta = {
  slug: string;
  title: string; // shown on cards and the sales page
  short: string; // short name for the account and player
  promise: string;
  who: string;
  outcome: string; // the one thing they finish with
  price: number;
  minutes: number; // estimated total time
  tools: string[];
  image: string;
  goal: string; // matches catalog goals, for related links
};

export const COURSES: CourseMeta[] = [
  {
    slug: 'ai-video-ads', title: 'Higgsfield & Veo: make 3 video ads for your product this afternoon', short: 'AI video ads',
    promise: 'Turn one product photo into three short video ads: a product reveal, a review-style ad and a problem–solution ad, ready for Instagram, TikTok and Meta ads.',
    who: 'Shop owners, freelancers and marketers with a product or service and no video experience.',
    outcome: '3 finished video ads for your own product', price: 39, minutes: 120,
    tools: ['Higgsfield', 'Veo (Gemini)', 'Nano Banana', 'CapCut'], image: '/img/w/still-images-to-video-ads.webp', goal: 'video',
  },
  {
    slug: 'claude-code-for-non-coders', title: 'Claude Code for non-coders: build and publish your own website today', short: 'Claude Code for non-coders',
    promise: 'Go from an empty folder to a live website on your own domain by describing what you want, without writing code yourself.',
    who: 'Freelancers, small business owners and creators who pay others for websites or feel stuck in site builders.',
    outcome: 'Your own website, live on a real domain', price: 49, minutes: 135,
    tools: ['Claude (Code tab)', 'GitHub', 'Cloudflare'], image: '/img/w/brief-to-deck-or-prototype.webp', goal: 'build',
  },
  {
    slug: 'first-ai-agent', title: 'Zapier, n8n & Claude: build your first AI agent that works while you sleep', short: 'Your first AI agent',
    promise: 'Build one AI agent that takes a real weekly task off your plate, such as sorting your inbox or writing your Monday report, and runs safely on its own.',
    who: 'Business owners, freelancers and office workers who repeat the same task every week. No coding.',
    outcome: 'One AI agent running a weekly task for you', price: 49, minutes: 120,
    tools: ['Zapier', 'n8n', 'ChatGPT or Claude', 'Gmail & Google Sheets'], image: '/img/w/delegate-to-ai-assistants.webp', goal: 'business',
  },
  {
    slug: 'website-ai-chatbot', title: 'Tidio & Chatbase: put an AI chatbot on your website that answers customers 24/7', short: 'AI chatbot for your website',
    promise: 'Train a chatbot on your own website and documents, put it live, and let it answer questions, collect leads and pass tricky chats to you.',
    who: 'Shop, café, clinic, salon and service business owners, and freelancers who want to sell chatbot setups.',
    outcome: 'A trained chatbot live on your website', price: 49, minutes: 105,
    tools: ['Tidio', 'Chatbase', 'Your website'], image: '/img/w/selling-when-ai-shops.webp', goal: 'business',
  },
];

export const PACK = {
  slug: 'ai-builder-pack', title: 'AI Builder Pack: all 4 hands-on courses', price: 139,
  courses: COURSES.map((c) => c.slug),
  promise: 'Video ads, your own website, your first AI agent and a website chatbot. Four finished results, with every workbook and template.',
};

export const COURSE_BY_SLUG = Object.fromEntries(COURSES.map((c) => [c.slug, c]));
export const packWorth = () => COURSES.reduce((s, c) => s + c.price, 0);
