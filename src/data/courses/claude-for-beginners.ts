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
      goal: 'understand what Claude is good at, what it gets wrong, and when to use it instead of a search engine',
      blocks: [
        { t: 'story', who: 'The example in this course', text: 'Ana runs BrightHome Cleaning with three employees. She spends her evenings answering emails, writing quotes and chasing invoices. She has heard of AI but never tried it, and she is a bit worried she\'ll do it wrong. We follow Ana from her very first message to her first automation.' },
        { t: 'p', text: '**Claude** is an AI assistant made by a company called Anthropic. You write to it in normal language, like a message to a colleague, and it writes back. It can write, summarise, explain, plan, read your documents and create files like spreadsheets and documents.' },
        { t: 'p', text: 'A search engine helps you find pages and sources. Claude helps you work with information: it can explain, draft, compare and summarise, and it can also search the web. Both can be wrong. Use a search engine when you need an official page; use Claude to understand information or turn it into a draft.' },
        { t: 'h', text: 'What Claude is great at' },
        { t: 'list', items: [
          'Writing: emails, quotes, social posts, job adverts, polite replies to difficult customers.',
          'Reading: summarising long documents, finding what matters in a contract or a pile of invoices.',
          'Explaining: anything you don\'t understand, in the words you prefer.',
          'Making things: spreadsheets, documents, checklists, price lists.',
        ] },
        { t: 'h', text: 'What Claude gets wrong' },
        { t: 'p', text: 'Claude can sound sure of itself and still be wrong, especially about exact numbers, recent events, laws and prices. AI people call this "hallucinating": making up something that sounds right. You stay the boss: you check anything important before you use it. Lesson 8 shows you how.' },
        { t: 'check', q: 'Ana wants to know the exact VAT rate for cleaning services in her country this year. What should she do?', options: ['Ask Claude, because it can search the web and will find the current rate', 'Ask Claude to explain how the rate works, then confirm the number on the official tax website', 'Use the rate from last year\'s invoice, since rates rarely change'], answer: 1, why: 'Claude is good at explaining, but exact rules and rates must be checked at the official source.' },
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
        { t: 'p', text: 'If your screen looks different, don\'t hunt for exact positions. Find four things: the message box, the list of chats, the settings menu, and the + button for files and tools. Your goal today is to send one message, not to memorise the layout.' },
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
        { t: 'p', text: 'I have taught many people who were nervous about AI. The quickest way past that is one small task you already understand. Start with a customer reply, not a big business plan.' },
        { t: 'steps', id: 'first', items: [
          { id: 'new', text: 'Click **New chat** (or start typing on the home screen).' },
          { id: 'type', text: 'Type the message below, with your own details, and send it.' },
          { id: 'read', text: 'Read the answer. It\'s a first draft, not a final version.' },
          { id: 'improve', text: 'Reply with what you want changed, like you would to a colleague: "Shorter, and friendlier."' },
          { id: 'copy', text: 'When you\'re happy, use the copy button under the answer and paste it into your email.' },
        ] },
        { t: 'prompt', title: 'Your first message', text: 'I run a small [type of business] called [name]. A customer emailed asking [what they asked]. Write a polite, friendly reply that [what you want to say]. Keep it short.', note: 'Use only prices and dates you have checked. If you are not sure, write "I\'ll confirm the price and get back to you". Never let Claude choose a price.' },
        { t: 'tip', kind: 'tip', text: 'Treat the first answer as a draft from a new assistant. Check the facts, then give one clear correction. Don\'t send it just because it sounds polished.' },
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
        { t: 'p', text: 'The words you send are called a **prompt**. If you give Claude only five words, it has to guess the rest. You don\'t need tricks: give it the facts you would give a new colleague, like who the customer is, what happened, the correct price and what you want the reply to do.' },
        { t: 'flow', items: [
          { title: 'Who you are', text: 'Your business and your situation.' },
          { title: 'What you need', text: 'The task, as clearly as you can.' },
          { title: 'Facts and limits', text: 'Prices, dates, tone, length, and what must not be invented.' },
          { title: 'Format', text: 'Email, list, table or another clear shape.' },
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
        { t: 'check', q: 'Which prompt will get Ana the best quote email?', options: ['"Write a friendly quote email for a 3-bedroom house with weekly cleaning. Use our usual prices."', '"Write a quote email for a 3-bedroom house, weekly cleaning, 3 hours, €55 per visit, starting next Monday. Friendly, short, from Ana at BrightHome."', '"Write a professional quote email for a new customer. Make it convincing so they book."'], answer: 1, why: 'Only the second gives the real facts. "Our usual prices" makes Claude guess a price, and "convincing" gives it no facts at all.' },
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
          { problem: 'Claude gives a number but I can\'t find it in the file', fix: 'Ask it to quote the exact row or page. If it can\'t point to the source, don\'t use the number. Check the original yourself.' },
        ] },
        { t: 'task', title: 'Ask questions about your document', text: 'Upload one real document from your business and ask three questions about it. Check one answer against the document.', done: 'you have used Claude to understand one of your own documents.' },
      ],
    },
    // ---------------------------------------------------------------- 6
    {
      slug: 'projects', title: 'Projects: stop explaining your business every time', minutes: 12,
      goal: 'create a Project with your business information, so you stop typing the basics in every chat',
      blocks: [
        { t: 'p', text: 'Typing "I run a small cleaning company in Thessaloniki…" every time gets old fast. A **Project** is a folder in Claude where you save instructions and documents once. Claude can use them in every chat inside that Project, but it can still miss a detail. For prices, dates and rules, ask it to quote the source and check the file before sending. The free plan includes up to five Projects.' },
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
        { t: 'tip', kind: 'tip', text: 'A Project is not a live price database. When a price changes, update the file in the Project and delete the old copy. Then test it with one question that uses the new price.' },
        { t: 'story', who: 'Ana\'s Project', text: 'Ana created a Project called "BrightHome" with her prices, services and a rule: "Never promise a cleaning date; say I will confirm." Now she opens a chat inside it, pastes a customer email and types "reply", and the draft already has the right prices and tone.' },
        { t: 'task', title: 'Create your Project', text: 'Create a Project for your business with the description and at least one file, and test it with a real question.', done: 'a chat inside your Project answers with your real prices and your tone.' },
      ],
    },
    // ---------------------------------------------------------------- 7
    {
      slug: 'make-real-things', title: 'Have Claude make real files', minutes: 14,
      goal: 'create and check one useful business file you can download and use',
      blocks: [
        { t: 'p', text: 'Claude doesn\'t only write text in the chat. It can create real files: Word documents, PDFs, Excel spreadsheets and PowerPoint slides, which you download and use like any other file. File creation is available on most accounts, but limits and formats can vary. If you don\'t see a download, ask Claude for a copy-ready table or text instead.' },
        { t: 'h', text: 'Pick one to make now' },
        { t: 'prompt', title: '1. A quote document', text: 'Create a one-page quote as a Word document for [customer name] for [service]. Use my prices from the project. Include: my business details, the customer\'s details, a table with each service and price, the total, payment terms of 14 days, and a friendly closing line.' },
        { t: 'prompt', title: '2. A spreadsheet', text: 'Create an Excel spreadsheet to track my jobs, with columns: date, customer, address, service, hours, price, paid (yes/no). Add 5 example rows and a total at the bottom that adds up the price column with a formula. Add a second total for unpaid jobs.' },
        { t: 'prompt', title: '3. A flyer', text: 'Create a one-page A4 flyer as a PDF for my business. Headline: [your offer]. Three short benefits. Prices: [prices]. Contact: [phone, email]. Clean, simple design with lots of white space.' },
        { t: 'steps', id: 'files', items: [
          { id: 'wait', text: 'Wait while Claude builds the file. A preview or download button appears in the chat.' },
          { id: 'open', text: 'Download it and open it on your computer, like any file.' },
          { id: 'fix', text: 'If something is wrong, say so in the chat: "Make the total bold and add my logo text at the top." Claude makes a new version.' },
          { id: 'check', text: 'Before you send a quote, check three things yourself: each price, the total, and the terms. A neat layout does not make the calculation correct.' },
        ] },
        { t: 'story', who: 'Ana\'s job tracker', text: 'Ana used to keep jobs in a notebook. She asked Claude for the job tracker, typed in last week\'s jobs and checked the unpaid total against her notebook. One job she had marked as paid was still open, so she fixed the notebook too.' },
        { t: 'fix', items: [
          { problem: 'Claude writes the text in the chat instead of making a file', fix: 'Say it clearly: "Create this as a downloadable Word file." If it still doesn\'t, check that file creation (sometimes called code execution) is turned on in your settings.' },
          { problem: 'The design isn\'t what I wanted', fix: 'Describe it in plain words: "bigger headline, dark green, no clip art". Or upload a flyer you like and say "similar style to this".' },
        ] },
        { t: 'task', title: 'Make one file you will really use', text: 'Create one of the three: a quote, a job tracker or a flyer, and use it this week. If you have time later, try the other two.', done: 'you have one downloaded file that you have checked and will use.' },
      ],
    },
    // ---------------------------------------------------------------- 8
    {
      slug: 'check-before-you-trust', title: 'Check before you trust, and what never to share', minutes: 10,
      goal: 'spot mistakes and invented facts, and know what never to paste into any AI',
      blocks: [
        { t: 'p', text: 'Claude is very useful and sometimes wrong. The trick isn\'t to avoid it; it is to know when to check.' },
        { t: 'table', head: ['Check carefully', 'Lower risk, but still review'], rows: [
          ['Prices, totals and any calculation', 'Rewording your own text'],
          ['Laws, taxes, rules, deadlines', 'Ideas and brainstorming'],
          ['Facts about real people or companies', 'A summary you compare with the original'],
          ['Anything you will sign or send to many people', 'A first translation draft'],
        ] },
        { t: 'p', text: 'Check anything that affects money, safety, a customer promise or a legal duty.' },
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
        { t: 'tip', kind: 'tip', text: 'Open Claude\'s privacy settings once and look at the setting for whether your chats can be used to improve Claude. Choose what fits your business, and remember feedback you send (thumbs up or down) can include the chat.' },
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
          { id: 'login', text: 'Sign in with the work account you want to use, and read each permission before you accept.' },
          { id: 'test', text: 'Back in a chat, ask one read-only question, like the examples below.' },
          { id: 'review', text: 'Open your Google Account security settings (Third-party connections) and check that Claude appears there. To stop access later, disconnect it in Claude and remove it there too.' },
        ] },
        { t: 'table', head: ['Connected app', 'Try asking'], rows: [
          ['Gmail', '"Find emails from customers this week that I haven\'t answered and list them."'],
          ['Google Calendar', '"What does my week look like? Where do I have a free 2-hour slot on Thursday?"'],
          ['Google Drive', '"Find last month\'s invoice for the Papadopoulos office and summarise it."'],
        ] },
        { t: 'tip', kind: 'tip', text: 'Don\'t start with your whole inbox. Try one copied message without sensitive details first. If the task works with a copy, you may not need a connector at all.' },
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
        { t: 'p', text: 'Until now, you asked one thing and got one answer. Claude can also take a bigger job with several steps, such as reading a folder of files, pulling out the numbers and building a report. On some plans it can keep working in the background while you do something else. The exact controls depend on your account: if you don\'t see a background or hand-off option, do this exercise in a normal chat with fewer files.' },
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
          { id: 'verify', text: 'After the first real run, check four things: it ran on the right day and time, it used the right connected account, the summary points to the correct source, and it took no action. If any check fails, pause the task and fix it before you rely on it.' },
        ] },
        { t: 'tip', kind: 'warn', text: 'Scheduled tasks run when you\'re not watching. Start with tasks that only read and summarise. Don\'t schedule tasks that send messages for you, delete things or spend money.' },
        { t: 'story', who: 'Ana\'s Monday plan', text: 'Every Monday at 7:30 Ana gets a summary: this week\'s jobs, emails waiting for an answer, and unpaid invoices. The first week, one "urgent" email came from her personal account, which she hadn\'t meant to connect. She paused the task, reconnected only her work account, and ran it again.' },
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
          { id: 'save', text: 'Open the skill Claude created. Check it has a clear name, when to use it, step-by-step instructions, your rules and one example. Then save it. You\'ll find it in your settings under skills.' },
          { id: 'test', text: 'Start a new chat and test it with a different real task, without explaining the method. Compare the result with your rules, and edit the skill if it misses one.' },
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
        { t: 'p', text: 'You now know the main tools. In my work, the best setup is usually a few repeatable jobs done well. A complicated workflow is no use if you stop trusting it after the first mistake.' },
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
        { t: 'story', who: 'Ana after a month', text: 'Ana uses Claude for quotes, invoice reminders and her Monday plan. She wrote down how long each task took before and after, so the time saved is her own measured estimate. Her next three: job adverts, the monthly newsletter and replies to reviews.' },
        { t: 'h', text: 'Where to go next' },
        { t: 'p', text: 'If you want to build your own website with Claude, the "Claude Code for non-coders" course takes you from an empty folder to a live site. If you want an assistant that sorts your inbox automatically, see "Your first AI agent".' },
        { t: 'task', title: 'Make your plan', text: 'Fill in your task list, pick your first three, and put a reminder in your calendar 4 weeks from now to measure the time saved.', done: 'you have three tasks, a tool for each, and a date to measure. Then take the final check for your certificate.' },
      ],
    },
  ],
  quiz: [
    { q: 'A customer asks whether you can clean next Tuesday. Your calendar is connected, but Claude\'s answer doesn\'t show where it looked. What do you do?', options: ['Tell the customer yes, because Claude checked the calendar', 'Open the calendar yourself and confirm before replying', 'Ask Claude to suggest another day just in case'], answer: 1, why: 'Claude can read your calendar, but anything you promise a customer should be confirmed at the source.' },
    { q: 'Claude\'s first draft is too long and a bit too formal. What is the fastest good next step?', options: ['Start a new chat and write a longer, more detailed prompt', 'Reply in the same chat: "Make it 3 sentences and friendlier"', 'Edit the whole email yourself and stop using Claude for replies'], answer: 1, why: 'Claude remembers the conversation, so one clear correction is the quickest fix.' },
    { q: 'Which prompt is most likely to give a correct quote email?', options: ['"Write a quote email for a 3-bedroom house using our usual weekly price."', '"Write a quote email for a 3-bedroom house, weekly, 3 hours, €55 per visit, starting Monday. Don\'t add any other prices."', '"Write a convincing, professional quote email so the customer books."'], answer: 1, why: 'It gives the exact facts and a limit. "Our usual price" makes Claude guess.' },
    { q: 'You have just updated your price list. What should you do first?', options: ['Update the price list file in your Project, remove the old one, and test a quote', 'Rewrite your quote skill so it contains every price', 'Tell Claude the new prices in a chat and assume future quotes use them'], answer: 0, why: 'The Project file is your source of truth. Update it, remove old copies, then test.' },
    { q: 'Claude gives you a monthly total from your spreadsheet. What should you do before you use it?', options: ['Trust it, because Claude read the whole file', 'Ask it to show the calculation and check one total against the spreadsheet', 'Round it to the nearest hundred so small errors don\'t matter'], answer: 1, why: 'Numbers are among the things to always check against the source.' },
    { q: 'A customer emails a complaint that includes their card number. You want Claude to help you reply. What do you do?', options: ['Paste the whole email; Claude needs all the details to help', 'Remove the card number and other private details, then paste the rest', 'Paste it, then delete the chat afterwards'], answer: 1, why: 'Never share card numbers, passwords or ID numbers with any AI. Remove them first.' },
    { q: 'You want Claude to read your Gmail. Which is the safest way to start?', options: ['Connect your personal and work accounts so it sees everything', 'Connect only the work account you need, ask one read-only question, and check the connection in your Google Account', 'Give Claude your Gmail password in a chat so it can log in'], answer: 1, why: 'Connect only what you need, test read-only, and know where to remove access.' },
    { q: 'Your Monday summary flags an "urgent" email, but it comes from the wrong account. What do you do?', options: ['Reply to it anyway; the summary said it was urgent', 'Pause the task, fix the connected account, and run it again', 'Ignore the problem; it will sort itself out next week'], answer: 1, why: 'A scheduled task you can\'t trust is worse than none. Pause it and fix the connection.' },
    { q: 'What is the difference between a Project and a skill?', options: ['A Project holds your business facts and files; a skill holds the method for one kind of task', 'A Project is for paid plans; a skill is the free version of the same thing', 'A skill stores your prices; a Project stores your writing style'], answer: 0, why: 'Projects store facts and files; skills store how to do a task your way.' },
  ],
};
