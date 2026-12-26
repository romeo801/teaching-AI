import type { Course } from './types';

// For people who have never used Claude. Plan details checked in December 2026 against Claude's
// pricing and help pages. Menus move: describe where things are in general terms and re-check dates.
export const course: Course = {
  slug: 'claude-for-beginners',
  checked: 'December 2026',
  example: 'Ana, who runs a small cleaning company called BrightHome Cleaning and has never used AI',
  welcome: 'This course is for complete beginners. If you have never opened Claude, or you tried it once and didn\'t know what to ask, you\'re in the right place. We start with what Claude is and how to sign up, and step by step you will get it writing your emails, reading your documents, making your quotes and, at the end, doing a weekly task for you on its own. Every new word is explained the first time it appears. One example business, a small cleaning company, runs through every lesson.',
  before: [
    'A computer or phone with internet, and an email address',
    'No experience with AI, and no technical skills',
    'Lessons 1–9 work on Claude\'s free plan. Lessons 10 and 11 need a paid plan (Pro or higher); you can decide later',
    'One or two documents from your business, such as a price list or a recent invoice',
    'About 2.5 hours, in short lessons you can do one at a time',
  ],
  lessons: [
    // ---------------------------------------------------------------- 1
    {
      slug: 'what-claude-is', title: 'What Claude is, in plain words', minutes: 10, free: true,
      goal: 'understand what Claude is good at, what it gets wrong, and how it is different from Google',
      blocks: [
        { t: 'story', who: 'The example in this course', text: 'Ana runs BrightHome Cleaning with three employees. She spends her evenings answering emails, writing quotes and chasing invoices. She has heard of AI but never tried it, and she is a bit worried she\'ll do it wrong. We follow Ana from her very first message to her first automation.' },
        { t: 'p', text: '**Claude** is an AI assistant made by a company called Anthropic. You write to it in normal language, like a message to a colleague, and it writes back. It can write, summarise, explain, plan, read your documents and create files like spreadsheets and documents.' },
        { t: 'table', head: ['Google search', 'Claude'], rows: [
          ['Gives you a list of web pages', 'Gives you an answer or a finished piece of work'],
          ['You read and piece it together', 'It does the piecing together for you'],
          ['Best for: finding a specific website or fact', 'Best for: writing, explaining, planning, working with your own documents'],
        ] },
        { t: 'h', text: 'What Claude is great at' },
        { t: 'list', items: [
          'Writing: emails, quotes, social posts, job adverts, polite replies to difficult customers.',
          'Reading: summarising long documents, finding what matters in a contract or a pile of invoices.',
          'Explaining: anything you don\'t understand, in the words you prefer.',
          'Making things: spreadsheets, documents, checklists, price lists.',
        ] },
        { t: 'h', text: 'What Claude gets wrong' },
        { t: 'p', text: 'Claude can sound sure of itself and still be wrong, especially about exact numbers, recent events, laws and prices. AI people call this "hallucinating": making up something that sounds right. You stay the boss: you check anything important before you use it. Lesson 8 shows you how.' },
        { t: 'check', q: 'Ana wants to know the exact VAT rate for cleaning services in her country this year. What should she do?', options: ['Ask Claude and trust the answer', 'Ask Claude for help understanding it, then check the official tax website', 'Never use Claude for anything to do with money'], answer: 1, why: 'Claude is good at explaining, but exact rules and rates must be checked at the official source.' },
        { t: 'task', title: 'Write down three tasks', text: 'Think of three tasks in your business that take time and involve writing or reading. For Ana: replying to quote requests, writing invoice reminders, explaining her prices.', done: 'you have three tasks written down. You will use them throughout the course.' },
      ],
    },
    // ---------------------------------------------------------------- 2
    {
      slug: 'create-your-account', title: 'Create your account and find your way around', minutes: 12,
      goal: 'sign up, know what each part of the screen does, and install the phone app',
      blocks: [
        { t: 'steps', id: 'signup', title: 'Sign up', items: [
          { id: 'go', text: 'Go to **claude.ai** in your browser (Chrome, Safari, Edge…).' },
          { id: 'account', text: 'Sign up with your email address or your Google account.', detail: 'If you use email, Claude sends you a code or link to confirm it. Check your spam folder if it doesn\'t arrive.' },
          { id: 'name', text: 'Enter your name when asked. You can skip the rest of the questions.' },
          { id: 'app', text: 'Optional: install the **Claude** app from the App Store or Google Play and sign in with the same account. Your conversations appear on both.' },
        ] },
        { t: 'h', text: 'A tour of the screen' },
        { t: 'img', id: 'screen-tour', alt: 'The Claude home screen with labels pointing to the message box, the sidebar with past chats and projects, the plus button for attaching files, and the account menu', caption: 'The main parts of the screen. Menus move a little over time, but these four stay.' },
        { t: 'table', head: ['Part of the screen', 'What it does'], rows: [
          ['**Message box**', 'Where you type to Claude. Press Enter or the arrow button to send.'],
          ['**The + button**', 'Attach files and photos, and turn on extra tools.'],
          ['**Sidebar**', 'Your past conversations ("chats") and your Projects (lesson 6).'],
          ['**Account menu**', 'Settings, your plan, and the option to upgrade.'],
        ] },
        { t: 'h', text: 'Free or paid?' },
        { t: 'p', text: 'The free plan already does a lot: chat, web search, reading files, creating documents and spreadsheets, memory of past chats, connecting some apps, and up to five Projects. It has a usage limit that resets every few hours. Paid plans (Pro and higher) give you more usage, stronger models, and features like tasks that run on a schedule. Start free; upgrade only if you hit the limit often or need lessons 10–11.' },
        { t: 'tip', kind: 'tip', text: 'Prices and limits change. Check the current plans on Claude\'s pricing page before you pay.' },
        { t: 'fix', items: [
          { problem: 'The confirmation email never arrived', fix: 'Check spam and promotions folders, wait two minutes, then ask for a new code. Or sign up with Google instead.' },
          { problem: 'I see a message that I\'ve reached my limit', fix: 'On the free plan, usage resets after a few hours. Shorter conversations use less, so start a new chat for each new topic.' },
        ] },
        { t: 'task', title: 'Get set up', text: 'Create your account, find the four parts of the screen, and install the phone app if you want it.', done: 'you can open Claude on your computer (and phone) and see the message box.' },
      ],
    },
    // ---------------------------------------------------------------- 3
    {
      slug: 'first-conversation', title: 'Your first real conversation', minutes: 10,
      goal: 'get Claude to write a real email for your business, then improve it by telling it what to change',
      blocks: [
        { t: 'p', text: 'The fastest way to learn is to use it for something real. You\'ll write a reply to a customer.' },
        { t: 'steps', id: 'first', items: [
          { id: 'new', text: 'Click **New chat** (or start typing on the home screen).' },
          { id: 'type', text: 'Type the message below, with your own details, and send it.' },
          { id: 'read', text: 'Read the answer. It\'s a first draft, not a final version.' },
          { id: 'improve', text: 'Reply with what you want changed, like you would to a colleague: "Shorter, and friendlier."' },
          { id: 'copy', text: 'When you\'re happy, use the copy button under the answer and paste it into your email.' },
        ] },
        { t: 'prompt', title: 'Your first message', text: 'I run a small [type of business] called [name]. A customer emailed asking [what they asked]. Write a polite, friendly reply that [what you want to say]. Keep it short.' },
        { t: 'story', who: 'Ana\'s first try', text: 'Ana wrote: "I run a small cleaning company called BrightHome. A customer asked if we clean ovens. Write a friendly reply saying yes, it costs €40 extra, and we need 2 days\' notice." The first draft was a bit long. She replied "Make it 3 sentences and sign it Ana." The second version she sent as it was.' },
        { t: 'h', text: 'You can keep talking' },
        { t: 'p', text: 'Claude remembers everything earlier in the same chat. So you don\'t need to start over; just say what to change. These all work:' },
        { t: 'list', items: ['"Make it shorter."', '"More formal, it\'s for a hotel."', '"Translate it into Spanish."', '"Give me three different versions."', '"Why did you write it that way?"'] },
        { t: 'tip', kind: 'tip', text: 'Start a new chat for each new topic. Long chats about many different things get confusing, for Claude and for you, and use up your limit faster.' },
        { t: 'task', title: 'Write a real reply', text: 'Use the message above for a real customer email you need to answer, and improve it at least once.', done: 'you have sent (or are ready to send) a reply that Claude helped you write.' },
      ],
    },
    // ---------------------------------------------------------------- 4
    {
      slug: 'how-to-ask-well', title: 'How to ask so you get good answers', minutes: 12,
      goal: 'use a simple four-part formula that makes Claude\'s answers much better',
      blocks: [
        { t: 'p', text: 'The words you send are called a **prompt**. A vague prompt gets a vague answer. You don\'t need tricks; you need to give the same information you\'d give a new employee.' },
        { t: 'flow', items: [
          { title: '1. Who you are', text: 'Your business and your situation.' },
          { title: '2. What you need', text: 'The task, as clearly as you can.' },
          { title: '3. Details', text: 'Facts to use, tone, length, an example.' },
          { title: '4. Format', text: 'Email, list, table, three options…' },
        ] },
        { t: 'compare', bad: 'Write something about our cleaning service.', good: 'I run BrightHome Cleaning, a small home cleaning company in Thessaloniki. Write a short Facebook post announcing our new deep-clean package: €120 for a 2-bedroom flat, 4 hours, includes oven and windows. Friendly and simple, under 60 words, end with "Message us to book".', badLabel: 'Vague', goodLabel: 'Clear' },
        { t: 'template', id: 'formula', title: 'Build a good prompt', fields: [
          { key: 'who', label: '1. Who you are', placeholder: 'e.g. I run a small cleaning company in Thessaloniki' },
          { key: 'task', label: '2. What you need', placeholder: 'e.g. A price list for regular home cleaning' },
          { key: 'details', label: '3. Details and facts to use', placeholder: 'e.g. 2 hours €40, 3 hours €55, extra €15 for ironing, prices include products', long: true },
          { key: 'format', label: '4. Format', placeholder: 'e.g. A simple table I can paste into an email' },
        ], output: '{who}. I need: {task}.\nUse these facts: {details}\nFormat: {format}.' },
        { t: 'h', text: 'Three habits that help a lot' },
        { t: 'list', items: [
          '**Give an example** of what you like: "Write it in this style: [paste an email you wrote]".',
          '**Ask it to ask you**: "Before you start, ask me any questions you need answered."',
          '**Say what not to do**: "Don\'t use exclamation marks. Don\'t invent prices."',
        ] },
        { t: 'check', q: 'Which prompt will get Ana the best quote email?', options: ['"Write a quote."', '"Write a quote email for a 3-bedroom house, weekly cleaning, 3 hours, €55 per visit, starting next Monday. Friendly, short, from Ana at BrightHome."', '"You are the best writer in the world. Write an amazing quote."'], answer: 1, why: 'It gives the task and the facts. Flattery and vague requests don\'t help.' },
        { t: 'task', title: 'Use the formula', text: 'Pick one of your three tasks from lesson 1 and write a prompt with all four parts. Compare the answer with what a one-line prompt gives you.', done: 'you can see the difference a clear prompt makes.' },
      ],
    },
    // ---------------------------------------------------------------- 5
    {
      slug: 'give-claude-your-files', title: 'Give Claude your files', minutes: 12,
      goal: 'upload a document, photo or spreadsheet and ask Claude questions about it',
      blocks: [
        { t: 'p', text: 'Claude can read files you give it: PDFs, Word documents, spreadsheets, photos, even a photo of a handwritten note. Then you can ask questions or ask it to do something with them.' },
        { t: 'steps', id: 'upload', items: [
          { id: 'plus', text: 'In the message box, click the **+** button (or the paperclip) and choose your file. On a computer you can also drag the file onto the chat.' },
          { id: 'ask', text: 'Type what you want to know or do with it, and send.' },
          { id: 'check', text: 'For anything important, ask "Where in the document does it say that?" and check that part yourself.' },
        ] },
        { t: 'table', head: ['Upload this', 'Ask this'], rows: [
          ['A supplier\'s contract (PDF)', '"Summarise this in 5 bullet points. What are the cancellation terms and any costs I might miss?"'],
          ['Your price list', '"A customer wants weekly cleaning of a 3-bedroom house with ironing. What would it cost per month?"'],
          ['A photo of handwritten notes', '"Type this up neatly as a to-do list."'],
          ['A spreadsheet of last month\'s jobs', '"Which customers booked the most? What was the total?"'],
        ] },
        { t: 'story', who: 'Ana tries it', text: 'Ana uploaded a 9-page contract from a new office client and asked for the cancellation terms. Claude found a 60-day notice period on page 7 that Ana had missed. She checked the page herself, then asked Claude to draft a polite email asking to change it to 30 days.' },
        { t: 'tip', kind: 'warn', text: 'Don\'t upload documents with sensitive personal data you don\'t need to share, like ID numbers, bank details or health information. Remove or hide those parts first.' },
        { t: 'fix', items: [
          { problem: 'The file is too large', fix: 'Split it, or upload only the pages you need. For long PDFs, print the relevant pages to a new PDF.' },
          { problem: 'Claude gets a number from my spreadsheet wrong', fix: 'Ask it to show the calculation, and check it. For important totals, ask Claude to create a spreadsheet with formulas you can see (lesson 7).' },
        ] },
        { t: 'task', title: 'Ask questions about your document', text: 'Upload one real document from your business and ask three questions about it. Check one answer against the document.', done: 'you have used Claude to understand one of your own documents.' },
      ],
    },
    // ---------------------------------------------------------------- 6
    {
      slug: 'projects', title: 'Projects: stop explaining your business every time', minutes: 12,
      goal: 'create a Project with your business information, so every chat inside it already knows the basics',
      blocks: [
        { t: 'p', text: 'Typing "I run a small cleaning company in Thessaloniki…" every time gets old fast. A **Project** is a folder in Claude where you save instructions and documents once. Every chat you start inside that Project already knows them. The free plan includes up to five Projects.' },
        { t: 'steps', id: 'project', items: [
          { id: 'create', text: 'In the sidebar, open **Projects** and create a new one. Call it after your business.' },
          { id: 'instructions', text: 'Find the **instructions** box of the Project and paste your business description from the template below.' },
          { id: 'files', text: 'Add your key files to the Project\'s files or knowledge: price list, services, FAQ, terms.' },
          { id: 'chat', text: 'Start a new chat **inside** the Project and test it: "What do we charge for a deep clean?"' },
        ] },
        { t: 'template', id: 'about', title: 'Your business description', fields: [
          { key: 'biz', label: 'Business name, what you do and where', placeholder: 'e.g. BrightHome Cleaning, home and small-office cleaning in Thessaloniki, 4 people' },
          { key: 'customers', label: 'Your customers', placeholder: 'e.g. Busy families and small offices' },
          { key: 'tone', label: 'How you write', placeholder: 'e.g. Friendly, simple, short. Sign emails "Ana"' },
          { key: 'rules', label: 'Rules Claude must follow', placeholder: 'e.g. Never promise a date or a discount; say I\'ll confirm. Use prices only from the price list.', long: true },
        ], output: 'About my business: {biz}.\nMy customers: {customers}.\nHow I write: {tone}.\nRules: {rules}' },
        { t: 'tip', kind: 'tip', text: 'Claude also has **memory**: it can remember useful things from your past chats. A Project is better for business facts, because you decide exactly what it knows and can update it any time.' },
        { t: 'story', who: 'Ana\'s Project', text: 'Ana created a Project called "BrightHome" with her prices, services and a rule: "Never promise a cleaning date; say I will confirm." Now she opens a chat inside it, pastes a customer email and types "reply", and the draft already has the right prices and tone.' },
        { t: 'task', title: 'Create your Project', text: 'Create a Project for your business with the description and at least one file, and test it with a real question.', done: 'a chat inside your Project answers with your real prices and your tone.' },
      ],
    },
    // ---------------------------------------------------------------- 7
    {
      slug: 'make-real-things', title: 'Have Claude make real files', minutes: 14,
      goal: 'create a quote, a spreadsheet and a one-page flyer you can download and use',
      blocks: [
        { t: 'p', text: 'Claude doesn\'t only write text in the chat. It can create real files: Word documents, PDFs, Excel spreadsheets and PowerPoint slides, which you download and use like any other file. This works on the free plan too.' },
        { t: 'h', text: 'Three things to make now' },
        { t: 'prompt', title: '1. A quote document', text: 'Create a one-page quote as a Word document for [customer name] for [service]. Use my prices from the project. Include: my business details, the customer\'s details, a table with each service and price, the total, payment terms of 14 days, and a friendly closing line.' },
        { t: 'prompt', title: '2. A spreadsheet', text: 'Create an Excel spreadsheet to track my jobs, with columns: date, customer, address, service, hours, price, paid (yes/no). Add 5 example rows and a total at the bottom that adds up the price column with a formula. Add a second total for unpaid jobs.' },
        { t: 'prompt', title: '3. A flyer', text: 'Create a one-page A4 flyer as a PDF for my business. Headline: [your offer]. Three short benefits. Prices: [prices]. Contact: [phone, email]. Clean, simple design with lots of white space.' },
        { t: 'steps', id: 'files', items: [
          { id: 'wait', text: 'Wait while Claude builds the file. A preview or download button appears in the chat.' },
          { id: 'open', text: 'Download it and open it on your computer, like any file.' },
          { id: 'fix', text: 'If something is wrong, say so in the chat: "Make the total bold and add my logo text at the top." Claude makes a new version.' },
          { id: 'check', text: 'Check every price, name and date before you send it to anyone.' },
        ] },
        { t: 'story', who: 'Ana\'s job tracker', text: 'Ana used to keep jobs in a notebook. Claude made her a spreadsheet with a formula that shows unpaid jobs at the bottom. The first week, it showed €340 she had forgotten to invoice.' },
        { t: 'fix', items: [
          { problem: 'Claude writes the text in the chat instead of making a file', fix: 'Say it clearly: "Create this as a downloadable Word file." If it still doesn\'t, check that file creation (sometimes called code execution) is turned on in your settings.' },
          { problem: 'The design isn\'t what I wanted', fix: 'Describe it in plain words: "bigger headline, dark green, no clip art". Or upload a flyer you like and say "similar style to this".' },
        ] },
        { t: 'task', title: 'Make one file you will really use', text: 'Create one of the three: a quote, a job tracker or a flyer, and use it this week.', done: 'you have a downloaded file that you have checked and will use.' },
      ],
    },
    // ---------------------------------------------------------------- 8
    {
      slug: 'check-before-you-trust', title: 'Check before you trust, and what never to share', minutes: 10,
      goal: 'spot mistakes and invented facts, and know what never to paste into any AI',
      blocks: [
        { t: 'p', text: 'Claude is very useful and sometimes wrong. The trick isn\'t to avoid it; it is to know when to check.' },
        { t: 'table', head: ['Check carefully', 'Usually fine without checking'], rows: [
          ['Prices, totals and any calculation', 'Rewording your own text'],
          ['Laws, taxes, rules, deadlines', 'Ideas and brainstorming'],
          ['Facts about real people or companies', 'Summaries of a document you gave it (spot-check one point)'],
          ['Anything you will sign or send to many people', 'Translations of simple messages'],
        ] },
        { t: 'h', text: 'Four ways to catch mistakes' },
        { t: 'list', items: [
          'Ask: "How sure are you? What should I double-check?"',
          'Ask: "Where does that come from?" For a document, ask for the page or quote.',
          'For numbers, ask it to show the calculation step by step.',
          'For facts about the world, check one official source.',
        ] },
        { t: 'h', text: 'Never paste these into any AI' },
        { t: 'list', items: [
          'Passwords, bank card numbers, bank login details.',
          'ID or passport numbers, yours or customers\'.',
          'Customers\' health information or other private details you don\'t need.',
          'Anything a contract says you must keep confidential.',
        ] },
        { t: 'tip', kind: 'tip', text: 'You can turn off whether your chats help improve Claude in your privacy settings. Look at them once so you know what is set.' },
        { t: 'check', q: 'Claude says a supplier contract can be cancelled with 30 days\' notice. What should Ana do before relying on it?', options: ['Nothing; Claude read the contract', 'Ask Claude where it says that and read that part herself', 'Ignore it'], answer: 1, why: 'For anything important, find the exact place in the document and read it yourself.' },
        { t: 'task', title: 'Check one answer', text: 'Take an answer Claude gave you in an earlier lesson that included a number or a fact. Use one of the four ways to check it.', done: 'you have checked one important answer.' },
      ],
    },
    // ---------------------------------------------------------------- 9
    {
      slug: 'connect-your-apps', title: 'Connect your apps', minutes: 14,
      goal: 'connect Gmail, Google Calendar or Drive so Claude can read your real information when you ask',
      blocks: [
        { t: 'p', text: 'So far you have copied things into Claude. A **connector** lets Claude look in one of your apps directly, like your email, calendar or files, when you ask it to. Some connectors work on the free plan, including Google Workspace apps.' },
        { t: 'steps', id: 'connect', items: [
          { id: 'find', text: 'Open **Settings** and find **Connectors** (or use the + button in the message box and look for connectors).' },
          { id: 'choose', text: 'Choose the app, for example Gmail or Google Calendar, and click **Connect**.' },
          { id: 'login', text: 'Sign in to that app and review what Claude is allowed to do. Accept only if you are comfortable.' },
          { id: 'test', text: 'Back in a chat, ask something that needs the app, like the examples below.' },
        ] },
        { t: 'table', head: ['Connected app', 'Try asking'], rows: [
          ['Gmail', '"Find emails from customers this week that I haven\'t answered and list them."'],
          ['Google Calendar', '"What does my week look like? Where do I have a free 2-hour slot on Thursday?"'],
          ['Google Drive', '"Find last month\'s invoice for the Papadopoulos office and summarise it."'],
        ] },
        { t: 'tip', kind: 'warn', text: 'Claude asks before it does things like sending an email or changing your calendar. Keep it that way while you learn. Read what it wants to do before you approve.' },
        { t: 'story', who: 'Ana\'s Monday', text: 'Ana connected Gmail and Calendar. On Monday morning she asks: "List customer emails from the weekend that need a reply, and tell me which jobs are in my calendar today." It takes 20 seconds instead of 20 minutes of scrolling.' },
        { t: 'fix', items: [
          { problem: 'I can\'t find the app I want', fix: 'Look in the connector directory. If it isn\'t there, you can still copy and paste, or use the Chrome extension on a paid plan.' },
          { problem: 'Claude says it can\'t access my email', fix: 'Check the connector is switched on for this chat (the + button or tools menu), and reconnect it in Settings if needed.' },
        ] },
        { t: 'task', title: 'Connect one app', text: 'Connect the app you use most for work and ask it one useful question.', done: 'Claude has answered a question using your real email, calendar or files.' },
      ],
    },
    // ---------------------------------------------------------------- 10
    {
      slug: 'hand-over-a-bigger-task', title: 'Hand over a bigger task', minutes: 12,
      goal: 'give Claude a multi-step job and let it work while you do something else',
      blocks: [
        { t: 'tip', kind: 'tip', text: 'This lesson and the next work best on a paid plan (Pro or higher). If you\'re on the free plan, read along and try a smaller version of the task.' },
        { t: 'p', text: 'Until now, you asked one thing and got one answer. Claude can also take a bigger job with several steps, such as reading 20 files, pulling out the numbers and building a report, and keep working on it in the background, even after you close the app.' },
        { t: 'compare', bad: 'Look at my invoices.', good: 'In the folder of invoices I uploaded, find every unpaid invoice from October and November. Make a spreadsheet with customer, invoice number, amount and days overdue, sorted by most overdue. Then draft a short, polite reminder email for each customer. Don\'t send anything.', badLabel: 'Too vague for a big task', goodLabel: 'A clear job with a finish line' },
        { t: 'steps', id: 'bigtask', items: [
          { id: 'describe', text: 'Describe the finished result, not the steps: what you want to have at the end.' },
          { id: 'inputs', text: 'Give it the inputs: upload the files, or say which connected app to look in.' },
          { id: 'limits', text: 'Say what it must not do: "Don\'t send anything", "Don\'t delete anything".' },
          { id: 'leave', text: 'Let it work. You can leave the chat and come back; check the progress on your phone if you like.' },
          { id: 'review', text: 'Review the result carefully before you use it.' },
        ] },
        { t: 'story', who: 'Ana\'s overdue invoices', text: 'Ana gave Claude her invoices folder and asked for a list of everything unpaid with a reminder draft for each. She cleaned the office while it worked. Twenty minutes later she had a sorted spreadsheet and seven drafts. She edited two, then sent them herself.' },
        { t: 'task', title: 'Hand over one bigger job', text: 'Pick a task from your list in lesson 1 that has several steps. Describe the finished result, give the inputs and the limits, and let Claude work.', done: 'you have reviewed a finished multi-step result.' },
      ],
    },
    // ---------------------------------------------------------------- 11
    {
      slug: 'your-first-automation', title: 'Your first automation: a scheduled task', minutes: 12,
      goal: 'set up a task that Claude does for you every week without you asking',
      blocks: [
        { t: 'p', text: 'A **scheduled task** is a job Claude does on a regular schedule, like every Monday at 8 am, without you asking. It can run even when your computer is off. Scheduled tasks need a paid plan.' },
        { t: 'h', text: 'Good first automations' },
        { t: 'list', items: [
          '**Monday plan**: "Every Monday at 7:30, summarise my calendar for the week and list customer emails waiting for a reply."',
          '**Friday report**: "Every Friday at 5 pm, look at this week\'s jobs in my spreadsheet and tell me hours worked, income and unpaid jobs."',
          '**Monthly reminders**: "On the 1st of each month, list invoices more than 14 days overdue."',
        ] },
        { t: 'steps', id: 'schedule', items: [
          { id: 'ask', text: 'In a chat, describe the task and when it should run, for example: "Every Monday at 7:30, …"' },
          { id: 'answer', text: 'Claude may ask a few questions first. Answer them.' },
          { id: 'confirm', text: 'Check the name, schedule and instructions Claude proposes, then confirm with **Schedule**.' },
          { id: 'find', text: 'Find your task on the **Scheduled** page in the sidebar, where you can pause, change or delete it.' },
          { id: 'test', text: 'Run it once now to check the result looks right.' },
        ] },
        { t: 'tip', kind: 'warn', text: 'Scheduled tasks run when you\'re not watching. Start with tasks that only read and summarise. Don\'t schedule tasks that send messages for you, delete things or spend money.' },
        { t: 'story', who: 'Ana\'s Monday plan', text: 'Every Monday at 7:30 Ana gets a summary: today\'s and this week\'s jobs, emails waiting for an answer, and unpaid invoices. She reads it with her coffee. It replaced the half hour she used to spend checking three apps.' },
        { t: 'task', title: 'Schedule your first task', text: 'Set up one weekly task that only reads and summarises, and run it once to test it.', done: 'you have a scheduled task that delivers something useful every week.' },
      ],
    },
    // ---------------------------------------------------------------- 12
    {
      slug: 'skills', title: 'Skills: teach Claude your way of doing things', minutes: 12,
      goal: 'save a task you repeat as a skill, so Claude does it the same way every time',
      blocks: [
        { t: 'p', text: 'A **skill** is a saved set of instructions for one kind of task, like "how we write quotes" or "how I reply to complaints". Once it exists, Claude uses it automatically when that task comes up, so you don\'t have to explain it again. Skills work on the free plan too, as long as file creation (code execution) is turned on.' },
        { t: 'table', head: ['Project', 'Skill'], rows: [
          ['Facts about your business (prices, services)', 'A method for a task (how to write a quote)'],
          ['Used in chats inside that Project', 'Used whenever that kind of task comes up'],
        ] },
        { t: 'h', text: 'Create a skill by talking to Claude' },
        { t: 'prompt', title: 'Ask Claude to make the skill', text: 'I want to create a skill for writing [task, e.g. quotes for new customers]. Here is how I do it:\n- [step 1]\n- [step 2]\n- [rules, e.g. always include payment terms of 14 days, never promise a date]\nHere is an example of a good one I wrote: [paste]\n\nAsk me any questions you need, then create the skill.' },
        { t: 'steps', id: 'skill', items: [
          { id: 'pick', text: 'Pick a task you do at least every week, with a clear "right way" to do it.' },
          { id: 'ask', text: 'Use the prompt above with your own steps and an example.' },
          { id: 'save', text: 'Review the skill Claude proposes and save it. You\'ll find it in your settings under skills.' },
          { id: 'test', text: 'Open a new chat and ask for that task without explaining the method. Check it follows your rules.' },
        ] },
        { t: 'story', who: 'Ana\'s quote skill', text: 'Ana made a skill called "BrightHome quote": always the same layout, prices from her list, a line about what\'s included, payment in 14 days, and no promised dates. Now "quote for a 2-bedroom flat, weekly" gives her a correct quote in her format every time.' },
        { t: 'task', title: 'Create one skill', text: 'Turn one weekly task into a skill and test it in a new chat.', done: 'Claude does that task your way without you explaining it.' },
      ],
    },
    // ---------------------------------------------------------------- 13
    {
      slug: 'your-plan', title: 'Your plan for the next month', minutes: 10,
      goal: 'choose the three tasks to hand over first and measure the time you save',
      blocks: [
        { t: 'p', text: 'You now know the main tools. The people who get the most from Claude don\'t use every feature; they pick a few tasks and use Claude for them every single time.' },
        { t: 'template', id: 'plan', title: 'Your task list', fields: [
          { key: 'tasks', label: 'List 6–10 tasks you do every week, with roughly how long each takes', placeholder: 'e.g. Replying to quote requests (2 h), chasing invoices (1 h), weekly planning (30 min)…', long: true },
          { key: 'top', label: 'The 3 you will hand to Claude first (easy and frequent)', placeholder: 'e.g. Quote replies, invoice reminders, Monday plan' },
          { key: 'how', label: 'For each one: which tool (chat, Project, file, connector, scheduled task, skill)?', placeholder: 'e.g. Quotes: skill. Reminders: big task monthly. Monday plan: scheduled task', long: true },
        ], output: 'My weekly tasks:\n{tasks}\n\nFirst three for Claude: {top}\n\nHow: {how}' },
        { t: 'flow', items: [
          { title: 'Week 1', text: 'Use Claude for your 3 tasks every time.' },
          { title: 'Week 2', text: 'Improve your prompts, Project and skills.' },
          { title: 'Week 3', text: 'Add one scheduled task.' },
          { title: 'Week 4', text: 'Measure the time saved; pick 3 more.' },
        ] },
        { t: 'story', who: 'Ana after a month', text: 'Ana uses Claude for quotes, invoice reminders and her Monday plan. She estimates she gets back about 4 hours a week, mostly evenings. Her next three: job adverts, the monthly newsletter and replies to reviews.' },
        { t: 'h', text: 'Where to go next' },
        { t: 'p', text: 'If you want to build your own website with Claude, the "Claude Code for non-coders" course takes you from an empty folder to a live site. If you want an assistant that sorts your inbox automatically, see "Your first AI agent".' },
        { t: 'task', title: 'Make your plan', text: 'Fill in your task list, pick your first three, and put a reminder in your calendar 4 weeks from now to measure the time saved.', done: 'you have three tasks, a tool for each, and a date to measure. Then take the final check for your certificate.' },
      ],
    },
  ],
  quiz: [
    { q: 'What is Claude best at?', options: ['Finding a specific website', 'Writing, explaining and working with your documents', 'Knowing today\'s exact prices and laws without checking'], answer: 1, why: 'Claude writes, explains and works with your files. Exact current facts should always be checked.' },
    { q: 'Claude\'s first draft is too long. What do you do?', options: ['Start a new chat and type everything again', 'Reply in the same chat: "Make it shorter"', 'Give up'], answer: 1, why: 'Claude remembers the conversation, so just say what to change.' },
    { q: 'Which is the best prompt?', options: ['"Write a post."', '"Write a 50-word Facebook post for my cleaning company announcing a €120 deep clean, friendly tone, ending with Message us to book."', '"Write the best post ever."'], answer: 1, why: 'It says who, what, the details and the format.' },
    { q: 'What is a Project for?', options: ['Saving your business information once so every chat inside it knows it', 'Sharing chats publicly', 'Paying for Claude'], answer: 0, why: 'A Project holds instructions and files that every chat inside it can use.' },
    { q: 'Claude gives you a total from your spreadsheet. What should you do?', options: ['Trust it', 'Ask it to show the calculation and check it', 'Never ask Claude about numbers'], answer: 1, why: 'Numbers and calculations are among the things to always check.' },
    { q: 'Which should you never paste into Claude?', options: ['Your price list', 'A customer\'s bank card number', 'A draft email'], answer: 1, why: 'Never share passwords, card numbers or ID numbers with any AI.' },
    { q: 'What does a connector do?', options: ['Lets Claude look in an app like Gmail or Calendar when you ask', 'Makes Claude faster', 'Connects you to a human helper'], answer: 0, why: 'Connectors give Claude access to your apps, with your permission.' },
    { q: 'Which is a safe first scheduled task?', options: ['Automatically emailing all customers every day', 'A Monday summary of your calendar and unanswered emails', 'Deleting old files every week'], answer: 1, why: 'Start with tasks that only read and summarise.' },
    { q: 'What is the difference between a Project and a skill?', options: ['There is none', 'A Project holds facts about your business; a skill holds a method for a task', 'Skills are only for programmers'], answer: 1, why: 'Projects store facts; skills store how to do a task your way.' },
  ],
};
