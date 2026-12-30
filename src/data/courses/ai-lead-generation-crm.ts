import type { Course } from './types';

// AI lead generation and a simple CRM. Checked 30 December 2026: HubSpot free CRM (up to two users and
// 1,000 contacts, per hubspot.com/products/crm); EU rules on unsolicited B2B email differ by country under
// the ePrivacy Directive (e.g. Germany UWG §7 requires prior consent; France allows professional outreach to
// work addresses with an opt-out). Plain-words explanation, not legal advice.
export const course: Course = {
  slug: 'ai-lead-generation-crm',
  checked: 'December 2026',
  example: 'Alex, a freelance web designer in Thessaloniki who builds websites for local shops and wants a steady flow of new clients',
  welcome: "Most small businesses lose customers not because nobody is interested, but because nobody follows up. In this course you build a simple, privacy-aware system for finding and keeping track of potential customers: who your ideal customer is, where to find them, which questions tell you if they\u2019re a good fit, a CRM pipeline with clear stages, personal first messages written with AI and checked by you, follow-ups that don\u2019t annoy, and a 20-minute weekly review. You use a free CRM (or a spreadsheet), and AI does the drafting, never the sending on its own.",
  before: [
    "A service or product you sell to other businesses or to individuals",
    "A list of your current or past customers (to learn from, not to upload)",
    "A free HubSpot account (the free CRM allows up to two users and 1,000 contacts at the time of writing), or a Google Sheet if you prefer",
    "ChatGPT or Claude, free plan is enough",
    "About 2.5 hours, plus 20 minutes a week afterwards",
  ],
  lessons: [
    // ---------------------------------------------------------------- 1
    {
      slug: 'ideal-customer', title: 'Describe your ideal customer from real ones', minutes: 14, free: true,
      goal: "write a one-paragraph ideal customer description based on your best real customers",
      blocks: [
        { t: 'story', who: 'Alex', text: "Alex builds websites. Some months he has four projects, some months none. He gets work from friends of friends, says yes to everyone, and spends weeks on small jobs for clients who argue about every invoice. He wants fewer, better clients and a steady pipeline." },
        { t: 'p', text: "Don\u2019t imagine your ideal customer. Look at the best ones you already had: those who paid well, on time, were easy to work with, and sent others to you." },
        { t: 'steps', id: 'best', title: 'Study your best customers', items: [
          { id: 'list', text: "List your 5 best customers and your 3 most difficult ones (just for you, not for AI)." },
          { id: 'traits', text: "For each, write their type of business, size, location, what they bought, and why they came to you." },
          { id: 'anon', text: "Remove names. Describe them as “a bakery with 2 shops” or “a solo physiotherapist”." },
        ] },
        { t: 'prompt', title: 'Find what your best customers share', text: "Here are anonymous descriptions of my 5 best customers and 3 most difficult ones: [paste]. What do the best ones have in common that the difficult ones don\u2019t? Write a one-paragraph description of my ideal customer and a short list of warning signs. Use only what I gave you; mark anything you are guessing." },
        { t: 'tip', kind: 'tip', text: "Alex finds his best clients are shops with 2\u20135 staff that already sell well offline and know what they want. The difficult ones wanted “something like Amazon” for €300. That\u2019s two useful lines for his qualifying questions in lesson 4." },
        { t: 'check', q: "Which description helps Alex most?", options: ['Any business that needs a website', 'Local shops with 2\u20135 staff, selling well offline, ready to spend €1,500\u2013€3,000', 'Big companies, because they pay more'], answer: 1, why: "Based on his real best customers, specific enough to search for and qualify." },
        { t: 'task', title: 'Write your ideal customer', text: "Describe your best and most difficult customers anonymously, run the prompt, and save the ideal customer paragraph and warning signs.", done: "you have a one-paragraph ideal customer and a list of warning signs." },
      ],
    },
    // ---------------------------------------------------------------- 2
    {
      slug: 'one-source-one-offer', title: 'Choose one lead source and one offer', minutes: 12,
      goal: "pick the single place you will find leads and the single offer you will lead with",
      blocks: [
        { t: 'p', text: "Trying five channels at once means doing none well. Choose **one source** where your ideal customers already are, and **one offer** that\u2019s easy to say yes to." },
        { t: 'table', head: ['Source', 'Good for', 'Effort'], rows: [
          ['Referrals from happy customers', 'Almost every service business', 'Low: just ask'],
          ['Local business groups and events', 'Local B2B services', 'Medium'],
          ['LinkedIn', 'Services for companies and professionals', 'Medium'],
          ['Your website and Google profile', 'People already searching for you', 'Medium, slow to build'],
          ['Partners who serve the same customers', 'E.g. an accountant recommending a web designer', 'Low once set up'],
        ] },
        { t: 'p', text: "Your first offer should be small and clear: a free 20-minute website check, a fixed-price starter package, a short audit. Not “contact me for a quote”." },
        { t: 'prompt', title: 'Pick your source and offer', text: "My ideal customer: [paste from lesson 1]. My services and prices: [list]. Suggest which one lead source I should start with and why, and three simple first offers that are easy for this customer to say yes to. Be realistic for a one-person business with about 2 hours a week for this." },
        { t: 'check', q: "Alex has 2 hours a week. Which plan is realistic?", options: ['Cold calling, LinkedIn, Facebook ads, events and a newsletter', 'Ask past clients and one partner accountant for referrals, offering a free 20-minute website check', 'Wait for word of mouth'], answer: 1, why: "One source and one clear offer fit the time he really has." },
        { t: 'task', title: 'Choose', text: "Write down your one lead source and your one first offer.", done: "you have one source and one offer written down." },
      ],
    },
    // ---------------------------------------------------------------- 3
    {
      slug: 'lawful-research', title: 'Rules for respectful and lawful prospecting', minutes: 14,
      goal: "know when you may contact someone, how, and what you may store",
      blocks: [
        { t: 'p', text: "Contacting people you don\u2019t know is regulated in the EU, and the rules for email differ by country. This lesson gives you safe habits. It isn\u2019t legal advice; check your own country\u2019s rules." },
        { t: 'table', head: ['Situation', 'Safe approach'], rows: [
          ['Marketing emails to individuals (consumers)', 'Only with their consent, or the existing-customer rule'],
          ['Emails to a business\u2019s work address', 'Rules differ: some countries allow relevant professional messages with a clear opt-out (e.g. France); others, like Germany, require consent first'],
          ['Messages on LinkedIn or at events', 'Personal, relevant, and you stop if they say no'],
          ['Referrals and introductions', 'The best route: the person expects to hear from you'],
          ['Bought or scraped email lists', 'Don\u2019t use them'],
        ] },
        { t: 'h', text: 'What to store about a lead' },
        { t: 'list', items: [
          "Only what you need: name, business, work email or phone, where you found them, and notes about their business.",
          "**Where the contact came from** (referral, event, their website form). You may need to tell them.",
          "Nothing sensitive: no health, family or personal opinions.",
          "Delete leads who say no, or who don\u2019t reply after your follow-ups, unless you have a reason to keep them.",
        ] },
        { t: 'tip', kind: 'warn', text: "Every first message should say who you are, why you\u2019re contacting them, and how to say “no thanks”. Respect a no immediately and mark it in your CRM so nobody contacts them again." },
        { t: 'check', q: "Alex finds a shop owner\u2019s private Gmail in an old forum post. Should he add it to his CRM and email her an offer?", options: ['Yes, it\u2019s public', 'No: use her business contact details or a referral, and follow your country\u2019s rules', 'Yes, if he adds an unsubscribe link'], answer: 1, why: "Being findable online isn\u2019t permission. Use business channels and lawful routes." },
        { t: 'task', title: 'Write your contact rules', text: "Write three lines for yourself: which channels you will use, what you will store about a lead, and when you delete a lead. Check your country\u2019s rule on business emails.", done: "your three rules are written down." },
      ],
    },
    // ---------------------------------------------------------------- 4
    {
      slug: 'qualifying-questions', title: 'Create questions that show if a lead is a good fit', minutes: 12,
      goal: "write five questions that separate good-fit leads from poor ones",
      blocks: [
        { t: 'p', text: "Qualifying saves you from weeks of proposals to people who will never buy. Ask early, kindly and directly." },
        { t: 'table', head: ['Area', 'Alex\u2019s question'], rows: [
          ['Need', 'What should the website do for your business in the next year?'],
          ['Timing', 'When would you like it live?'],
          ['Budget', 'Do you have a budget range in mind? My sites usually cost €1,500\u2013€3,000.'],
          ['Decision', 'Who else needs to agree before you go ahead?'],
          ['Fit', 'What do you have ready: logo, photos, texts?'],
        ] },
        { t: 'prompt', title: 'Write your questions', text: "My ideal customer: [paste]. Warning signs: [paste]. My offer and price range: [paste]. Write 5 friendly qualifying questions I can ask in a first call or message, covering need, timing, budget, decision and fit. Then, for each, say what answer suggests a good fit and what answer is a warning sign." },
        { t: 'tip', kind: 'tip', text: "Say your price range early. People with a much smaller budget leave politely, and the right people relax because they know what to expect." },
        { t: 'check', q: "A lead says “I don\u2019t know, I\u2019ll need to ask my partner, and maybe next year”. What does Alex learn?", options: ['A hot lead, send a proposal now', 'Timing and decision are unclear; keep in touch, don\u2019t spend hours on a proposal yet', 'A bad person to work with'], answer: 1, why: "Qualifying tells you where to put your time, without judging anyone." },
        { t: 'task', title: 'Write your five questions', text: "Run the prompt, adjust the wording to sound like you, and save the questions with their good-fit and warning answers.", done: "you have five qualifying questions with what each answer means." },
      ],
    },
    // ---------------------------------------------------------------- 5
    {
      slug: 'crm-pipeline', title: 'Set up a simple CRM pipeline', minutes: 16,
      goal: "have a pipeline with five clear stages and the fields you need",
      blocks: [
        { t: 'p', text: "A CRM is a list of people and deals with a stage for each one. HubSpot\u2019s free CRM is enough; a Google Sheet with the same columns works too." },
        { t: 'table', head: ['Stage', 'Means', 'Moves on when'], rows: [
          ['New lead', 'You have their details and know where they came from', 'You send a first message'],
          ['Contacted', 'First message sent', 'They reply'],
          ['Qualified', 'Good fit after your questions', 'You send a proposal'],
          ['Proposal sent', 'Price and scope in their hands', 'They say yes or no'],
          ['Won / Lost', 'Decision made', 'Note why'],
        ] },
        { t: 'steps', id: 'setup', title: 'Set it up in HubSpot (free)', items: [
          { id: 'account', text: "Create a free HubSpot account." },
          { id: 'pipeline', text: "Open the deal pipeline settings (Settings › Objects › Deals › Pipelines) and rename the stages to the five above.", detail: "Menu names can change. If you can\u2019t find it, search HubSpot\u2019s help for “edit deal stages”." },
          { id: 'fields', text: "Make sure each contact has: source (where the lead came from), next step, next step date." },
          { id: 'view', text: "Open the deals board view, where each stage is a column." },
        ] },
        { t: 'prompt', title: 'Prefer a spreadsheet? Get the columns', text: "Give me the columns for a simple lead tracker in Google Sheets for a one-person service business: name, business, contact, source, stage (dropdown: New lead, Contacted, Qualified, Proposal sent, Won, Lost), next step, next step date, notes, date added. Explain how to add the dropdown and how to highlight overdue next-step dates." },
        { t: 'check', q: "What is the most important field to fill for every lead?", options: ['Their birthday', 'The next step and its date', 'Their social media follower count'], answer: 1, why: "A lead with no next step is a lead that\u2019s quietly lost." },
        { t: 'task', title: 'Build your pipeline', text: "Set up the five stages and the source, next step and date fields in HubSpot or a Google Sheet.", done: "your pipeline shows five stages and every contact has room for a next step and date." },
      ],
    },
    // ---------------------------------------------------------------- 6
    {
      slug: 'small-test-list', title: 'Add a small, clean test list', minutes: 12,
      goal: "add 10 real leads to your CRM with their source and next step",
      blocks: [
        { t: 'p', text: "Start with 10 leads you can actually work with, not a big import you\u2019ll never touch." },
        { t: 'steps', id: 'ten', title: 'Find your first 10', items: [
          { id: 'warm', text: "Past customers who could buy again, and people who enquired but didn\u2019t buy." },
          { id: 'ref', text: "People introduced to you by customers or partners." },
          { id: 'fit', text: "Businesses that match your ideal customer, found through your one source." },
          { id: 'add', text: "Add each to the CRM: name, business, work contact, source, stage “New lead”, next step and date." },
        ] },
        { t: 'prompt', title: 'Research a business before contacting it', text: "I\u2019m preparing to contact this business: [name, website, what they sell, town]. From their public website only, which I will paste below, summarise in 3 bullet points what they do and one thing my service [service] could genuinely help with. Don\u2019t guess anything not on the page.\n\n[paste the text of their website]" },
        { t: 'tip', kind: 'warn', text: "Paste their public website text, not personal data. And check the AI\u2019s summary against the site yourself: it can misread." },
        { t: 'check', q: "Alex can import 3,000 shop emails from a directory, or add 10 well-researched leads. Which is better to start?", options: ['3,000: more chances', '10: he can personalise, follow up and learn what works, without breaking contact rules', 'Both at once'], answer: 1, why: "A small list you work properly beats a big list you can\u2019t follow up and may not be allowed to contact." },
        { t: 'task', title: 'Add your 10', text: "Add 10 real leads with source, stage, next step and date.", done: "10 leads are in your pipeline, each with a next step and date." },
      ],
    },
    // ---------------------------------------------------------------- 7
    {
      slug: 'first-messages', title: 'Write three personal first messages', minutes: 14,
      goal: "send three first messages that are personal, short and easy to say no to",
      blocks: [
        { t: 'p', text: "A good first message is about them, not you. It shows you looked, offers one useful thing, and makes it easy to say no." },
        { t: 'compare', bad: "Dear Sir/Madam, We are a leading web design agency with 10+ years of experience offering responsive, SEO-optimised websites. Contact us for a quote!", good: "Hi Maria, I saw Kalamata Deli\u2019s shop on Tsimiski Street; your Instagram photos are great but the website doesn\u2019t show opening hours on phones. I\u2019m a local web designer. Would a free 20-minute check of your site be useful? If not, no problem at all. Alex", badLabel: 'About the sender', goodLabel: 'About them' },
        { t: 'prompt', title: 'Draft a first message', text: "Write a first message from me to [name] at [business]. What I noticed about their business: [specific true observation from their public website or a referral]. My offer: [offer]. How we\u2019re connected, if at all: [referral or none]. Under 80 words, friendly, no hype, no claims I didn\u2019t give you. Include who I am, why I\u2019m writing, one question, and an easy way to say no." },
        { t: 'tip', kind: 'tip', text: "Read every draft out loud. If you wouldn\u2019t say it to the person\u2019s face in their shop, rewrite it. And send it yourself: never let a tool send first messages automatically." },
        { t: 'check', q: "The AI writes “I\u2019ve been following your business for years”. Alex found it yesterday. What does he do?", options: ['Keep it, it\u2019s friendly', 'Remove it: it\u2019s untrue, and people notice', 'Change it to “for months”'], answer: 1, why: "One false line ruins the trust the rest of the message builds." },
        { t: 'task', title: 'Send three messages', text: "Write and send three personal first messages to leads in your pipeline, and move them to “Contacted” with a follow-up date.", done: "three messages are sent and each lead has a follow-up date." },
      ],
    },
    // ---------------------------------------------------------------- 8
    {
      slug: 'follow-ups', title: 'Follow up without being annoying', minutes: 12,
      goal: "plan a short follow-up sequence that you review before sending",
      blocks: [
        { t: 'p', text: "Most replies come after a follow-up, not the first message. But more than two or three follow-ups starts to feel like pressure." },
        { t: 'table', head: ['When', 'Follow-up'], rows: [
          ['After 4\u20135 working days', 'A short, kind reminder with one useful thing (a tip, an example)'],
          ['After 10 more days', 'A last, polite note: “I won\u2019t write again unless you\u2019d like me to.”'],
          ['If they say no', 'Thank them, mark Lost with the reason, don\u2019t contact again'],
        ] },
        { t: 'prompt', title: 'Draft follow-ups', text: "My first message to [name] was: [paste]. Write two follow-ups. Follow-up 1 (in 5 working days): under 50 words, adds one useful idea for their business, no guilt. Follow-up 2 (10 days later): under 40 words, polite close, says I won\u2019t write again unless they want me to. No fake urgency." },
        { t: 'tip', kind: 'warn', text: "Tools can send follow-ups automatically. For now, keep a human check: review each one before it goes, because a reply may have arrived another way (a call, a visit)." },
        { t: 'check', q: "A lead hasn\u2019t replied to three follow-ups. What should Alex do?", options: ['Send a fourth with a discount', 'Mark the lead as Lost (no reply), stop, and delete their details later if there\u2019s no reason to keep them', 'Call them every week'], answer: 1, why: "Respecting silence protects your reputation and the contact rules." },
        { t: 'task', title: 'Plan your follow-ups', text: "Draft two follow-ups for each of your three contacted leads and set their dates in the CRM.", done: "every contacted lead has follow-ups drafted and dated." },
      ],
    },
    // ---------------------------------------------------------------- 9
    {
      slug: 'track-the-pipeline', title: 'Track replies, qualified leads and booked calls', minutes: 12,
      goal: "know your pipeline numbers and what they tell you",
      blocks: [
        { t: 'table', head: ['Number', 'What it tells you'], rows: [
          ['Messages sent', 'How much you\u2019re doing'],
          ['Reply rate', 'Whether your first message and targeting work'],
          ['Qualified leads', 'Whether you\u2019re reaching the right people'],
          ['Calls booked', 'Whether your offer is attractive'],
          ['Won deals and value', 'Whether the whole system pays'],
        ] },
        { t: 'p', text: "With small numbers, look at patterns, not percentages: three replies out of ten is a signal; one more or less is chance." },
        { t: 'prompt', title: 'Read your pipeline', text: "Here are my lead numbers for the last month: messages sent [x], replies [x], qualified [x], calls booked [x], won [x] worth [€x]. Lost reasons noted: [list]. Where is the biggest drop, and what is one thing I could change to improve it? Keep in mind the numbers are small. Don\u2019t guess reasons I haven\u2019t noted." },
        { t: 'check', q: "Alex sends 20 messages, gets 8 replies, but only 1 is qualified. Where is the problem?", options: ['His messages: nobody replies', 'His targeting: people reply but aren\u2019t a good fit', 'His prices'], answer: 1, why: "Replies are good; fit is weak. He should look again at where he finds leads." },
        { t: 'task', title: 'Write down this month\u2019s numbers', text: "Count messages, replies, qualified leads, calls and wins from your pipeline, and run the prompt.", done: "your numbers are written down and you know your biggest drop." },
      ],
    },
    // ---------------------------------------------------------------- 10
    {
      slug: 'weekly-review', title: 'Build a 20-minute weekly pipeline review', minutes: 12,
      goal: "set up a weekly routine that keeps every lead moving",
      blocks: [
        { t: 'steps', id: 'weekly', title: 'Every week, same day, 20 minutes', items: [
          { id: 'overdue', text: "Open the pipeline and find every overdue next step. Do it or reschedule it." },
          { id: 'move', text: "Move each lead to its right stage." },
          { id: 'new', text: "Add new leads from your one source (aim for 3\u20135 a week)." },
          { id: 'lost', text: "Mark Lost leads with a reason; delete details you no longer need." },
          { id: 'one', text: "Choose one improvement for next week." },
        ] },
        { t: 'prompt', title: 'Weekly summary', text: "Here is my pipeline this week, without personal details: [for each lead: business type, stage, next step, date, last contact]. List what\u2019s overdue, which leads have been stuck in the same stage for more than 2 weeks, and a short to-do list for this week in order of priority." },
        { t: 'tip', kind: 'tip', text: "Put the review in your calendar as a meeting with yourself. Alex does it every Monday at 9:00 with his coffee, before email." },
        { t: 'check', q: "What does the weekly review protect against most?", options: ['Bad weather', 'Leads quietly forgotten without a next step', 'Too many clients'], answer: 1, why: "Most lost deals are simply forgotten. A weekly look keeps them moving." },
        { t: 'task', title: 'Schedule your review', text: "Put a repeating 20-minute weekly review in your calendar and do the first one today.", done: "your first weekly review is done and the next one is in your calendar." },
        { t: 'next', items: ["Ask your three happiest clients for one introduction each.", "Set up a partner referral with a business that serves the same customers."] },
      ],
    },
  ],
  quiz: [
    { q: "How should you build your ideal customer description?", options: ['From what big companies target', 'From AI\u2019s guess about your market', 'From your best and most difficult real customers'], answer: 2, why: "Real customers show who you work well with." },
    { q: "You have 2 hours a week for finding clients. What\u2019s the best plan?", options: ['Every channel, a little each', 'One lead source and one clear first offer', 'Paid ads only'], answer: 1, why: "Focus beats spreading thin." },
    { q: "You want to email a business you\u2019ve never contacted, in Germany. What\u2019s the safe approach?", options: ['Get an introduction or consent first, because Germany requires consent for marketing emails', 'Email them; B2B is always allowed', 'Email from a personal address so it doesn\u2019t count'], answer: 0, why: "Rules differ by country; Germany requires consent even for B2B emails." },
    { q: "What should you store about a lead?", options: ['Everything you can find, including personal social media', 'Only what you need, including where the contact came from', 'Nothing, keep it in your head'], answer: 1, why: "Minimal, relevant data, with its source." },
    { q: "A lead says they need to ask a partner and maybe start next year. What do you do?", options: ['Send a full proposal today', 'Delete them', 'Keep in touch with a dated next step, without a big proposal yet'], answer: 2, why: "Unclear timing and decision mean low priority, not no." },
    { q: "What\u2019s the most important thing every lead in your CRM needs?", options: ['A next step with a date', 'A photo', 'A score from 1 to 100'], answer: 0, why: "No next step means a forgotten lead." },
    { q: "The AI\u2019s draft says “I\u2019ve loved your work for years”. You found them today. What do you do?", options: ['Remove the false line', 'Keep it', 'Make it “for a while”'], answer: 0, why: "Only true, specific observations." },
    { q: "A lead hasn\u2019t replied after two follow-ups. What next?", options: ['A third with fake urgency', 'Add them to your newsletter', 'Close politely and mark Lost, no reply'], answer: 2, why: "Respect silence and the contact rules." },
    { q: "Many replies, few qualified leads. What do you change first?", options: ['Your message subject', 'Your targeting and lead source', 'Your prices'], answer: 1, why: "People reply but aren\u2019t a fit, so look at who you reach." },
  ],
};
