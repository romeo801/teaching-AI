import type { Course } from './types';

// Practical AI safety, privacy and EU rules for small businesses. Checked in December 2026:
// EU AI Act as amended by the Digital Omnibus on AI (Regulation (EU) 2026/1744, in force 27 July 2026),
// Article 50 transparency duties (applying since 2 August 2026), GDPR basics, and the data settings of
// ChatGPT, Claude, Gemini and Copilot. This course explains the rules in plain words; it is not legal advice.
export const course: Course = {
  slug: 'use-ai-safely',
  checked: 'December 2026',
  example: 'Petra, the office manager of Novak & Partners, an eight-person accounting office that wants to use AI without risking client data',
  welcome: 'Your team is already using AI, with or without permission. This course shows you how to do it safely: what never to paste into a chatbot, how to switch off training, which plans keep your data out of AI models, what the GDPR and the EU AI Act actually ask of a small business in 2026, and how to label AI content and chatbots. At the end you will have a one-page AI policy for your team and a simple record of your AI training. Plain words, no legal jargon. This course explains the rules; for decisions about your specific situation, ask a lawyer or your data protection adviser.',
  before: [
    'No legal or technical knowledge needed',
    'A list of the AI tools you and your team use (or think they use)',
    'Access to the settings of the AI tools you use',
    'About 2 hours',
  ],
  lessons: [
    // ---------------------------------------------------------------- 1
    {
      slug: 'real-risks', title: 'The real risks of AI at work, in plain words', minutes: 10, free: true,
      goal: 'know the five risks that actually cause problems for small businesses using AI',
      blocks: [
        { t: 'story', who: 'The example in this course', text: 'Petra manages an eight-person accounting office. She finds out that three colleagues paste client emails into the free ChatGPT, one uses a browser extension nobody checked, and a junior sent a client a tax answer written by AI without checking it. Nobody did anything on purpose. There were simply no rules. Petra has to fix that this month.' },
        { t: 'table', head: ['Risk', 'What it looks like'], rows: [
          ['**Leaking data**', 'Client names, contracts or salaries pasted into a tool that stores them or uses them for training'],
          ['**Wrong answers**', 'A confident but false figure, law or quote sent to a client or published'],
          ['**Shadow AI**', 'Staff using tools the company doesn\'t know about, on personal accounts'],
          ['**Breaking rules**', 'GDPR problems, missing AI labels, or using AI in ways the EU AI Act bans'],
          ['**Copyright and reputation**', 'Images or texts that copy others\' work, or customers who feel tricked'],
        ] },
        { t: 'p', text: 'The good news: almost all of these are prevented by a few habits, the right plan for your tools, and a one-page policy. That\'s what this course builds.' },
        { t: 'tip', kind: 'tip', text: 'Banning AI rarely works: people keep using it on their phones, where you can\'t see or guide them. A clear "yes, like this" works better than "no".' },
        { t: 'check', q: 'A colleague pastes a client\'s full contract into a free chatbot to summarise it. Which risk is this mainly?', options: ['Wrong answers', 'Leaking data', 'Copyright'], answer: 1, why: 'The client\'s data leaves your control and, on many free plans, may be used for training.' },
        { t: 'task', title: 'List your AI tools', text: 'Write down every AI tool used in your business, including features inside other apps (AI in your email, phone, design or accounting software). Ask your team. Note who uses each one and for what.', done: 'you have a list of tools, users and uses. You will need it in lesson 8.' },
      ],
    },
    // ---------------------------------------------------------------- 2
    {
      slug: 'never-paste', title: 'What never goes into a chatbot', minutes: 12,
      goal: 'sort information into green, amber and red, and remove personal data before using AI',
      blocks: [
        { t: 'p', text: 'The simplest rule that prevents most problems: **sort before you paste**.' },
        { t: 'table', head: ['Colour', 'Examples', 'Rule'], rows: [
          ['**Green**', 'Public information, your own marketing text, general questions, your price list', 'Fine in any approved tool'],
          ['**Amber**', 'Internal documents, client emails, contracts, figures, staff matters', 'Only in an approved business tool, with names and details removed where possible'],
          ['**Red**', 'Passwords, card and bank numbers, ID numbers, health data, criminal records, anything under a confidentiality agreement', 'Never, in any chatbot'],
        ] },
        { t: 'h', text: 'Remove personal details first' },
        { t: 'p', text: 'Most tasks work just as well without names. Replace them with placeholders before pasting, then put the real details back in the final text.' },
        { t: 'compare', bad: 'Write a reply to Jana Horvat (jana.horvat@email.com, client ID 4471) about her overdue tax return and her husband\'s illness.', good: 'Write a reply to a client about her overdue tax return. She has had a difficult family situation. Kind, clear, offer a new deadline.', badLabel: 'Personal data included', goodLabel: 'Details removed' },
        { t: 'prompt', title: 'Ask the AI to help you anonymise', text: 'I will paste a text. Before doing anything else, list every name, email, phone number, address, ID number and other personal detail you find, so I can remove them. Don\'t repeat the details in your answer, just describe where they are.', note: 'Only use this in an approved business tool, because the text is still pasted once.' },
        { t: 'tip', kind: 'warn', text: 'Screenshots and uploaded files count too. A screenshot of your inbox contains every name and subject line visible in it.' },
        { t: 'check', q: 'Which is red, never to paste?', options: ['Your public price list', 'A client\'s bank account number', 'A draft blog post'], answer: 1, why: 'Bank, card and ID numbers are never needed by a chatbot.' },
        { t: 'task', title: 'Make your colour list', text: 'Write your own green, amber and red examples for the kinds of information your business handles. Keep it to one short list.', done: 'you have a colour list specific to your business.' },
      ],
    },
    // ---------------------------------------------------------------- 3
    {
      slug: 'tool-settings', title: 'Switch off training and choose the right plan', minutes: 14,
      goal: 'change the data settings in your AI tools and know which plans keep your data out of training',
      blocks: [
        { t: 'p', text: 'Some AI tools can use your conversations to **train** future models, depending on the tool, your plan and the choices in your account. Training doesn\'t mean other users read your chats, but your content may become part of how the AI learns, and it\'s stored by the provider. Don\'t guess: check the setting in each account your team uses.' },
        { t: 'table', head: ['Tool', 'Where to switch off training (personal plans)', 'Business plans'], rows: [
          ['**ChatGPT**', 'Settings › Data controls › Improve the model for everyone: off', 'Business and Enterprise: not used for training by default'],
          ['**Claude**', 'Settings › Privacy › the option to help improve Claude. Training depends on this choice; files from connected apps aren\'t used for training, but anything you paste into the chat follows your choice', 'Team and Enterprise: not used for training by default'],
          ['**Gemini**', 'Gemini Apps Activity (or "Keep activity") settings: off', 'Check your exact Google Workspace edition and Google\'s current Workspace data protection terms'],
          ['**Microsoft Copilot**', 'Privacy settings in the Copilot app (model training options)', 'Microsoft 365 Copilot with a work account: prompts and work files aren\'t used to train the models. This doesn\'t cover every free Copilot app'],
        ] },
        { t: 'tip', kind: 'tip', text: 'Menus change often. If you can\'t find the setting, search the tool\'s help center for "data controls" or "model training". Check again every few months.' },
        { t: 'tip', kind: 'warn', text: 'Giving thumbs up or down on an answer can send that conversation to the provider as feedback, which may be used even if training is off. Don\'t rate chats with client information.' },
        { t: 'h', text: 'Personal accounts vs a business plan' },
        { t: 'list', items: [
          '**Personal accounts** (even paid ones) belong to the employee. When they leave, the chats leave with them, and you can\'t control settings.',
          '**Business plans** (ChatGPT Business, Claude Team, Gemini in Workspace, Microsoft 365 Copilot) give you an admin, central settings, no training by default and a contract with data protection terms.',
          'For a small team that handles client data, a business plan is usually worth it. It costs roughly the price of a personal plan per person.',
        ] },
        { t: 'story', who: 'Petra', text: 'Petra moves the team from personal free accounts to one business plan. She sets it up as the only approved chatbot for amber information, and asks everyone to switch off training on any personal accounts they keep for private use.' },
        { t: 'task', title: 'Check your settings', text: 'In every AI tool on your list, find the training setting and decide on/off. Note which tools are on business plans and which on personal accounts.', done: 'every tool on your list has a checked setting and a plan type.' },
      ],
    },
    // ---------------------------------------------------------------- 4
    {
      slug: 'gdpr-basics', title: 'GDPR and AI: what a small business must do', minutes: 15,
      goal: 'apply the GDPR basics to your AI use without becoming a lawyer',
      blocks: [
        { t: 'p', text: 'The **GDPR** is the EU law on personal data: any information about an identifiable person, like a name, email, phone number, IP address or photo. It applies when you use AI on such data, just as it does for email or spreadsheets.' },
        { t: 'h', text: 'Five GDPR questions to ask before using AI on personal data' },
        { t: 'list', ordered: true, items: [
          '**Do I need personal data for this at all?** If not, remove it (lesson 2). This alone avoids most problems.',
          '**Is the tool approved and covered by a contract?** The provider handles data for you, so you need a data processing agreement (DPA). Business plans include one; free personal accounts usually don\'t.',
          '**Where does the data go?** Many AI providers are in the US. Business plans usually cover transfers with EU-approved safeguards; check the provider\'s privacy and data residency information.',
          '**Did I tell people?** Your privacy notice should mention that you use service providers, including AI tools, for the purposes you use them for.',
          '**Is a computer making an important decision about someone on its own?** The GDPR gives people rights when decisions with legal or similarly serious effects are fully automated. Keep a human making those decisions.',
        ] },
        { t: 'tip', kind: 'warn', text: 'Never use AI alone to decide who gets hired, fired, a loan, a contract or a price for a specific person. Use it to help prepare, and let a person decide and be able to explain why.' },
        { t: 'h', text: 'Special data needs extra care' },
        { t: 'p', text: 'Health, religion, ethnic origin, sexual orientation, political opinions, trade union membership, biometric and genetic data are "special category" data. Keep them out of general AI tools unless you have specific legal advice and a proper setup.' },
        { t: 'story', who: 'Petra', text: 'Petra checks that the business plan includes a data processing agreement, adds one line about AI service providers to the office\'s privacy notice, and agrees with the partners that AI never decides anything about a client on its own.' },
        { t: 'check', q: 'You want to use AI to shortlist job applicants. What does the GDPR mean for you?', options: ['Let the AI pick and reject automatically', 'Use it only to help, with a person reviewing every decision', 'GDPR doesn\'t apply to CVs'], answer: 1, why: 'CVs are personal data and hiring decisions have serious effects. Keep a human deciding.' },
        { t: 'task', title: 'Run the five questions', text: 'Pick the AI use in your business that involves the most personal data and answer the five questions for it. Note anything you need to fix.', done: 'you have answers and a short fix list for your riskiest AI use.' },
      ],
    },
    // ---------------------------------------------------------------- 5
    {
      slug: 'eu-ai-act', title: 'The EU AI Act for small businesses, in 2026', minutes: 15,
      goal: 'know which parts of the AI Act apply to a business that uses AI, and which don\'t',
      blocks: [
        { t: 'p', text: 'The **EU AI Act** is the EU law on artificial intelligence. Most of it is aimed at companies that build AI systems, especially "high-risk" ones. If you **use** AI tools in your business, you are a **deployer**, and only a few parts apply to you.' },
        { t: 'table', head: ['Part', 'What it means for a business that uses AI', 'Since'], rows: [
          ['**Banned practices**', 'Don\'t use AI for things the Act forbids, such as recognising employees\' emotions at work, social scoring or manipulative techniques that cause harm', '2 February 2025'],
          ['**AI literacy (Article 4)**', 'Take measures to support the AI skills of staff who use AI on your behalf', '2 February 2025; changed in July 2026'],
          ['**Transparency (Article 50)**', 'Tell people when they talk to an AI, and label deepfakes and certain AI texts (lesson 6)', '2 August 2026'],
          ['**High-risk AI**', 'Strict rules for AI in areas like hiring, credit, education and essential services. The main deadlines were moved to December 2027 and later', 'Mostly from December 2027'],
        ] },
        { t: 'h', text: 'AI literacy after the 2026 changes' },
        { t: 'p', text: 'In July 2026 the EU changed Article 4 with the "Digital Omnibus on AI" (Regulation (EU) 2026/1744). Companies no longer have to guarantee a "sufficient level" of AI literacy for each person, but they must still **take measures to support** their staff\'s AI skills. There is no exam, certificate or fixed number of hours. National authorities can supervise it from August 2026.' },
        { t: 'list', items: [
          'A short training or course for people who use AI. This course can be one of your measures, but it doesn\'t prove compliance on its own: what you do should fit your staff, their tools and the risks.',
          'A clear AI policy (lesson 8).',
          'A simple record of who was trained and when (lesson 9).',
          'More depth for people who use AI for riskier tasks.',
        ] },
        { t: 'tip', kind: 'tip', text: 'Using AI for hiring decisions, credit decisions or employee evaluation can fall under "high-risk" rules. If you do any of these with AI, get specific advice before the 2027 deadlines.' },
        { t: 'check', q: 'Which AI Act duty applies to almost every business that uses AI tools?', options: ['Registering every chatbot with the EU', 'Taking measures to support staff AI literacy', 'Getting an AI certificate for each employee'], answer: 1, why: 'Article 4 applies to deployers; it asks for measures, not certificates or registration.' },
        { t: 'task', title: 'Check for banned and high-risk uses', text: 'Go through your list of AI uses. Mark any that touch hiring, employee monitoring, credit or emotion recognition. If there are any, note them for advice.', done: 'you know whether any of your AI uses need a closer legal look.' },
      ],
    },
    // ---------------------------------------------------------------- 6
    {
      slug: 'label-ai', title: 'Labelling AI: chatbots, images and texts', minutes: 13,
      goal: 'know when you must tell people that something is AI, and how to do it simply',
      blocks: [
        { t: 'p', text: 'Since **2 August 2026**, Article 50 of the AI Act asks for transparency in a few situations. For a business that uses AI, these are the ones that matter:' },
        { t: 'table', head: ['Situation', 'What to do'], rows: [
          ['A **chatbot or voice assistant** on your website, WhatsApp or phone line', 'Make clear people are talking to an AI, unless it\'s obvious. Most chatbot tools have a setting for this; check it\'s switched on and visible'],
          ['A **deepfake**: realistic AI image, audio or video of a real person, place or event that could be mistaken for real', 'Say clearly that it is AI-generated or manipulated'],
          ['**AI-written text published to inform the public about matters of public interest**', 'Say it was AI-generated, unless a person reviewed it and takes editorial responsibility'],
        ] },
        { t: 'p', text: 'Normal business content, like a product description you wrote with AI help and checked yourself, generally doesn\'t need a label under the Act. Many businesses still choose to be open about AI where customers would care, because trust matters more than the minimum.' },
        { t: 'prompt', title: 'Simple chatbot notice', text: 'Hi! I\'m the [business name] virtual assistant, an AI. I can answer questions about [topics]. For anything else, or to talk to a person, [how to reach a human].' },
        { t: 'h', text: 'Platform rules too' },
        { t: 'p', text: 'Social networks have their own AI-label rules, often stricter than the law: Instagram, Facebook, TikTok and YouTube ask you to label realistic AI-generated or altered content, and some add labels automatically. Follow the platform\'s rules when you post.' },
        { t: 'tip', kind: 'warn', text: 'Never create realistic AI images or voices of real people (customers, staff, celebrities) without their permission, even with a label.' },
        { t: 'story', who: 'Petra', text: 'The office\'s website chatbot didn\'t say it was AI. Petra turns on the tool\'s AI notice, adds "You\'re chatting with our AI assistant. Ask for a colleague any time" to its first message, and adds a "talk to a person" button.' },
        { t: 'check', q: 'Your website chatbot answers customer questions. What must you do?', options: ['Nothing', 'Make clear to people that they are talking to an AI', 'Register it with the government'], answer: 1, why: 'Article 50 asks that people know they\'re interacting with an AI, unless it\'s obvious.' },
        { t: 'task', title: 'Check your AI touchpoints', text: 'List every place a customer might meet AI from your business (chatbot, emails, images, phone). Add a clear notice where it\'s needed.', done: 'every customer-facing AI is clearly labelled where required.' },
      ],
    },
    // ---------------------------------------------------------------- 7
    {
      slug: 'check-before-you-send', title: 'Check before you send: accuracy, bias and copyright', minutes: 12,
      goal: 'use a short checklist so AI mistakes never reach a client',
      blocks: [
        { t: 'p', text: 'AI can be wrong while sounding certain. Your business is responsible for what you send, whoever wrote it. A two-minute check prevents most problems.' },
        { t: 'flow', items: [
          { title: 'Facts', text: 'Check numbers, dates, laws, names and quotes against a real source.' },
          { title: 'Fit', text: 'Is it right for this client and situation? AI doesn\'t know the details you didn\'t give it.' },
          { title: 'Fairness', text: 'Does it make assumptions about people based on gender, age, origin or similar? Rewrite if so.' },
          { title: 'Fingerprint', text: 'Would you sign it? If not, edit until you would.' },
        ] },
        { t: 'h', text: 'Copyright in plain words' },
        { t: 'list', items: [
          'Don\'t ask AI to copy or closely imitate a specific artist, photographer, brand or copyrighted character.',
          'Don\'t paste other people\'s paid content (reports, courses, books) to rewrite as your own.',
          'Check the AI tool\'s terms on commercial use of what it creates, especially for logos and ads.',
          'In many countries, purely AI-generated content may not be protected by copyright, so others could reuse it. Add your own creative work to anything important.',
        ] },
        { t: 'tip', kind: 'tip', text: 'For important documents, ask the AI to list its uncertainties: "Which parts of your answer are you least sure about, and what should I check?"' },
        { t: 'check', q: 'AI drafts a client letter quoting a tax deadline. What do you do?', options: ['Send it, AI knows the rules', 'Check the deadline on the official source before sending', 'Remove the date and hope'], answer: 1, why: 'Laws and deadlines must always be checked at the source.' },
        { t: 'task', title: 'Make your check a habit', text: 'Print or save the four-step check (facts, fit, fairness, fingerprint) next to your screen. Use it on the next three AI drafts you send.', done: 'you have used the check on three real drafts.' },
      ],
    },
    // ---------------------------------------------------------------- 8
    {
      slug: 'ai-policy', title: 'Write your one-page AI policy', minutes: 15,
      goal: 'create a short, clear AI policy your team will actually read',
      blocks: [
        { t: 'p', text: 'An AI policy doesn\'t need to be long. One page that people read beats twenty pages nobody opens. It turns everything in this course into clear rules.' },
        { t: 'template', id: 'policy', title: 'Your AI policy', fields: [
          { key: 'biz', label: 'Business name', placeholder: 'Novak & Partners' },
          { key: 'tools', label: 'Approved AI tools', placeholder: 'ChatGPT Business (company account), Microsoft Copilot in our Microsoft 365', long: true },
          { key: 'notallowed', label: 'Not allowed', placeholder: 'Personal AI accounts or browser extensions for any client information' },
          { key: 'red', label: 'Never paste (red)', placeholder: 'Passwords, bank and card numbers, ID numbers, health data, anything under an NDA' },
          { key: 'amber', label: 'Only in approved tools, details removed (amber)', placeholder: 'Client emails, contracts, figures, staff matters' },
          { key: 'decide', label: 'Decisions AI never makes alone', placeholder: 'Anything about hiring, pay, a client\'s tax position or fees' },
          { key: 'contact', label: 'Who to ask', placeholder: 'Petra (office manager)' },
        ], output: 'AI POLICY – {biz}\n\n1. Approved tools: {tools}. Use only these for work.\n2. Not allowed: {notallowed}.\n3. Never paste: {red}.\n4. Only in approved tools, with names and details removed where possible: {amber}.\n5. Always check facts, figures, laws and names before anything leaves the office. You are responsible for what you send.\n6. AI never decides alone about: {decide}. A person decides and can explain why.\n7. Tell customers when they talk to an AI, and label realistic AI images, audio or video of people or events.\n8. Keep training switched off where possible, and don\'t rate chats that contain client information.\n9. New AI tools or features: ask first.\n10. Questions or mistakes (e.g. something pasted by accident): tell {contact} straight away. Reporting mistakes is always the right move.' },
        { t: 'tip', kind: 'win', text: 'Rule 10 matters most. If people fear blame, they hide mistakes. If reporting is welcome, you can fix problems fast.' },
        { t: 'story', who: 'Petra', text: 'Petra fills in the template, reads it aloud at the Monday meeting, answers questions for ten minutes, and pins it in the team chat. Two colleagues immediately ask whether a tool they use is allowed: exactly the conversation she wanted.' },
        { t: 'tip', kind: 'tip', text: 'Don\'t write a policy that just says "use AI safely". Name the tools your team may use, what information is allowed in each, and who approves a new tool. Look at the list again whenever a provider changes its terms.' },
        { t: 'task', title: 'Write and share your policy', text: 'Fill in the template, adjust it to your business, and share it with your team. Ask each person to reply "read".', done: 'your team has the policy and has confirmed reading it.' },
      ],
    },
    // ---------------------------------------------------------------- 9
    {
      slug: 'training-record', title: 'Train your team and keep a simple record', minutes: 12,
      goal: 'organise short AI training and record it, as a practical answer to the AI literacy duty',
      blocks: [
        { t: 'p', text: 'The AI Act asks you to take measures to support your staff\'s AI literacy. In practice, for a small business, that means: give people basic training that fits their role, and be able to show what you did.' },
        { t: 'h', text: 'A simple training plan' },
        { t: 'table', head: ['Who', 'What they need'], rows: [
          ['**Everyone who uses AI**', 'Your AI policy, the colour list, checking answers, data settings (this course covers it)'],
          ['**People who use AI with client or staff data**', 'GDPR basics, anonymising, approved tools only'],
          ['**People who set up chatbots or AI content for customers**', 'Labelling rules, platform rules, testing what the chatbot says'],
          ['**Managers**', 'Which uses are high-risk or banned, and when to get advice'],
        ] },
        { t: 'h', text: 'Keep a record' },
        { t: 'template', id: 'record', title: 'AI training record (one line per person)', fields: [
          { key: 'name', label: 'Name', placeholder: 'Marko K.' },
          { key: 'role', label: 'Role and AI use', placeholder: 'Accountant, uses ChatGPT Business for client emails' },
          { key: 'training', label: 'Training done', placeholder: 'AI policy briefing + "Use AI safely" course' },
          { key: 'date', label: 'Date', placeholder: '15 January 2027' },
          { key: 'next', label: 'Next review', placeholder: 'January 2028 or when tools change' },
        ], output: '{name} | {role} | {training} | {date} | Next review: {next}' },
        { t: 'tip', kind: 'tip', text: 'Keep the records in a simple spreadsheet. Review once a year, and whenever you add a new AI tool or a new use.' },
        { t: 'check', q: 'What does the AI literacy duty require after the 2026 changes?', options: ['A certificate for every employee', 'Measures to support staff AI skills, with no fixed level to guarantee', 'Nothing, it was removed'], answer: 1, why: 'The duty remains but was softened: take measures, no guaranteed level, no certificate required.' },
        { t: 'task', title: 'Start your record', text: 'Create a spreadsheet with one line per person who uses AI, and fill in what training they have had.', done: 'you have a training record with every AI user listed.' },
      ],
    },
    // ---------------------------------------------------------------- 10
    {
      slug: 'when-things-go-wrong', title: 'When something goes wrong: a calm plan', minutes: 10,
      goal: 'know exactly what to do if data is pasted by mistake or AI content causes a problem',
      blocks: [
        { t: 'flow', items: [
          { title: 'Stop', text: 'Stop using the chat or tool for that task.' },
          { title: 'Tell', text: 'Tell the person named in your policy straight away, with what, where and when.' },
          { title: 'Record', text: 'Write down what was shared, which tool and account, its settings, and the time. Take a screenshot if you can.' },
          { title: 'Assess', text: 'Was personal data involved? Could it harm someone? Does it need reporting? Decide with your data protection adviser.' },
          { title: 'Remove', text: 'Then delete the conversation or file in the tool, and take down anything published.' },
          { title: 'Learn', text: 'What rule or setting would have prevented it? Update the policy or training.' },
        ] },
        { t: 'tip', kind: 'warn', text: 'Under the GDPR, a personal data breach must be reported to your data protection authority within 72 hours of becoming aware of it, unless it\'s unlikely to put people at risk. If the risk to people is high, you tell them too, without undue delay. Pasting data into a tool isn\'t automatically a reportable breach, so assess it, with advice if needed.' },
        { t: 'h', text: 'Common situations' },
        { t: 'fix', items: [
          { problem: 'Someone pasted client data into a personal free account', fix: 'Record what was pasted, the account and its training setting first. Assess with your adviser whether it counts as a breach, then delete the chat.' },
          { problem: 'AI content with a wrong fact was sent to a client', fix: 'Correct it quickly and honestly. Then add a check step for that kind of document.' },
          { problem: 'A customer complains a chatbot gave wrong information', fix: 'Apologise, give the correct information, and check and correct the chatbot\'s instructions or sources.' },
        ] },
        { t: 'story', who: 'Petra', text: 'A month after the policy, a colleague tells Petra he pasted a payslip into ChatGPT by mistake. Because the policy says reporting is welcome, he tells her within ten minutes. They note what was pasted and when, confirm it was the business account with no training, decide with their adviser that it doesn\'t need reporting, then delete the chat and remind the team about the colour list.' },
        { t: 'tip', kind: 'tip', text: 'If someone pastes a client file into the wrong tool, the worst reaction is one that makes them hide it next time. Make reporting normal and quick: it gives you time to contain the problem and decide whether it must be reported.' },
        { t: 'task', title: 'Add your contacts', text: 'Write down who handles AI incidents in your business, your data protection adviser (if any) and your national data protection authority\'s website.', done: 'everyone knows who to tell and you know where to report if needed.' },
      ],
    },
  ],
  quiz: [
    { q: 'A colleague wants to check an invoice by pasting it into a chatbot. It shows the client\'s IBAN. What should they do?', options: ['Never paste the IBAN; remove it, or check the invoice without AI', 'Paste it into the company\'s business plan, which doesn\'t train on data', 'Paste it into a temporary chat so it isn\'t saved'], answer: 0, why: 'Bank, card and ID numbers are red in every tool, even on a business plan.' },
    { q: 'What is the safest way to use AI on a client email?', options: ['Use your personal account with training switched off', 'Use any tool, then delete the chat afterwards', 'Use an approved business tool and remove names and details where possible'], answer: 2, why: 'Approved tools plus removing details protects the client.' },
    { q: 'Your team uses Claude on personal accounts. What do you check first?', options: ['Nothing: no personal Claude account is ever used for training', 'Each person\'s data-use choice in Claude\'s privacy settings', 'Whether Claude has a business version, and nothing else'], answer: 1, why: 'On personal accounts, training depends on each user\'s choice. Check every account.' },
    { q: 'You use AI to shortlist job applicants. Under the GDPR, what must stay in place?', options: ['The AI decides, as long as it gives a reason for each applicant', 'Applicants are told AI was used; then the AI can decide', 'A person makes the decision and can explain it'], answer: 2, why: 'Keep people deciding on matters with serious effects on others.' },
    { q: 'What does Article 4 of the AI Act ask of your business after July 2026?', options: ['Take measures to support staff AI literacy, fitted to their role and risk', 'Every employee needs an official AI certificate', 'One course for everyone proves you comply'], answer: 0, why: 'Take real measures. No certificate is required, and a course is one measure, not proof.' },
    { q: 'Your website chatbot answers customer questions. What must you do?', options: ['Label every text your business writes with AI help', 'Make clear to people that they\'re talking to an AI, unless it\'s obvious', 'Register the chatbot with your data protection authority'], answer: 1, why: 'Article 50 asks that people know they\'re interacting with AI. Normal, reviewed business texts don\'t need a label.' },
    { q: 'Which AI use is banned in the EU?', options: ['Summarising staff meeting notes', 'Recognising employees\' emotions at work from a webcam', 'Drafting job adverts'], answer: 1, why: 'Emotion recognition in the workplace is a banned practice, with narrow exceptions.' },
    { q: 'A colleague pasted a customer\'s personal data into a personal chatbot account by mistake. What do you do first?', options: ['Tell the responsible person and record what was shared, where and when, then assess and delete', 'Delete the chat at once so there\'s nothing to report', 'Report it to the authority within the hour, whatever the risk'], answer: 0, why: 'Keep the facts before deleting, so you can judge the risk and whether it must be reported.' },
    { q: 'When must a personal data breach be reported to the authority?', options: ['Always, within 24 hours', 'Only if a customer complains', 'Within 72 hours of becoming aware, unless it\'s unlikely to put people at risk'], answer: 2, why: 'The 72-hour rule has a risk test. High risk also means telling the people affected.' },
  ],
};
