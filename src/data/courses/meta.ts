// Public information about the interactive courses (used on sales pages and in the account).
// Lesson content lives in the other files of this folder and is only rendered for buyers.
export type CourseMeta = {
  updated: string; // YYYY-MM-DD, when the lessons were last checked against the tools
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
    slug: 'claude-for-beginners', updated: '2026-12-26', title: 'Claude from zero: use AI to save hours in your business', short: 'Claude for beginners',
    promise: 'For complete beginners. Start from signing up and end with Claude writing your emails, reading your documents, making your quotes and doing a weekly task on its own. Every word explained, one small step at a time.',
    who: 'Business owners, freelancers and employees who have never used Claude or any AI, or tried once and gave up.',
    outcome: 'Claude set up for your business, with your first automation running', price: 19, minutes: 152,
    tools: ['Claude', 'Gmail', 'Google Calendar'], image: '/img/c/claude-for-beginners.webp', goal: 'business',
  },
  {
    slug: 'chatgpt-for-beginners', updated: '2026-12-26', title: 'ChatGPT from zero: write, research and automate for your business', short: 'ChatGPT for beginners',
    promise: 'For complete beginners. From signing up to ChatGPT writing your emails and quotes, reading your documents, checking facts and doing a weekly job on its own.',
    who: 'Business owners, freelancers and employees who have never used ChatGPT, or tried once and got a boring answer.',
    outcome: 'Your business set up in ChatGPT, with a weekly automation', price: 19, minutes: 152,
    tools: ['ChatGPT'], image: '/img/c/chatgpt-for-beginners.webp', goal: 'business',
  },
  {
    slug: 'first-app-without-code', updated: '2026-12-26', title: 'Build your first app without code: from idea to live app with Lovable', short: 'First app without code',
    promise: 'Plan a small app on one page, build it by describing it to Lovable, add a database and a login, test who can see what, and publish it online.',
    who: 'Business owners, freelancers and team members with an idea for a simple app and no coding experience.',
    outcome: 'A small web app live online, with a login and tested access rules', price: 49, minutes: 148,
    tools: ['Lovable', 'Lovable Cloud'], image: '/img/c/first-app-without-code.webp', goal: 'build',
  },
  {
    slug: 'use-ai-safely', updated: '2026-12-26', title: 'Use AI safely: privacy, GDPR and the EU AI Act for small businesses', short: 'Use AI safely',
    promise: 'What never to paste, how to switch off training, what the GDPR and EU AI Act ask of you in 2026, and a one-page AI policy for your team.',
    who: 'Business owners, managers and teams who use AI tools at work and want to do it without risking client data or breaking rules.',
    outcome: 'A one-page AI policy and a training record for your team', price: 29, minutes: 128,
    tools: ['ChatGPT', 'Claude', 'Gemini', 'Copilot'], image: '/img/c/use-ai-safely.webp', goal: 'business',
  },
  {
    slug: 'ai-for-spreadsheets', updated: '2026-12-26', title: 'Excel and Google Sheets with AI: formulas, clean data and reports', short: 'Spreadsheets with AI',
    promise: 'Describe what you want in plain words and get formulas, clean data, summary tables, charts and a monthly report that updates in minutes.',
    who: 'Anyone who works in spreadsheets and knows little more than SUM: owners, office staff, freelancers and managers.',
    outcome: 'A monthly report that updates in minutes', price: 29, minutes: 129,
    tools: ['Excel', 'Google Sheets', 'ChatGPT', 'Claude'], image: '/img/c/ai-for-spreadsheets.webp', goal: 'business',
  },
  {
    slug: 'connect-ai-to-your-tools', updated: '2026-12-26', title: 'Connect AI to your business tools: Gmail, Calendar, Drive and more', short: 'Connect AI to your tools',
    promise: 'Connect Claude or ChatGPT to Gmail, Calendar, Drive, your other apps and Zapier, keep it safe, and get a daily briefing that runs by itself.',
    who: 'Business owners and teams who copy and paste between their apps and an AI assistant all day.',
    outcome: 'Your AI assistant connected to your tools, with a daily briefing', price: 39, minutes: 124,
    tools: ['Claude', 'ChatGPT', 'Gmail', 'Google Calendar', 'Google Drive', 'Zapier'], image: '/img/c/connect-ai-to-your-tools.webp', goal: 'business',
  },
  {
    slug: 'ai-video-ads', updated: '2026-12-26', title: 'Higgsfield: make 3 video ads for your product from one photo', short: 'AI video ads',
    promise: 'Turn one product photo into three short video ads: a product reveal, a presenter ad and a problem–solution ad, ready for Instagram, TikTok and Meta ads.',
    who: 'Shop owners, freelancers and marketers with a product or service and no video experience.',
    outcome: '3 finished video ads for your own product', price: 39, minutes: 130,
    tools: ['Higgsfield', 'Nano Banana', 'CapCut'], image: '/img/c/ai-video-ads.webp', goal: 'video',
  },
  {
    slug: 'claude-code-for-non-coders', updated: '2026-12-26', title: 'Claude Code for non-coders: build and publish your own website', short: 'Claude Code for non-coders',
    promise: 'Go from an empty folder to a live website on your own domain by describing what you want, without writing code yourself.',
    who: 'Freelancers, small business owners and creators who pay others for websites or feel stuck in site builders.',
    outcome: 'Your own website, live on a real domain', price: 49, minutes: 155,
    tools: ['Claude Code', 'GitHub', 'Cloudflare'], image: '/img/c/claude-code-for-non-coders.webp', goal: 'build',
  },
  {
    slug: 'first-ai-agent', updated: '2026-12-26', title: 'Zapier AI: build your first AI assistant that sorts your inbox and drafts replies', short: 'Your first AI agent',
    promise: 'Build one AI assistant, start to finish: it labels every new email and drafts replies to simple questions from your own FAQ, and you approve before anything is sent.',
    who: 'Business owners, freelancers and office workers who repeat the same task every week. No coding.',
    outcome: 'An AI inbox assistant running on your own Gmail', price: 49, minutes: 138,
    tools: ['Zapier', 'Gmail', 'Google Docs'], image: '/img/c/first-ai-agent.webp', goal: 'business',
  },
  {
    slug: 'grow-on-social-media', updated: '2026-12-26', title: 'Instagram, TikTok & LinkedIn: grow your business on social media with AI', short: 'Grow on social media',
    promise: 'Set up a social media routine you can keep in two hours a week: the right platform, a profile that converts, a 30-day plan, short videos people watch and share, search keywords, and the few numbers that show what to change.',
    who: 'Small business owners, freelancers and personal brands who post without results, or don\'t know where to start.',
    outcome: 'A converting profile, a 30-day plan and your first posts', price: 29, minutes: 158,
    tools: ['Instagram', 'TikTok', 'LinkedIn', 'ChatGPT', 'CapCut'], image: '/img/c/grow-on-social-media.webp', goal: 'business',
  },
  {
    slug: 'website-ai-chatbot', updated: '2026-12-26', title: 'Tidio: put an AI chat assistant on your website that answers customer questions', short: 'AI chatbot for your website',
    promise: 'Give a chat assistant your own information, test it against the mistakes that matter, cover GDPR, and let it answer questions, collect leads and pass tricky chats to you.',
    who: 'Shop, café, clinic, salon and service business owners, and freelancers who want to sell chatbot setups.',
    outcome: 'A tested chat assistant live on your website', price: 49, minutes: 113,
    tools: ['Tidio', 'Chatbase'], image: '/img/c/website-ai-chatbot.webp', goal: 'business',
  },
  {
    slug: 'local-seo-with-ai', updated: '2026-12-30', title: 'Local SEO with AI: get found on Google by customers nearby', short: 'Local SEO with AI',
    promise: 'Fix your Google Business Profile, choose the right categories, write your description and services with AI, improve one page of your website, ask for reviews the right way, and track the calls and clicks your profile brings.',
    who: 'Shops, trades, salons, cafés, clinics and other local businesses that want more customers from Google Search and Maps.',
    outcome: 'A complete Google Business Profile and a monthly routine', price: 29, minutes: 142,
    tools: ['Google Business Profile', 'ChatGPT', 'Claude'], image: '/img/c/local-seo-with-ai.webp', goal: 'business',
  },
  {
    slug: 'ai-email-marketing', updated: '2026-12-30', title: 'Email marketing with AI: a welcome sequence and monthly newsletter that sell', short: 'Email marketing with AI',
    promise: 'Build a small email system that runs on its own: three welcome emails for every new subscriber and a newsletter template you fill in 20 minutes, written with AI and set up within the consent and spam rules.',
    who: 'Shop owners, service businesses and creators with customers or followers but no regular emails.',
    outcome: 'A tested welcome sequence and a newsletter template', price: 29, minutes: 136,
    tools: ['MailerLite', 'ChatGPT', 'Claude'], image: '/img/c/ai-email-marketing.webp', goal: 'business',
  },
  {
    slug: 'customer-research-and-offers', updated: '2026-12-30', title: 'Customer research with AI: turn reviews and feedback into an offer people want', short: 'Customer research and offers',
    promise: 'Collect what customers really say, let AI find the patterns, check competitors fairly, and turn it into one clear offer and landing page message, tested with five real people.',
    who: 'Business owners and freelancers whose offer feels vague, or whose marketing gets little response.',
    outcome: 'One clear offer, tested with five real people', price: 29, minutes: 136,
    tools: ['ChatGPT', 'Claude', 'Google Forms'], image: '/img/c/customer-research-and-offers.webp', goal: 'business',
  },
  {
    slug: 'ai-lead-generation-crm', updated: '2026-12-30', title: 'Find clients with AI: a simple lead pipeline and CRM that follows up', short: 'Lead generation and CRM',
    promise: 'Describe your ideal customer from real ones, choose one lead source, set up a free CRM pipeline, write personal first messages and follow-ups with AI, and keep every lead moving with a 20-minute weekly review.',
    who: 'Freelancers, consultants and small service businesses that get work in waves and forget to follow up.',
    outcome: 'A working lead pipeline and a weekly review routine', price: 39, minutes: 130,
    tools: ['HubSpot', 'ChatGPT', 'Claude'], image: '/img/c/ai-lead-generation-crm.webp', goal: 'business',
  },
  {
    slug: 'ai-cash-flow-invoices', updated: '2026-12-30', title: 'Cash flow with AI: see your money clearly and get unpaid invoices paid', short: 'Cash flow and invoices',
    promise: 'Clean a month of bank data, sort it into simple categories, see the difference between profit and cash, build a three-month cash view, list overdue invoices by age and prepare polite reminders, with a monthly checklist for your accountant.',
    who: 'Small business owners and freelancers who are busy and profitable on paper but often short of cash.',
    outcome: 'A three-month cash view and an overdue-invoice list', price: 29, minutes: 138,
    tools: ['Excel', 'Google Sheets', 'ChatGPT', 'Claude'], image: '/img/c/ai-cash-flow-invoices.webp', goal: 'business',
  },
];

