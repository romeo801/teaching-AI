import type { Course } from './types';

// AI email marketing for small businesses. Checked 30 December 2026: ePrivacy Directive art. 13 and the
// CJEU Inteligo Media judgment (C-654/23, 13 Nov 2025) on the soft opt-in; Gmail email sender guidelines
// (support.google.com/a/answer/81126 and 14229414: SPF or DKIM for all senders; SPF, DKIM, DMARC and one-click
// unsubscribe for 5,000+ messages a day; spam rate below 0.1%, never 0.3%); MailerLite pricing page (free plan
// up to 250 subscribers and 2,500 emails a month). Plain-words explanation, not legal advice.
export const course: Course = {
  slug: 'ai-email-marketing',
  checked: 'December 2026',
  example: 'Lia, who sells olive oil and natural soaps from Crete through her own online shop',
  welcome: "Social media reach goes up and down; your email list is yours. In this course you build a small email system that runs on its own: three welcome emails that go out automatically to every new subscriber, and one monthly newsletter template you can fill in 20 minutes. You use AI to plan, write and improve the emails, and you learn the rules that keep you legal and out of the spam folder: consent, unsubscribe links and a proper sender address. You finish with the sequence set up and tested in a real email platform.",
  before: [
    "A business with customers or followers who could join a list (you don\u2019t need a list yet)",
    "An email platform account. The course uses MailerLite as the example; its free plan covers small lists, and the lesson says where a paid plan is needed",
    "Ideally an email address on your own domain (like hello@yourshop.com). Lesson 3 explains why",
    "ChatGPT or Claude, free plan is enough",
    "About 2.5 hours",
  ],
  lessons: [
    // ---------------------------------------------------------------- 1
    {
      slug: 'one-goal', title: 'Choose one email goal and who it\u2019s for', minutes: 12, free: true,
      goal: "write down one goal for your emails and describe the people you are writing to",
      blocks: [
        { t: 'story', who: 'Lia', text: "Lia sells olive oil and soaps online. She has 180 past customers and an Instagram account, but sends no emails. Once a year she thinks about a newsletter, opens a blank template, and closes it. Customers who buy once rarely come back." },
        { t: 'p', text: "Emails fail when they try to do everything. Start with **one goal** you can measure." },
        { t: 'table', head: ['Goal', 'Good first emails', 'What you measure'], rows: [
          ['New subscribers buy for the first time', 'Welcome sequence with a reason to try', 'First orders from subscribers'],
          ['Past customers buy again', 'Monthly newsletter, reorder reminders', 'Repeat orders'],
          ['People book or enquire', 'Welcome sequence answering common questions', 'Bookings or enquiries'],
        ] },
        { t: 'template', id: 'goal', title: 'Your email goal', fields: [
          { key: 'goal', label: 'One goal', placeholder: 'e.g. New subscribers place a first order within 30 days' },
          { key: 'who', label: 'Who they are', placeholder: 'e.g. People who like cooking and natural products, mostly in Greece and Germany' },
          { key: 'problem', label: 'What they want or worry about', placeholder: 'e.g. Want real Cretan oil, worry about fakes and shipping costs' },
          { key: 'offer', label: 'What you sell them first', placeholder: 'e.g. 1-litre olive oil tin' },
        ], output: "My emails have one goal: {goal}. I write for {who}. They want or worry about: {problem}. The first thing I want them to buy is: {offer}." },
        { t: 'tip', kind: 'tip', text: "Keep this sentence next to you. You will paste it into almost every AI prompt in this course, so the emails stay on goal." },
        { t: 'check', q: "Lia wants her emails to “build the brand, sell more, get reviews and grow Instagram”. What\u2019s the problem?", options: ['Nothing, ambitious goals are good', 'Four goals at once; she can\u2019t measure or focus on any of them', 'She forgot to mention discounts'], answer: 1, why: "One goal makes every email clearer and lets you see if it works." },
        { t: 'task', title: 'Write your goal', text: "Fill in the template and save the finished sentence somewhere you can copy it from.", done: "you have one goal and a description of your readers in two sentences." },
      ],
    },
    // ---------------------------------------------------------------- 2
    {
      slug: 'clean-the-list', title: 'Clean your list without sharing personal data with AI', minutes: 14,
      goal: "have one clean list of people you are allowed to email, without pasting personal data into AI",
      blocks: [
        { t: 'p', text: "Your contacts are probably spread across your shop, your inbox, a spreadsheet and your phone. Before you email anyone, you need one list and you need to know how each person got on it." },
        { t: 'steps', id: 'list', title: 'Build one list', items: [
          { id: 'export', text: "Export customers from your shop or booking system as a spreadsheet." },
          { id: 'columns', text: "Keep only the columns you need: email, first name, date added, how they joined (purchase, sign-up form, other)." },
          { id: 'dupes', text: "Remove duplicate emails and obvious typos (like gmial.com)." },
          { id: 'source', text: "Mark how each person joined. You\u2019ll need it in lesson 3." },
          { id: 'remove', text: "Set aside anyone who asked not to be contacted, and contacts from bought or scraped lists. Don\u2019t email them." },
        ] },
        { t: 'tip', kind: 'warn', text: "Don\u2019t paste your customer list into ChatGPT or Claude. Ask the AI how to do the cleaning in your spreadsheet instead, and keep the data in your own files." },
        { t: 'prompt', title: 'Get spreadsheet help without sharing data', text: "I have a spreadsheet with these columns: [column names only, no data]. I want to: remove duplicate emails, fix common domain typos like gmial.com and hotmial.com, and add a column showing whether each person joined through a purchase or a sign-up form, based on the column [name]. Give me step-by-step instructions for [Excel / Google Sheets]. Don\u2019t ask me to paste the data." },
        { t: 'check', q: "Lia has a list of 2,000 emails she bought from a local directory. What should she do?", options: ['Add them to the welcome sequence', 'Leave them out: these people never agreed to hear from her', 'Email them once to ask if they want to join'], answer: 1, why: "Bought lists break consent rules, damage deliverability and annoy people. Even a “do you want to join?” email is marketing." },
        { t: 'task', title: 'Make your clean list', text: "Combine your contacts into one spreadsheet with email, first name, date and how they joined. Remove duplicates and anyone you\u2019re not allowed to email.", done: "you have one clean list, and you know how every person on it joined." },
      ],
    },
    // ---------------------------------------------------------------- 3
    {
      slug: 'consent-and-sender', title: 'Consent, unsubscribe links and your sender address', minutes: 16,
      goal: "know who you may email, add an unsubscribe link and a proper sender identity",
      blocks: [
        { t: 'p', text: "Two kinds of rules matter: the law (who you may email) and the inbox providers (who reaches the inbox). This lesson explains both in plain words. It isn\u2019t legal advice." },
        { t: 'h', text: 'Who you may email in the EU' },
        { t: 'table', head: ['Person', 'You may email them if'], rows: [
          ['Signed up through your form', 'They actively agreed (no pre-ticked box), and you keep a record of when and how'],
          ['Bought from you', 'You offered a clear way to say no when they gave their email, it\u2019s about your own similar products, and every email has an unsubscribe link (the “soft opt-in”)'],
          ['Gave you a business card at a fair', 'Usually only after they agree; rules differ by country'],
          ['From a bought or scraped list', 'Don\u2019t'],
        ] },
        { t: 'p', text: "In November 2025 the EU Court of Justice confirmed that the existing-customer rule can also cover people who registered for a free account, as long as all the conditions are met. When in doubt, ask for consent." },
        { t: 'h', text: 'What the inbox providers require' },
        { t: 'list', items: [
          "**An unsubscribe link in every marketing email**, and unsubscribes processed quickly. Your email platform adds this for you.",
          "**Your real business name and address** in the footer, and a clear sender name.",
          "**An address on your own domain** (hello@yourshop.com), not @gmail.com. [Gmail requires](https://support.google.com/a/answer/81126) every sender to authenticate their domain, and large senders (5,000+ emails a day to Gmail) need more.",
          "**Few spam complaints.** Google asks senders to stay under 0.1% and never reach 0.3%: about 3 complaints per 1,000 emails.",
        ] },
        { t: 'steps', id: 'domain', title: 'Set up your sender', items: [
          { id: 'add', text: "In your email platform, add your sending domain (MailerLite: **Account settings › Domains**)." },
          { id: 'dns', text: "Copy the records it shows into your domain\u2019s DNS settings (where you bought the domain). Ask whoever manages your website if you\u2019re not sure." },
          { id: 'verify', text: "Click verify in the email platform. It can take a few hours." },
          { id: 'footer', text: "Add your business name and postal address to the email footer." },
        ] },
        { t: 'check', q: "A customer bought from Lia last year, didn\u2019t opt out when she offered the choice, and every email has an unsubscribe link. Can Lia email them about her new soap?", options: ['No, she needs new consent', 'Yes: it\u2019s her own similar product, the customer had a clear chance to say no, and can unsubscribe any time', 'Only if she offers a discount'], answer: 1, why: "That\u2019s the existing-customer (soft opt-in) rule. All its conditions must be met." },
        { t: 'task', title: 'Get ready to send', text: "Add and verify your sending domain, put your business name and address in the footer, and check your sign-up form has no pre-ticked boxes.", done: "your domain is verified (or the records are added and waiting) and your footer is complete." },
      ],
    },
    // ---------------------------------------------------------------- 4
    {
      slug: 'reason-to-subscribe', title: 'Give people a real reason to subscribe', minutes: 12,
      goal: "write a sign-up offer and form text that people actually want",
      blocks: [
        { t: 'p', text: "“Subscribe to our newsletter” gets almost no sign-ups. People join for something specific and useful." },
        { t: 'compare', bad: "Sign up for our newsletter!", good: "Get our 5 favourite Cretan recipes with olive oil, and know first when the new harvest arrives.", badLabel: 'No reason', goodLabel: 'Specific and useful' },
        { t: 'prompt', title: 'Brainstorm sign-up offers', text: "My email goal: [paste your sentence from lesson 1]. Suggest 8 things I could offer people for joining my email list that are useful, cheap for me to make, and connected to what I sell. No discounts bigger than [x%], no fake scarcity. For each: one line on what it is and one line on why my readers would want it." },
        { t: 'template', id: 'form', title: 'Your sign-up form text', fields: [
          { key: 'headline', label: 'Headline: what they get', placeholder: 'e.g. 5 Cretan recipes with olive oil' },
          { key: 'promise', label: 'What you will send and how often', placeholder: 'e.g. One email a month: recipes, harvest news, new products' },
          { key: 'button', label: 'Button text', placeholder: 'e.g. Send me the recipes' },
        ], output: "{headline}. {promise}. Unsubscribe any time with one click. [Button: {button}]" },
        { t: 'tip', kind: 'tip', text: "Say how often you will email. People who know what to expect complain less and unsubscribe less." },
        { t: 'check', q: "Which form is most likely to get honest sign-ups?", options: ['“Join now! Limited spots!”', '“Get 5 recipes. One email a month. Unsubscribe any time.”', '“Enter your email to continue” (blocking the website)'], answer: 1, why: "A specific benefit and a clear promise about frequency." },
        { t: 'task', title: 'Create your sign-up form', text: "Pick one sign-up offer, write the form text, and create the form in your email platform (MailerLite: **Forms › Create form**). Put it on your website or link in bio.", done: "a sign-up form with a specific offer is live." },
      ],
    },
    // ---------------------------------------------------------------- 5
    {
      slug: 'email-1-welcome', title: 'Email 1: welcome and what to expect', minutes: 14,
      goal: "write the first welcome email, sent the moment someone joins",
      blocks: [
        { t: 'p', text: "The welcome email gets the most attention of any email you send. It should deliver what you promised, say who you are and what comes next, and invite one small action." },
        { t: 'flow', items: [
          { title: 'Deliver', text: 'The recipes, guide or code you promised, right at the top' },
          { title: 'Introduce', text: 'Who you are, in two or three sentences, with a real photo' },
          { title: 'Expect', text: 'What you will send and how often' },
          { title: 'One action', text: 'Reply, follow, or look at one product' },
        ] },
        { t: 'prompt', title: 'Draft the welcome email', text: "Write a welcome email for my business. My goal and readers: [paste from lesson 1]. They signed up for: [your offer]. Facts about me: [2\u20133 true facts]. Include: the promised [offer] at the top (link: [link]), a short introduction, what I\u2019ll send and how often ([frequency]), and one action: [action]. Under 150 words, warm and plain, no exclamation marks in every sentence, no claims I didn\u2019t give you. Give me 3 subject lines under 45 characters." },
        { t: 'tip', kind: 'tip', text: "Ask readers to reply with one answer (“What do you cook most with olive oil?”). Replies tell you what to write next, and they help your emails reach the inbox." },
        { t: 'check', q: "Where should Lia put the recipe link she promised?", options: ['At the end, so people read the whole email', 'At the top, so the promise is kept straight away', 'In email 3, to keep people waiting'], answer: 1, why: "Delivering what you promised first builds trust for every email after." },
        { t: 'task', title: 'Write email 1', text: "Draft your welcome email with the prompt, rewrite any line that doesn\u2019t sound like you, and pick a subject line.", done: "email 1 and its subject line are ready." },
      ],
    },
    // ---------------------------------------------------------------- 6
    {
      slug: 'email-2-question', title: 'Email 2: answer a common buying question', minutes: 14,
      goal: "write an email that removes the biggest doubt people have before buying",
      blocks: [
        { t: 'p', text: "Most people don\u2019t buy straight away because of one question they never ask you. Email 2 answers it." },
        { t: 'steps', id: 'question', title: 'Find the question', items: [
          { id: 'messages', text: "Look at your messages and emails: what do people ask before buying?" },
          { id: 'reviews', text: "Look at reviews: what were people unsure about before they bought?" },
          { id: 'pick', text: "Pick the question that, once answered, would remove the most doubt." },
        ] },
        { t: 'story', who: 'Lia', text: "Lia\u2019s most common question is “How do I know it\u2019s really extra virgin and from Crete?”. Her email 2 shows the lab test of this year\u2019s harvest, a photo of her family\u2019s grove and how to store oil so it stays fresh." },
        { t: 'prompt', title: 'Draft email 2', text: "Write email 2 of my welcome sequence. It answers this question my customers ask: [question]. True facts I can use: [facts, proof, photos you have]. Structure: name the worry, answer it honestly with my facts, one link to [product or page]. Under 180 words. Don\u2019t invent certificates, awards, numbers or quotes. If a fact is missing, write [FACT NEEDED]." },
        { t: 'tip', kind: 'warn', text: "Check every claim, especially about health, origin or quality. “Cures”, “certified” or “award-winning” must be true and provable, or left out." },
        { t: 'check', q: "The AI adds “awarded best oil in Greece 2025”. Lia never won an award. What does she do?", options: ['Keep it, nobody checks', 'Delete it and check the rest of the email for invented facts', 'Change it to “one of the best oils in Greece”'], answer: 1, why: "Invented claims are misleading and can break consumer law. Only use facts you can prove." },
        { t: 'task', title: 'Write email 2', text: "Find your most common buying question, draft email 2, and check every fact in it.", done: "email 2 answers one real question with facts you can prove." },
      ],
    },
    // ---------------------------------------------------------------- 7
    {
      slug: 'email-3-first-purchase', title: 'Email 3: a helpful nudge or first-purchase offer', minutes: 12,
      goal: "write the email that invites a first purchase without pressure tricks",
      blocks: [
        { t: 'p', text: "By email 3, people know you. Now you ask, clearly and once. You can include a small offer, but only if it\u2019s real." },
        { t: 'table', head: ['Honest nudge', 'Pressure trick to avoid'], rows: [
          ['Free shipping on the first order, ends on a real date', 'A countdown that restarts every time'],
          ['“Most customers start with the 1-litre tin”', '“Only 2 left!” when there are 200'],
          ['A crossed-out price that was really charged recently', 'A “was €40” price you never charged'],
        ] },
        { t: 'p', text: "In the EU, a crossed-out price must be the lowest price you charged in the last 30 days. Fake scarcity and fake timers are misleading too." },
        { t: 'prompt', title: 'Draft email 3', text: "Write email 3 of my welcome sequence. Goal: a first order of [product]. My real offer, if any: [offer and real end date, or “no offer”]. Remind them in one line what they got in emails 1 and 2. Explain who this product is right for and who it isn\u2019t. One clear button. Under 150 words. No fake scarcity, no countdown, no invented reviews." },
        { t: 'h', text: 'When to send each email' },
        { t: 'table', head: ['Email', 'When'], rows: [['1 Welcome', 'Straight after signing up'], ['2 Question', '2 days later'], ['3 Nudge', '3\u20134 days after email 2']] },
        { t: 'check', q: "Lia\u2019s offer is free shipping until Sunday. On Monday, should the offer still work?", options: ['Yes, extend it quietly so nobody misses out', 'No: if the email says Sunday, the offer ends on Sunday', 'Yes, but change the email to say Monday'], answer: 1, why: "A deadline that isn\u2019t real teaches people to ignore your deadlines, and can be misleading." },
        { t: 'task', title: 'Write email 3', text: "Decide on a real offer (or none), draft email 3, and note the timing for all three emails.", done: "your three welcome emails are written, with timings." },
      ],
    },
    // ---------------------------------------------------------------- 8
    {
      slug: 'newsletter-template', title: 'Build one monthly newsletter template', minutes: 14,
      goal: "create a newsletter template you can fill in 20 minutes every month",
      blocks: [
        { t: 'p', text: "A newsletter is easier to keep up when every issue has the same sections. You only fill in the blanks." },
        { t: 'table', head: ['Section', 'Example for Lia', 'Length'], rows: [
          ['Short personal note', 'The olives are almost ready; first pressing in two weeks', '2\u20133 sentences'],
          ['One useful thing', 'A recipe, a tip, an answer to a question', '100 words'],
          ['One product', 'New lavender soap, with a real photo', '2 sentences + button'],
          ['One question to reply to', '“Do you prefer oil in tins or bottles?”', '1 line'],
        ] },
        { t: 'prompt', title: 'Fill this month\u2019s newsletter', text: "Write this month\u2019s newsletter using my template. Personal note facts: [what happened this month]. Useful thing: [recipe, tip or question to answer]. Product to mention: [product, price, link]. Question for readers: [question]. Keep each section to its length: note 3 sentences, useful thing 100 words, product 2 sentences. Plain, warm, no facts I didn\u2019t give you. Give 3 subject lines under 45 characters." },
        { t: 'tip', kind: 'tip', text: "Keep a note on your phone called “newsletter” and add ideas during the month: questions customers ask, photos, small news. Writing then takes minutes." },
        { t: 'check', q: "Lia\u2019s November newsletter has six products, two recipes and a long story. What\u2019s likely to happen?", options: ['More sales, because there\u2019s more to choose from', 'Fewer clicks: too many choices and no clear next step', 'Nothing changes'], answer: 1, why: "One useful thing and one product make the next step obvious." },
        { t: 'task', title: 'Build the template', text: "Create a newsletter template in your email platform with the four sections, and draft the first issue with the prompt.", done: "your template is saved and the first issue is drafted." },
      ],
    },
    // ---------------------------------------------------------------- 9
    {
      slug: 'set-up-and-test', title: 'Set up the sequence and test it on your phone', minutes: 16,
      goal: "have the welcome sequence running automatically and tested",
      blocks: [
        { t: 'p', text: "Now you put the three emails into an automation that sends them by itself. The example uses MailerLite; other platforms work the same way with different names." },
        { t: 'tip', kind: 'tip', text: "MailerLite\u2019s free plan is for small lists (up to 250 subscribers and 2,500 emails a month at the time of writing) and shows the MailerLite logo in emails. Check the current pricing page; you can start free and upgrade when the list grows." },
        { t: 'path', items: ['MailerLite', 'Automation', 'Create workflow', 'Trigger: when subscriber joins a group'] },
        { t: 'steps', id: 'auto', title: 'Build the workflow', items: [
          { id: 'group', text: "Create a group called “Welcome” and connect your sign-up form to it." },
          { id: 'trigger', text: "Create a workflow with the trigger “when subscriber joins a group: Welcome”." },
          { id: 'emails', text: "Add email 1, a delay of 2 days, email 2, a delay of 3 days, email 3." },
          { id: 'enable', text: "Turn the workflow on." },
        ] },
        { t: 'steps', id: 'test', title: 'Test before real people get it', items: [
          { id: 'signup', text: "Sign up with your own personal email address through the real form." },
          { id: 'phone', text: "Open email 1 on your phone. Check text size, images and that the link works." },
          { id: 'links', text: "Click every link in all three emails (use the platform\u2019s preview for 2 and 3)." },
          { id: 'unsub', text: "Click unsubscribe in one test email and check it works." },
          { id: 'spam', text: "Check whether email 1 landed in spam or promotions. If spam, finish lesson 3\u2019s domain setup." },
        ] },
        { t: 'fix', items: [
          { problem: "The test email went to spam", fix: "Check your domain is verified (lesson 3), remove words like “FREE!!!” from the subject, and use fewer images. Send yourself another test." },
          { problem: "Nothing arrived", fix: "Check the form is connected to the Welcome group and the workflow is switched on. Look in the platform\u2019s activity log for your test address." },
        ] },
        { t: 'check', q: "Should Lia add her 180 past customers to the Welcome group so they get the sequence?", options: ['Yes, everyone should get it', 'Only customers who meet the consent rules from lesson 3, and the emails should make sense for people who already bought', 'Yes, but only email 3'], answer: 1, why: "Check consent first, and remember that a welcome series written for new people may not fit existing customers." },
        { t: 'task', title: 'Go live', text: "Build the workflow, run every test with your own address, fix what fails, then switch it on.", done: "a test sign-up received all three emails, every link worked, and unsubscribe worked." },
      ],
    },
    // ---------------------------------------------------------------- 10
    {
      slug: 'read-and-improve', title: 'Read the numbers and improve one thing', minutes: 12,
      goal: "check your email numbers once a month and change one thing at a time",
      blocks: [
        { t: 'table', head: ['Number', 'What it tells you', 'Watch out'], rows: [
          ['**Opens**', 'Roughly, how interesting the subject line was', 'Some email apps open emails automatically, so open rates look higher than they are. Don\u2019t rely on them alone'],
          ['**Clicks**', 'Whether the email made people act', 'The most useful number for most small businesses'],
          ['**Unsubscribes**', 'Whether you send too often or off-topic', 'A few per email is normal'],
          ['**Spam complaints**', 'Whether people feel you shouldn\u2019t email them', 'Should be close to zero'],
          ['**Sales or bookings**', 'Whether email meets your goal', 'Use a discount code or tracked link per email'],
        ] },
        { t: 'prompt', title: 'Review your month', text: "Here are my email results for the last month: [for each email: sent, clicks, unsubscribes, complaints, orders from it]. My goal: [paste]. In plain words: which email did best for my goal, what might explain it, and ONE change to test next month. Don\u2019t treat open rates as reliable. Don\u2019t guess causes the numbers can\u2019t show." },
        { t: 'tip', kind: 'tip', text: "Change one thing at a time (a subject line, the button text, the day you send) and keep it for a few sends before judging. Small lists swing a lot by chance." },
        { t: 'check', q: "Email 2 has a 60% open rate but almost no clicks. What should Lia work on?", options: ['The subject line', 'The content and the link: people open it but see nothing worth clicking', 'Sending it more often'], answer: 1, why: "Opens are unreliable, and clicks show whether the content leads somewhere." },
        { t: 'task', title: 'Your first monthly review', text: "After your first month, fill in the numbers for each email, run the review prompt, and choose one change to test next month.", done: "you have one month of numbers written down and one change chosen." },
        { t: 'next', items: ["Add a reorder reminder for customers who bought 2 months ago (only if they meet the consent rules).", "Turn your best newsletter into an Instagram post."] },
      ],
    },
  ],
  quiz: [
    { q: "A café owner wants emails to “do everything”. What do you suggest first?", options: ['Send daily emails to stay top of mind', 'Pick one measurable goal, like bookings for the weekend menu', 'Write a long monthly magazine'], answer: 1, why: "One goal keeps emails focused and measurable." },
    { q: "Someone left a business card at a trade fair. Can you add them to your newsletter?", options: ['Yes, a business card is consent', 'Yes, if you add an unsubscribe link', 'Usually not without their agreement; rules differ by country, so ask first'], answer: 2, why: "A card isn\u2019t consent to marketing emails. Ask them to join." },
    { q: "Which conditions make the existing-customer (soft opt-in) rule work?", options: ['They bought from you, had a clear chance to say no, it\u2019s about your similar products, and every email can be unsubscribed', 'They visited your website once', 'They follow you on Instagram'], answer: 0, why: "All the conditions must be met." },
    { q: "You want help cleaning your customer spreadsheet. What\u2019s the safe way to use AI?", options: ['Paste the full list so the AI can clean it', 'Upload the file to a free AI tool and delete the chat after', 'Give the AI only the column names and ask for spreadsheet steps'], answer: 2, why: "Keep customer data in your own files; the AI only needs the structure." },
    { q: "Why send from hello@yourshop.com instead of yourshop@gmail.com?", options: ['It looks nicer, nothing more', 'Inbox providers need your own domain to be authenticated, which helps you reach the inbox', 'Gmail addresses can\u2019t send to more than 10 people'], answer: 1, why: "Sending from a free address through a platform often fails authentication." },
    { q: "The AI adds “Only 3 left in stock!” to your email. You have 300. What do you do?", options: ['Remove it: fake scarcity is misleading', 'Keep it, it creates urgency', 'Change it to “Only 30 left”'], answer: 0, why: "Only state what is true." },
    { q: "Your test welcome email lands in spam. What\u2019s the first thing to check?", options: ['That the email has more images', 'That the subject line has more capital letters', 'That your sending domain is verified and authenticated'], answer: 2, why: "Missing authentication is a common cause of spam placement." },
    { q: "Which number tells you most reliably whether an email made people act?", options: ['Clicks and orders from the email', 'Opens', 'How many people received it'], answer: 0, why: "Opens are inflated by automatic opening; clicks and orders show action." },
    { q: "Email 3 got fewer orders this month than last. What do you do?", options: ['Rewrite all three emails at once', 'Change one thing, like the subject or button, and compare over a few sends', 'Stop sending email 3'], answer: 1, why: "One change at a time shows what actually works." },
  ],
};
