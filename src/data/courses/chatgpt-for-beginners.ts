import type { Course } from './types';

// For people who have never used ChatGPT. Plans, limits and features checked in December 2026 against
// OpenAI's help center and pricing coverage. Model names change every few months, so the course
// never depends on one: it says "the default model" and "Thinking". Menus move: describe them in general terms.
export const course: Course = {
  slug: 'chatgpt-for-beginners',
  checked: 'December 2026',
  example: 'Marco, who runs a small bike repair shop called Spoke & Chain and has never used AI',
  welcome: 'This course is for complete beginners. If you have never opened ChatGPT, or you tried it once and got a boring answer, start here. We begin with what ChatGPT is and how to sign up, and step by step you will get it writing your emails, reading your documents, checking facts on the web, making images and, at the end, doing a weekly job for you on its own. Every new word is explained the first time it appears. One example business, a small bike repair shop, runs through every lesson.',
  before: [
    'A computer or phone with internet, and an email address',
    'No experience with AI, and no technical skills',
    'Lessons 1–11 work on ChatGPT\'s free plan. Lesson 12 needs a paid plan (Go or higher) for scheduled tasks; you can decide later',
    'One or two documents from your business, such as a price list or a recent invoice',
    'About 2.5 hours, in short lessons you can do one at a time',
  ],
  lessons: [
    // ---------------------------------------------------------------- 1
    {
      slug: 'what-chatgpt-is', title: 'What ChatGPT is, in plain words', minutes: 10, free: true,
      goal: 'understand what ChatGPT is good at, what it gets wrong, and how it is different from Google',
      blocks: [
        { t: 'story', who: 'The example in this course', text: 'Marco runs Spoke & Chain, a bike repair shop with one mechanic and a part-time helper. He answers customer messages at night, writes repair quotes by hand and never has time for social media. He has heard of ChatGPT but thinks it is "for tech people". We follow Marco from his very first message to his first automation.' },
        { t: 'p', text: '**ChatGPT** is an AI assistant made by a company called OpenAI. You write to it in normal language, like a message to a colleague, and it writes back. It can write, summarise, explain, plan, read your documents and photos, search the web, and make images and files.' },
        { t: 'table', head: ['Google search', 'ChatGPT'], rows: [
          ['Gives you a list of web pages', 'Gives you an answer or a finished piece of work'],
          ['You read and piece it together', 'It does the piecing together for you'],
          ['Best for: finding a specific website, shop or phone number', 'Best for: writing, explaining, planning, working with your own documents'],
        ] },
        { t: 'h', text: 'What ChatGPT is great at' },
        { t: 'list', items: [
          'Writing: emails, quotes, social posts, job adverts, calm replies to unhappy customers.',
          'Reading: summarising long documents, pulling the key points out of a contract or a supplier\'s terms.',
          'Explaining: anything you don\'t understand, as simply as you want.',
          'Ideas: names for a new service, ten ways to fill quiet Tuesdays, a plan for the week.',
        ] },
        { t: 'h', text: 'What ChatGPT gets wrong' },
        { t: 'p', text: 'ChatGPT can sound completely sure and still be wrong, especially about exact numbers, laws, prices and very recent events. People call this "hallucinating": making up something that sounds right. You stay the boss: you check anything important before you use it. Lesson 7 shows you how.' },
        { t: 'check', q: 'Marco wants to know the exact rules for charging VAT on repairs in his country. What should he do?', options: ['Ask ChatGPT and trust the answer', 'Ask ChatGPT to explain it simply, then check the official tax website', 'Never use ChatGPT for anything to do with money'], answer: 1, why: 'ChatGPT is great at explaining, but exact rules and rates must be checked at the official source.' },
        { t: 'task', title: 'Write down three tasks', text: 'Think of three jobs in your work that take time and involve writing or reading. For Marco: replying to "how much to fix my brakes?" messages, writing quotes, posting on Instagram.', done: 'you have three tasks written down. You will use them throughout the course.' },
      ],
    },
    // ---------------------------------------------------------------- 2
    {
      slug: 'create-your-account', title: 'Create your account and find your way around', minutes: 12, free: true,
      goal: 'sign up, know what each part of the screen does, and install the phone app',
      blocks: [
        { t: 'steps', id: 'signup', title: 'Sign up', items: [
          { id: 'go', text: 'Go to **chatgpt.com** in your browser (Chrome, Safari, Edge…).' },
          { id: 'account', text: 'Select **Sign up** and use your email address, Google, Microsoft or Apple account.', detail: 'If you use email, you will get a code to confirm it. Check your spam folder if it doesn\'t arrive.' },
          { id: 'name', text: 'Enter your name and date of birth when asked. You can skip the other questions.' },
          { id: 'app', text: 'Optional: install the official **ChatGPT** app by OpenAI from the App Store or Google Play, and sign in with the same account. Your chats appear on both.', detail: 'Check the publisher says OpenAI. There are many copycat apps with similar names.' },
        ] },
        { t: 'tip', kind: 'tip', text: 'You can use ChatGPT without an account, but sign in anyway. Without an account your chats are not saved and you can\'t use files, projects or the settings in this course.' },
        { t: 'h', text: 'A tour of the screen' },
        { t: 'img', id: 'screen-tour', alt: 'The ChatGPT home screen with labels pointing to the message box, the plus button, the sidebar with past chats and projects, and the account menu', caption: 'The main parts of the screen. Menus move a little over time, but these four stay.' },
        { t: 'table', head: ['Part of the screen', 'What it does'], rows: [
          ['**Message box**', 'Where you type. Press Enter or the arrow button to send.'],
          ['**The + button**', 'Add files and photos, and pick extra tools like web search or image creation.'],
          ['**Sidebar**', 'Your past conversations ("chats"), your projects (lesson 8) and search.'],
          ['**Account menu**', 'Your name or picture: settings, your plan, and the option to upgrade.'],
        ] },
        { t: 'p', text: 'A **chat** is one conversation. ChatGPT remembers everything said inside that chat, so you can keep refining. When you start a new topic, start a **New chat**.' },
        { t: 'fix', items: [
          { problem: 'I didn\'t get the confirmation code', fix: 'Check spam, wait two minutes, then select "Resend". Or sign up with your Google or Apple account instead.' },
          { problem: 'It asks me to pay', fix: 'You don\'t have to. Close the upgrade window: the free plan is enough for lessons 1–11.' },
          { problem: 'I see an ad under an answer', fix: 'In some countries the free and Go plans show ads. They are labelled and don\'t change the answer. Plus and higher have no ads.' },
        ] },
        { t: 'task', title: 'Say hello', text: 'Type: "Hi, I run a [your business] and I\'m new to ChatGPT. In three short bullet points, what could you help me with this week?" Read the answer.', done: 'you have sent your first message and got a reply.' },
      ],
    },
    // ---------------------------------------------------------------- 3
    {
      slug: 'first-conversation', title: 'Your first real conversation: ask, refine, finish', minutes: 12,
      goal: 'get a useful answer by replying and refining instead of starting over',
      blocks: [
        { t: 'p', text: 'The biggest beginner mistake is to take the first answer, decide "AI is not that good", and leave. The first answer is a **draft**. You make it good by replying, just like you would with a new employee.' },
        { t: 'story', who: 'Marco', text: 'A customer writes: "How much to service my bike and how long does it take?" Marco asks ChatGPT to write a reply. The first draft is too long and too formal, so he replies "shorter, friendlier, and say a basic service is €45 and takes one day". The second draft is ready to send.' },
        { t: 'prompt', title: 'Your first job', text: 'I run a small [type of business] called [name]. A customer asked: "[their question]". Write a short, friendly reply that says [what you want to say].' },
        { t: 'h', text: 'Then refine it with short replies' },
        { t: 'list', items: [
          '"Make it shorter."',
          '"Friendlier, less formal."',
          '"Add that we\'re closed on Mondays."',
          '"Give me three different versions."',
          '"Write it in Italian."',
        ] },
        { t: 'tip', kind: 'tip', text: 'Every answer has small buttons under it: copy, try again (a new version of the same answer), and thumbs up or down. Copy is the one you will use most.' },
        { t: 'tip', kind: 'warn', text: 'Thumbs up or down sends that whole conversation to OpenAI as feedback, and it may be used to train their models even if you turn training off (lesson 10). Don\'t rate chats that contain private information.' },
        { t: 'check', q: 'ChatGPT\'s answer is good but too long. What\'s the fastest fix?', options: ['Start a new chat and explain everything again', 'Reply in the same chat: "Make it half as long"', 'Copy it and cut it yourself in Word'], answer: 1, why: 'ChatGPT remembers the conversation, so a short instruction is enough.' },
        { t: 'task', title: 'Finish one real reply', text: 'Take a real message a customer or colleague sent you. Ask ChatGPT for a reply, then refine it at least twice until you would actually send it.', done: 'you have a reply you would send without changes.' },
      ],
    },
    // ---------------------------------------------------------------- 4
    {
      slug: 'better-requests', title: 'How to ask so you get great answers', minutes: 14,
      goal: 'write requests that get a good answer the first time, using a simple four-part recipe',
      blocks: [
        { t: 'p', text: 'What you type is called a **prompt**. A good prompt is not magic words. It\'s the same information you would give a person: who you are, what you need, the details, and how you want it.' },
        { t: 'flow', items: [
          { title: 'Who', text: 'Who you are and who it\'s for: "I run a bike repair shop. This is for customers."' },
          { title: 'Task', text: 'What you want: "Write an Instagram post."' },
          { title: 'Details', text: 'The facts it can\'t guess: prices, dates, names, what makes you different.' },
          { title: 'Format', text: 'Length, tone and shape: "Under 60 words, friendly, end with Book at the link in our bio."' },
        ] },
        { t: 'compare', bad: 'Write a post about bike servicing.', good: 'I run Spoke & Chain, a small bike repair shop in Bologna. Write an Instagram post for spring: our basic service is €45, done in one day, includes brakes, gears and tyre check. Friendly and simple, under 60 words, end with "Book at the link in our bio".', badLabel: 'Vague', goodLabel: 'Clear' },
        { t: 'template', id: 'recipe', title: 'Build a good prompt', fields: [
          { key: 'who', label: 'Who you are', placeholder: 'I run a bike repair shop in Bologna' },
          { key: 'task', label: 'What you want', placeholder: 'Write an Instagram post for spring' },
          { key: 'details', label: 'The details', placeholder: 'Basic service €45, done in one day, includes brakes, gears, tyres', long: true },
          { key: 'format', label: 'How you want it', placeholder: 'Friendly, under 60 words, end with "Book at the link in our bio"' },
        ], output: '{who}. {task}. Details: {details}. Format: {format}.' },
        { t: 'h', text: 'Three tricks that help a lot' },
        { t: 'list', items: [
          '**Ask it to ask you.** End with: "Before you start, ask me any questions you need." It will ask for the details you forgot.',
          '**Show an example.** Paste a past email or post you liked and say "in this style".',
          '**Say what to avoid.** "No emojis", "no hype words", "don\'t mention prices".',
        ] },
        { t: 'h', text: 'When to use Thinking' },
        { t: 'p', text: 'ChatGPT normally answers quickly. For harder jobs, like comparing two supplier offers or planning a month, you can ask it to think longer: on Plus and higher plans you can choose a **Thinking** model in the model menu. On Free and Go, write "think step by step and check your answer" for the same effect on a smaller scale.' },
        { t: 'task', title: 'Rewrite one of your three tasks', text: 'Take one task from lesson 1 and write a prompt for it using the recipe. Compare the answer with what you got from a one-line request.', done: 'you can see the difference a clear prompt makes.' },
      ],
    },
    // ---------------------------------------------------------------- 5
    {
      slug: 'emails-and-messages', title: 'Emails, quotes and messages in minutes', minutes: 14,
      goal: 'use ready prompts for the writing jobs that take most of your week',
      blocks: [
        { t: 'story', who: 'Marco', text: 'Marco used to spend an hour each evening on messages. Now he keeps a list of five saved prompts. He pastes the customer\'s message into the right one and edits the reply in a minute.' },
        { t: 'prompt', title: 'Reply to a customer', text: 'I run [business]. Here is a customer message: "[paste message]". Write a short, friendly reply that [answers the question / offers a time / gives the price of X]. Sign it [your name].' },
        { t: 'prompt', title: 'A calm reply to a complaint', text: 'A customer is unhappy: "[paste complaint]". The facts are: [what really happened]. Write a calm, polite reply that apologises for [what we got wrong], explains [what we can do] and does not admit fault for [what wasn\'t our fault]. Under 120 words.', note: 'Read it carefully before sending. Never let AI promise refunds or admit things you haven\'t decided.' },
        { t: 'prompt', title: 'A clear quote', text: 'Turn these notes into a short, professional quote for a customer: [job, parts, prices, time]. Show each item on its own line with the price, then the total. Add that the quote is valid for [number] days.', note: 'Always check the total yourself. Do the sum on a calculator.' },
        { t: 'prompt', title: 'A payment reminder', text: 'Write a polite payment reminder to [customer] for invoice [number] of [amount], due on [date]. Friendly first reminder, short, with our bank details placeholder [BANK DETAILS].', note: 'Type your real bank details in yourself after copying. Don\'t paste them into ChatGPT.' },
        { t: 'tip', kind: 'tip', text: 'Keep your best prompts in a note on your phone or computer. Next time, paste, fill the brackets, send. Lesson 8 shows a way to store them inside ChatGPT.' },
        { t: 'check', q: 'ChatGPT writes a quote and the total says €160. The items add up to €150. What happened?', options: ['Nothing, AI is always right with numbers', 'It made a mistake, which is why you always check totals', 'Prices went up'], answer: 1, why: 'AI can make arithmetic slips. Check every total before you send it.' },
        { t: 'task', title: 'Save three prompts', text: 'Pick the three writing jobs you do most and save a prompt for each, with [brackets] for the parts that change. Use each one once on a real job.', done: 'you have three saved prompts you have used for real.' },
      ],
    },
    // ---------------------------------------------------------------- 6
    {
      slug: 'documents-and-photos', title: 'Let ChatGPT read your documents and photos', minutes: 13,
      goal: 'upload a PDF, a spreadsheet or a photo and get a summary, an answer or a table back',
      blocks: [
        { t: 'steps', id: 'upload', title: 'Upload a file', items: [
          { id: 'plus', text: 'Select the **+** button next to the message box and choose a file or photo. You can also drag a file onto the chat window.' },
          { id: 'ask', text: 'Type what you want: "Summarise this in five bullet points" or "What does this contract say about cancellation?"' },
          { id: 'follow', text: 'Ask follow-up questions in the same chat. It still has the file.' },
        ] },
        { t: 'tip', kind: 'warn', text: 'On the free plan you can upload only a few files a day (3 at the time of writing). Combine pages into one PDF, or paste text straight into the message box, which doesn\'t count as an upload.' },
        { t: 'h', text: 'Good jobs for uploads' },
        { t: 'table', head: ['Upload', 'Ask'], rows: [
          ['A supplier\'s terms (PDF)', '"List the five things I must know, including any fees and the notice period."'],
          ['A sales spreadsheet', '"Which three products sold most last month? Make a simple table."'],
          ['A photo of a handwritten list', '"Type this up as a clean checklist."'],
          ['A photo of a broken part or a label', '"What is this part called, and what should I search for to reorder it?"'],
          ['A screenshot of an error message', '"Explain what this means and what I should try, step by step."'],
        ] },
        { t: 'story', who: 'Marco', text: 'Marco photographs a page of scribbled repair notes and asks ChatGPT to turn it into a table: customer, bike, job, price. He then asks "add a total column" and copies the table into his spreadsheet.' },
        { t: 'tip', kind: 'warn', text: 'Before you upload, remove what ChatGPT doesn\'t need: ID numbers, bank details, customers\' private data, health information. Lesson 10 explains why.' },
        { t: 'fix', items: [
          { problem: 'It says it can\'t read my file', fix: 'Scanned PDFs are photos of text. Try uploading the pages as images, or make sure the PDF isn\'t password-protected.' },
          { problem: 'It answers about the wrong part', fix: 'Say exactly where to look: "On page 3, section 5, what does it say about returns?" Then check that page yourself.' },
        ] },
        { t: 'task', title: 'Summarise one real document', text: 'Upload a document you have been putting off reading (terms, a report, a long email thread as a PDF). Ask for the five things you must know, then check one of them in the original.', done: 'you have a summary and you checked at least one point against the original.' },
      ],
    },
    // ---------------------------------------------------------------- 7
    {
      slug: 'search-and-check', title: 'Search the web and check the facts', minutes: 12,
      goal: 'get current answers with sources, and know how to check anything important',
      blocks: [
        { t: 'p', text: 'ChatGPT can **search the web** for current information, like opening hours, today\'s news or a supplier\'s prices. It usually decides by itself when to search. You can also choose **Search** from the + menu, or just write "search the web for…".' },
        { t: 'p', text: 'When it searches, it shows **sources**: small links next to the answer. Those links are what make an answer checkable.' },
        { t: 'flow', items: [
          { title: 'Ask', text: '"Search the web: what are the rules for [topic] in [country] in 2026? Give me the sources."' },
          { title: 'Open', text: 'Open at least one source, ideally an official one (government, the company itself).' },
          { title: 'Compare', text: 'Does the source say the same thing? Look at the date too.' },
          { title: 'Decide', text: 'Only use the answer if the source confirms it.' },
        ] },
        { t: 'h', text: 'Always check these' },
        { t: 'list', items: [
          'Numbers and totals (do the sum yourself).',
          'Laws, tax, contracts and anything with a deadline.',
          'Medical, legal and financial advice: use it to prepare questions for a professional, not instead of one.',
          'Quotes, names and dates in anything you publish.',
        ] },
        { t: 'prompt', title: 'Make it show its work', text: 'Answer this, then tell me how sure you are, which parts I should double-check, and the sources you used: [your question]' },
        { t: 'check', q: 'ChatGPT says a regulation changed last month and shows no source. What do you do?', options: ['Use it, it sounds sure', 'Ask it to search the web and show sources, then open an official one', 'Post it on social media'], answer: 1, why: 'No source means no proof. Ask for sources and open one.' },
        { t: 'task', title: 'Check one fact for your business', text: 'Ask a question you really need answered (a rule, a supplier, a local event), ask for sources, and open at least one.', done: 'you found the answer confirmed, or not, by a real source.' },
      ],
    },
    // ---------------------------------------------------------------- 8
    {
      slug: 'projects-and-memory', title: 'Teach ChatGPT about your business once', minutes: 15,
      goal: 'set up custom instructions, memory and a project so you stop explaining your business every time',
      blocks: [
        { t: 'p', text: 'Typing "I run a bike shop in Bologna…" every time gets old fast. ChatGPT has three ways to remember things for you.' },
        { t: 'table', head: ['Feature', 'What it does', 'Use it for'], rows: [
          ['**Personalisation (custom instructions)**', 'Text you write once in Settings that ChatGPT reads in every chat', 'Who you are and how you like answers'],
          ['**Memory**', 'ChatGPT saves useful facts from your chats, and you can say "remember that…"', 'Small facts: "We\'re closed on Mondays"'],
          ['**Projects**', 'A folder with its own instructions and files; every chat inside it uses them', 'One area of work: "Customer replies", "Social media"'],
        ] },
        { t: 'h', text: '1. Personalisation' },
        { t: 'path', items: ['Account menu', 'Settings', 'Personalization'] },
        { t: 'template', id: 'about', title: 'Your business description', fields: [
          { key: 'biz', label: 'Your business', placeholder: 'Spoke & Chain, a small bike repair shop in Bologna, Italy' },
          { key: 'offer', label: 'What you sell, with main prices', placeholder: 'Basic service €45 (1 day), full service €90, puncture repair €12', long: true },
          { key: 'customers', label: 'Your customers', placeholder: 'Commuters and families, mostly local, many message on WhatsApp' },
          { key: 'style', label: 'How you want answers', placeholder: 'Short and friendly, no emojis, metric units, euros' },
        ], output: 'About me: I run {biz}. We offer: {offer}. Customers: {customers}. When you write for me: {style}.' },
        { t: 'h', text: '2. Memory' },
        { t: 'p', text: 'Say "Remember that our phone number is…" and ChatGPT saves it. To see or delete what it remembers, open Settings › Personalization › Memory. On the free plan memory is more limited than on paid plans.' },
        { t: 'h', text: '3. A project' },
        { t: 'steps', id: 'project', title: 'Create a project', items: [
          { id: 'new', text: 'In the sidebar, select **New project** and name it, for example "Customer replies".' },
          { id: 'inst', text: 'Open the project settings and add instructions, like "Always sign replies Marco, Spoke & Chain. Keep replies under 80 words."' },
          { id: 'files', text: 'Add your price list or FAQ as a file.', detail: 'The free plan allows a few files per project (5 at the time of writing); paid plans allow more.' },
          { id: 'chat', text: 'Start chats inside the project. They all know the instructions and files.' },
        ] },
        { t: 'story', who: 'Marco', text: 'Marco makes two projects: "Customer replies" with his price list, and "Instagram" with five of his best past posts. Replies now come out with the right prices and his sign-off, first time.' },
        { t: 'task', title: 'Set up your business once', text: 'Fill in Personalisation with your business description, then create one project for your most common job and add one file to it.', done: 'a new chat in your project knows your business without you explaining it.' },
      ],
    },
    // ---------------------------------------------------------------- 9
    {
      slug: 'images-and-voice', title: 'Images, voice and your phone camera', minutes: 13,
      goal: 'make a simple image for social media, talk to ChatGPT out loud, and use your camera',
      blocks: [
        { t: 'h', text: 'Make an image' },
        { t: 'p', text: 'Ask in plain words: "Create an image of…". Or choose **Create image** from the + menu. Then refine it like text: "make the background white", "square format for Instagram", "add the words SPRING SERVICE €45".' },
        { t: 'prompt', title: 'A simple social media image', text: 'Create a square image for Instagram: [what is in it], in a [clean, bright / warm, cosy] style, with the text "[short headline]" in large, easy-to-read letters. No other text.' },
        { t: 'tip', kind: 'tip', text: 'Check the spelling of any text in the image letter by letter. Keep text short: AI images are much better with three words than with a sentence.' },
        { t: 'tip', kind: 'warn', text: 'Don\'t create images of real people, other brands\' logos or characters you don\'t own. Use images that are clearly yours: your products, your shop, simple scenes.' },
        { t: 'h', text: 'Talk instead of typing' },
        { t: 'p', text: 'In the phone app, tap the **voice** button (the sound-wave icon) to have a spoken conversation. It\'s great in the car or in the workshop: "Help me plan tomorrow: I have four repairs and a supplier call at ten." Voice is limited on the free plan.' },
        { t: 'h', text: 'Use the camera' },
        { t: 'p', text: 'In the app, tap **+** and take a photo: a part you need to identify, a sign in another language, a page of notes, a broken shelf you want to fix. Then ask your question.' },
        { t: 'story', who: 'Marco', text: 'A customer brings an old Italian racing bike. Marco photographs a worn part, asks what it\'s called and what to search for, and finds the replacement in ten minutes.' },
        { t: 'task', title: 'Make one post image', text: 'Create one image for a real post about your business, refine it twice, check the text, and download it.', done: 'you have an image you would actually post.' },
      ],
    },
    // ---------------------------------------------------------------- 10
    {
      slug: 'privacy-and-safety', title: 'Keep your data and your customers safe', minutes: 12,
      goal: 'know what never to paste, turn off training if you want, and use temporary chats',
      blocks: [
        { t: 'p', text: 'On the free and personal paid plans, your chats can be used to **train** OpenAI\'s future models unless you turn that off. Training means the content may be used to improve the AI; it doesn\'t mean other users see your chats. Business plans don\'t train on your data by default.' },
        { t: 'h', text: 'Turn off training (optional)' },
        { t: 'path', items: ['Account menu', 'Settings', 'Data controls', 'Improve the model for everyone: off'] },
        { t: 'p', text: 'This keeps your chat history but stops new chats being used for training. It applies to your whole account, on every device where you\'re signed in.' },
        { t: 'h', text: 'Temporary chats' },
        { t: 'p', text: 'A **temporary chat** doesn\'t appear in your history and doesn\'t use or update memory. Start one from the top of a new chat when you want a one-off conversation you don\'t want saved. If you save it, it becomes a normal chat.' },
        { t: 'h', text: 'Never paste these, whatever your settings' },
        { t: 'list', items: [
          'Passwords, PIN codes or login codes.',
          'Bank card numbers and full bank account details.',
          'ID, passport or social security numbers.',
          'Customers\' private data you don\'t need: home addresses, health details, phone numbers.',
          'Anything your contract or your employer says is confidential.',
        ] },
        { t: 'compare', bad: 'Reply to Giulia Rossi, Via Roma 12, phone 333 123 4567, who says her e-bike battery caught fire.', good: 'Reply to a customer who says her e-bike battery overheated. Calm and helpful, tell her to stop using it and bring it in.', badLabel: 'Too much personal data', goodLabel: 'Only what is needed' },
        { t: 'tip', kind: 'tip', text: 'In Europe, customer data is protected by the GDPR. A simple rule keeps you safe: if the task works without a name or detail, leave it out.' },
        { t: 'check', q: 'Which is fine to paste into ChatGPT?', options: ['A customer\'s card number to write a refund email', 'Your price list to write a quote', 'Your email password so it can read your inbox'], answer: 1, why: 'Business information you would show a customer is fine. Never share card numbers or passwords.' },
        { t: 'task', title: 'Check your settings', text: 'Open Settings › Data controls and decide whether to keep "Improve the model for everyone" on or off. Then open one temporary chat to see what it looks like.', done: 'you know where the setting is and have made a decision.' },
      ],
    },
    // ---------------------------------------------------------------- 11
    {
      slug: 'which-plan', title: 'Free or paid? Choose the right plan', minutes: 10,
      goal: 'know what each plan adds so you only pay when it saves you time',
      blocks: [
        { t: 'p', text: 'You can do most of this course for free. Pay only when you keep hitting a limit you care about. These were the US prices in December 2026; prices in euros and other currencies differ, so check the pricing page in your country.' },
        { t: 'table', head: ['Plan', 'Price (US)', 'What it adds', 'Good for'], rows: [
          ['**Free**', '$0', 'Unlimited everyday chats, web search, projects; limited uploads, images, voice, memory and deep research; may show ads', 'Learning and light use'],
          ['**Go**', '$8 a month', 'More uploads, images, voice and memory; scheduled tasks (up to 3); may show ads', 'Daily use on a budget'],
          ['**Plus**', '$20 a month', 'Thinking models, full deep research, ChatGPT Work on web and phone, scheduled tasks (up to 5), no ads', 'Most business owners who use it every day'],
          ['**Pro**', 'From $100 a month', 'Much higher limits and the strongest models', 'Heavy daily use, coding, research'],
          ['**Business**', 'About $20–25 per person a month', 'A shared workspace for a team, admin controls, your data not used for training by default', 'Teams of 2 or more'],
        ] },
        { t: 'tip', kind: 'tip', text: 'Personal paid plans are billed monthly, so you can try one for a month and cancel. Cancel from Settings › Account before the renewal date.' },
        { t: 'check', q: 'Marco uses ChatGPT every day for messages and hits the upload limit most days. He works alone. Which plan fits first?', options: ['Pro', 'Go or Plus', 'Business'], answer: 1, why: 'Go raises the upload and image limits cheaply; Plus adds thinking models and more. Pro is for very heavy use; Business is for teams.' },
        { t: 'task', title: 'Decide for yourself', text: 'Look at the limits you hit this week (uploads, images, voice). Write down which plan you need, if any, and why.', done: 'you know whether to stay on Free or which plan to try.' },
      ],
    },
    // ---------------------------------------------------------------- 12
    {
      slug: 'first-automation', title: 'Your first automation: a weekly job ChatGPT does alone', minutes: 15,
      goal: 'set up a scheduled task that runs every week, and know what apps and ChatGPT Work can do next',
      blocks: [
        { t: 'p', text: 'A **scheduled task** is a request ChatGPT runs on its own at a time you choose, then sends you the result as a notification. Scheduled tasks need a paid plan: Go allows 3 active tasks, Plus 5.' },
        { t: 'flow', items: [
          { title: 'Do it once', text: 'Run the job in a normal chat and refine it until the result is right.' },
          { title: 'Schedule it', text: 'In the same chat, write "Do this every Monday at 8am."' },
          { title: 'Check it', text: 'Open **Scheduled** in the sidebar to see, edit, pause or delete it.' },
        ] },
        { t: 'prompt', title: 'A weekly ideas task', text: 'Every Monday at 8am, give me three ideas for Instagram posts for [business] this week, based on the season, the weather in [city] and any local events. For each idea: one line for the photo and a caption under 50 words.' },
        { t: 'prompt', title: 'A monitoring task', text: 'Every morning, check the web for news about [your supplier / your industry / a rule that affects you] and tell me only if something important changed. Include the source.' },
        { t: 'story', who: 'Marco', text: 'Marco\'s first task runs every Monday at 8am with three post ideas for the week. He picks one, takes the photo, and posts in five minutes. He posts three times a week now instead of once a month.' },
        { t: 'h', text: 'Next steps: apps and ChatGPT Work' },
        { t: 'list', items: [
          '**Apps** (also called plugins or connectors) let ChatGPT look into services like Gmail, Google Drive or Calendar when you ask. You connect them in Settings, under Plugins or Apps. Start with read-only jobs like "summarise my unread emails".',
          '**ChatGPT Work** is an agent: you give it a goal and it plans the steps and produces finished work, like a document or spreadsheet. It\'s in the desktop app on every plan, including Free with limits, and on the web and phone on paid plans.',
        ] },
        { t: 'tip', kind: 'warn', text: 'Start with tasks that only read and summarise. Don\'t let any AI send emails, delete files or pay for things on its own until you have checked its work for a few weeks.' },
        { t: 'fix', items: [
          { problem: 'I can\'t see Scheduled', fix: 'Scheduled tasks are on paid plans, on the web and phone app. If you\'re on Free, use the weekly prompt by hand on Mondays, or try Go for a month.' },
          { problem: 'My task didn\'t notify me', fix: 'Check Settings › Notifications, and allow notifications for the ChatGPT app on your phone. Tasks that nobody opens for a long time can pause by themselves.' },
        ] },
        { t: 'task', title: 'Set up your first automation', text: 'If you have a paid plan, turn one weekly job into a scheduled task. If you\'re on Free, save the prompt and set a phone reminder to run it every Monday.', done: 'a weekly job runs (or is ready to run) without you thinking about it.' },
      ],
    },
  ],
  quiz: [
    { q: 'What is ChatGPT best at?', options: ['Finding a specific shop\'s phone number', 'Writing, explaining and working with your documents', 'Knowing exact current laws without checking'], answer: 1, why: 'It writes, explains and reads your files. Exact current facts should always be checked.' },
    { q: 'The first answer is too formal. What do you do?', options: ['Give up on AI', 'Reply in the same chat: "Friendlier and shorter"', 'Start a new account'], answer: 1, why: 'The first answer is a draft; short follow-ups improve it.' },
    { q: 'Which prompt will get the best result?', options: ['"Write a post."', '"Write a 50-word Instagram post for my bike shop: basic service €45, done in one day, friendly, end with Book at the link in our bio."', '"Write the best post ever."'], answer: 1, why: 'It says who, what, the details and the format.' },
    { q: 'ChatGPT gives a quote total. What should you do?', options: ['Send it', 'Check the sum yourself first', 'Ask for a bigger total'], answer: 1, why: 'AI can make arithmetic slips. Always check numbers.' },
    { q: 'How do you check an important fact?', options: ['Ask the same question again', 'Ask for sources and open an official one', 'Trust it if it sounds confident'], answer: 1, why: 'Sources make answers checkable. Open one, ideally official.' },
    { q: 'What is a project for?', options: ['Keeping instructions and files for one area of work, used by every chat inside it', 'Sharing chats publicly', 'Paying for ChatGPT'], answer: 0, why: 'A project holds instructions and files that all its chats use.' },
    { q: 'Which should you never paste into ChatGPT?', options: ['Your price list', 'A customer\'s card number', 'A draft social post'], answer: 1, why: 'Never share card numbers, passwords or ID numbers with any AI.' },
    { q: 'Where do you stop your chats being used to train models?', options: ['Settings › Data controls › Improve the model for everyone', 'By deleting the app', 'You can\'t'], answer: 0, why: 'Turn off "Improve the model for everyone" in Data controls.' },
    { q: 'Which is a safe first scheduled task?', options: ['Emailing all customers automatically every day', 'Three post ideas every Monday morning', 'Deleting old files every week'], answer: 1, why: 'Start with tasks that only suggest, read or summarise.' },
  ],
};