export const PACK = {
  slug: 'ai-builder-pack', title: 'AI Builder Pack: all 4 hands-on courses', price: 139,
  courses: ['ai-video-ads', 'claude-code-for-non-coders', 'first-ai-agent', 'website-ai-chatbot'],
  promise: 'Video ads, your own website, your first AI agent and a website chatbot. Four finished results, with every template and checklist.',
};

// Entry courses: the €1 starter and the free mini course. They have their own pages and
// players but stay out of the catalog, bundles and price ranges.
export const EXTRAS: CourseMeta[] = [
  {
    slug: 'first-hour-with-ai', updated: '2026-12-30', title: 'Your first hour with AI: ten real jobs done with ChatGPT or Claude', short: 'Your first hour with AI',
    promise: 'Set up ChatGPT or Claude safely, learn one prompt pattern that works for almost everything, and use it on ten real tasks from your week. Includes 20 ready prompts.',
    who: 'Anyone who has never used AI for work, or tried once and did not know what to ask.',
    outcome: 'Ten real tasks done and 20 prompts saved', price: 1, minutes: 56,
    tools: ['ChatGPT', 'Claude'], image: '/img/c/first-hour-with-ai.webp', goal: 'business',
  },
  {
    slug: 'google-profile-free-check', updated: '2026-12-30', title: 'Free: get more calls from Google in 30 minutes', short: 'Free Google profile check',
    promise: 'Check your Google Business Profile the way customers see it, fix the five details that most often cost local businesses calls, and start asking for reviews the right way.',
    who: 'Local businesses: shops, trades, salons, cafés and clinics.',
    outcome: 'A corrected Google profile and your first review requests sent', price: 0, minutes: 30,
    tools: ['Google Business Profile', 'ChatGPT', 'Claude'], image: '/img/c/google-profile-free-check.webp', goal: 'business',
  },
];
export const ALL_COURSES = [...COURSES, ...EXTRAS];
export const COURSE_BY_SLUG = Object.fromEntries(ALL_COURSES.map((c) => [c.slug, c]));
export const packWorth = () => PACK.courses.reduce((s, slug) => s + (COURSE_BY_SLUG[slug]?.price ?? 0), 0);
