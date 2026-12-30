import type { Course } from './types';

// Build a first real web app with Lovable, without writing code. Plans, credits, modes and
// publishing checked in December 2026 against docs.lovable.dev and pricing coverage.
// Security lessons are based on the RLS and exposed-key problems found in many AI-built apps in 2025–2026.
export const course: Course = {
  slug: 'first-app-without-code',
  checked: 'December 2026',
  example: 'Lena, who runs a dog-grooming salon called Happy Paws and wants an online booking request app',
  welcome: 'You have an idea for a simple app: a booking form, a client list, a tracker for your team. Until now that meant hiring a developer. In this course you build it yourself by describing it in plain words to an AI app builder called Lovable. You go from a one-page plan to a working app with a database and a login, check that it is safe, and publish it on the internet. No code to write. One example runs through every lesson: a booking request app for a small dog-grooming salon.',
  before: [
    'A computer with a modern browser (a phone is too small for building)',
    'No coding experience',
    'Lovable\'s free plan is enough to start. A real app usually needs more credits than the free plan gives in a month, so expect to try Pro ($25 a month) for at least one month',
    'An idea for a small app you or your business would actually use',
    'About 2.5 hours of lessons; the building often runs over a few days because of credit limits',
  ],
  lessons: [
    // ---------------------------------------------------------------- 1
    {
      slug: 'what-you-can-build', title: 'What building an app without code means', minutes: 10, free: true,
      goal: 'understand what an AI app builder does, what makes a good first app, and what to avoid',
      blocks: [
        { t: 'story', who: 'The example in this course', text: 'Lena runs Happy Paws, a dog-grooming salon. Customers book by phone and Instagram messages, and she loses track. She wants a simple page where customers request a slot, and a private list where she sees and confirms requests. A developer quoted her €3,000. She will build it herself in this course.' },
        { t: 'p', text: '**Vibe coding** means building software by describing what you want to an AI, which writes the code for you. You look at the result, say what to change, and repeat. **Lovable** is one of the most popular tools for this: you chat on the left, and your app appears on the right.' },
        { t: 'p', text: 'Behind the scenes Lovable writes real code, sets up a **database** (where your app stores information, like a spreadsheet the app can read and write) and handles **logins**. You never have to touch the code, but it exists and belongs to you.' },
        { t: 'h', text: 'Good first apps' },
        { t: 'list', items: [
          'A booking or request form with a private list of requests.',
          'A client or stock list your team can search and update.',
          'A simple internal tool: a checklist, a job tracker, a price calculator.',
          'A landing page that collects sign-ups for a new service.',
        ] },
        { t: 'h', text: 'Not for your first app' },
        { t: 'list', items: [
          'Anything holding health data, ID documents or payment card details.',
          'Apps that move money or must never go down (bookkeeping, medical, safety).',
          'A huge "everything" app. Start with one job done well; add more later.',
        ] },
        { t: 'tip', kind: 'warn', text: 'The AI writes code that works, but it doesn\'t always write code that is safe. Many AI-built apps have leaked their users\' data because nobody checked. Lesson 8 is the most important lesson in this course.' },
        { t: 'check', q: 'Which is the best first app?', options: ['A full online shop with payments, stock and accounting', 'A booking request form with a private list for the owner', 'An app that stores customers\' medical records'], answer: 1, why: 'Start small, useful and low-risk. Payments and sensitive data come later, if ever.' },
        { t: 'task', title: 'Pick your app', text: 'Write one sentence: "An app that lets [who] [do what], so that [why]." Lena: "An app that lets customers request a grooming slot, so that I stop losing bookings in my messages."', done: 'you have one sentence describing your first app.' },
      ],
    },
    // ---------------------------------------------------------------- 2
    {
      slug: 'plan-on-one-page', title: 'Plan your app on one page before you build', minutes: 14,
      goal: 'write a short app brief that saves you credits and gets a good first version',
      blocks: [
        { t: 'p', text: 'Every message to the builder costs **credits** (lesson 3). Vague requests waste them, because the AI guesses and you spend more messages fixing its guesses. Ten minutes of planning saves hours.' },
        { t: 'flow', items: [
          { title: 'Who uses it', text: 'Each type of user: customers, you, your staff.' },
          { title: 'What they do', text: 'The main actions, as short sentences: "A customer fills in a request form."' },
          { title: 'What it stores', text: 'The information to save: name, phone, dog breed, preferred date.' },
          { title: 'Who sees what', text: 'Customers see only the form. Only Lena sees the list of requests.' },
          { title: 'How it looks', text: 'Style, colours, one or two websites you like.' },
        ] },
        { t: 'template', id: 'brief', title: 'Your app brief', fields: [
          { key: 'one', label: 'One-sentence idea', placeholder: 'An app that lets customers request a grooming slot at Happy Paws' },
          { key: 'users', label: 'Who uses it', placeholder: 'Customers (no login), and Lena the owner (logs in)' },
          { key: 'actions', label: 'What they do', placeholder: 'Customers send a request with date and dog details. Lena sees all requests, marks them confirmed or declined.', long: true },
          { key: 'data', label: 'What it stores', placeholder: 'Owner name, phone, email, dog name, breed, size, service, preferred date and time, notes, status' },
          { key: 'access', label: 'Who sees what', placeholder: 'Customers can only send the form and never see other requests. Only Lena can see, edit or delete requests.' },
          { key: 'look', label: 'How it looks', placeholder: 'Friendly and clean, soft green and white, big buttons, works well on phones' },
        ], output: 'I want to build: {one}.\n\nUsers: {users}\n\nWhat they do: {actions}\n\nData to store: {data}\n\nAccess rules: {access}\n\nLook and feel: {look}\n\nStart simple: build only these features first.' },
        { t: 'tip', kind: 'tip', text: 'Write the access rules even if they feel obvious. "Only the owner can see requests" is exactly the instruction that keeps your customers\' data private.' },
        { t: 'check', q: 'Why write the brief before opening Lovable?', options: ['Lovable won\'t start without one', 'Clear instructions get a better first version and use fewer credits', 'It makes the app load faster'], answer: 1, why: 'Every message costs credits. A clear brief means fewer fixes.' },
        { t: 'task', title: 'Write your brief', text: 'Fill in the template for your app and save the result in a note. You will paste it in lesson 4.', done: 'you have a complete brief, including who sees what.' },
      ],
    },
    // ---------------------------------------------------------------- 3
    {
      slug: 'lovable-tour', title: 'Create your Lovable account and learn the three modes', minutes: 12,
      goal: 'sign up, understand credits, and know when to use Chat, Plan and Build mode',
      blocks: [
        { t: 'steps', id: 'signup', title: 'Sign up', items: [
          { id: 'go', text: 'Go to **lovable.dev** and sign up with Google, GitHub or your email.' },
          { id: 'workspace', text: 'Name your workspace (your business name is fine). A workspace holds your projects.' },
          { id: 'skip', text: 'Skip any upgrade screens for now. You can start on the free plan.' },
        ] },
        { t: 'h', text: 'Credits, in plain words' },
        { t: 'p', text: 'Lovable runs on credits. In December 2026 the free plan gave **5 build credits a day, up to 30 a month**; Pro started at **$25 a month for 100 credits** (plus a few daily ones). Bigger changes cost more credits than small ones. Your app also gets small monthly allowances for running its database ("Cloud") and any AI features inside it.' },
        { t: 'tip', kind: 'tip', text: 'Prices and credit rules change often. Check lovable.dev/pricing before you upgrade. Publishing from the Publish button doesn\'t cost credits.' },
        { t: 'h', text: 'The three modes of the chat' },
        { t: 'table', head: ['Mode', 'What it does', 'Use it when'], rows: [
          ['**Chat**', 'Talks about your app without changing it', 'You have a question, want advice, or want to understand an error'],
          ['**Plan**', 'Asks questions and writes a plan you can edit and approve before any code is written', 'Starting a project or a bigger feature'],
          ['**Build**', 'Changes your app and checks the result', 'You know exactly what you want'],
        ] },
        { t: 'h', text: 'A tour of the editor' },
        { t: 'list', items: [
          '**Left: the chat.** Where you type, with the mode switch.',
          '**Right: the preview.** Your app, working. Switch between desktop and phone views.',
          '**Top: History, Publish and Share.** History lets you go back to any earlier version (lesson 5).',
        ] },
        { t: 'check', q: 'You want to ask "why does my form look different on phones?" without changing anything yet. Which mode?', options: ['Build', 'Chat', 'Publish'], answer: 1, why: 'Chat mode answers questions without editing your app, and costs less.' },
        { t: 'task', title: 'Open the editor', text: 'Create your account, then start a new project and switch the chat to Plan mode. Don\'t send anything yet.', done: 'you are in the editor with Plan mode selected.' },
      ],
    },
    // ---------------------------------------------------------------- 4
    {
      slug: 'first-build', title: 'Your first build: from brief to working app', minutes: 16,
      goal: 'turn your brief into a first working version using Plan mode',
      blocks: [
        { t: 'steps', id: 'build', title: 'Build the first version', items: [
          { id: 'paste', text: 'In **Plan** mode, paste your brief from lesson 2 and send it.' },
          { id: 'answer', text: 'Answer Lovable\'s questions. Short answers are fine.', detail: 'If it asks something you don\'t understand, ask back: "Explain that in simple words. What would you recommend for a small business?"' },
          { id: 'read', text: 'Read the plan. Check it includes your access rules (who sees what). If something is missing or extra, say so and it revises the plan.' },
          { id: 'approve', text: 'Approve the plan. Lovable switches to Build mode and starts building.' },
          { id: 'wait', text: 'Wait. The first build can take a few minutes. Watch the preview appear on the right.' },
        ] },
        { t: 'story', who: 'Lena', text: 'Lena pastes her brief. Lovable asks whether customers need an account (no) and whether she wants email notifications (later). The plan has a public request form, an owner dashboard with a login, and a requests table. She adds "status: new, confirmed, declined" to the plan, approves it, and five minutes later has a working first version.' },
        { t: 'h', text: 'Test it like a customer' },
        { t: 'list', items: [
          'Fill in the form with fake details and send it.',
          'Switch the preview to phone size and try again.',
          'Leave a required field empty: does it warn you?',
          'Write down everything that is wrong or ugly. Don\'t fix it yet.',
        ] },
        { t: 'tip', kind: 'warn', text: 'Use fake test data (Test Person, 000 000 000), never real customers\' details, while you build.' },
        { t: 'fix', items: [
          { problem: 'It built something different from what I wanted', fix: 'Don\'t start over. Open History and go back to before the build, then add the missing details to your brief and plan again.' },
          { problem: 'I ran out of credits halfway', fix: 'Free credits refill daily. Come back tomorrow, or upgrade for a month if you want to finish faster.' },
        ] },
        { t: 'task', title: 'Build your first version', text: 'Build your app from your brief and test it as a user on desktop and phone. Make a list of what to change.', done: 'your app works in the preview and you have a list of changes.' },
      ],
    },
    // ---------------------------------------------------------------- 5
    {
      slug: 'change-and-undo', title: 'Change it without breaking it: small steps and undo', minutes: 14,
      goal: 'make changes with focused prompts and visual edits, and go back when something breaks',
      blocks: [
        { t: 'p', text: 'The golden rule: **one change per message**. "Make the button green and add a gallery and fix the date picker" often breaks something. Three separate messages rarely do.' },
        { t: 'compare', bad: 'Make it look better and add more stuff.', good: 'On the request form, make the Send button full width on phones and change its colour to our green #4E9F6B. Don\'t change anything else.', badLabel: 'Vague', goodLabel: 'Focused' },
        { t: 'prompt', title: 'A focused change', text: 'On the [page name], change [exact thing] to [what you want]. Keep everything else the same.' },
        { t: 'h', text: 'Visual edits' },
        { t: 'p', text: 'For small design changes (a colour, a font size, some text), use **visual edits**: select an element in the preview and change it directly, like in a slide editor. It\'s faster than describing it.' },
        { t: 'h', text: 'Version history: your undo button' },
        { t: 'p', text: 'Every change creates a new version automatically. Open **History** at the top to see them all. Select an older version to look at it, and restore it if the newer one is worse. You can bookmark a version that works well, like "form finished".' },
        { t: 'tip', kind: 'win', text: 'Because you can always go back, you can try bold changes. If it gets worse, restore and try a different wording.' },
        { t: 'story', who: 'Lena', text: 'Lena asks for a gallery of past grooming photos on the home page. It squashes the form on phones. She restores the previous version in History and asks again, this time "add the gallery below the form, two photos per row on phones". It works.' },
        { t: 'check', q: 'Your last change broke the form. What\'s the quickest fix?', options: ['Delete the project and start again', 'Restore the previous version in History', 'Write a long message explaining everything again'], answer: 1, why: 'History keeps every version. Restore, then try a clearer instruction.' },
        { t: 'task', title: 'Work through your list', text: 'Fix the most important item on your list from lesson 4 with one clear message. Bookmark the version when you are happy.', done: 'one item is fixed and the version is bookmarked.' },
        { t: 'next', items: ['Fix two more items, one message each.', 'Use a visual edit for one of them.'] },
      ],
    },
    // ---------------------------------------------------------------- 6
    {
      slug: 'store-information', title: 'Save information: your app\'s database', minutes: 14,
      goal: 'understand where your app stores data and view, check and change it',
      blocks: [
        { t: 'p', text: 'When a customer sends the form, the details must be saved somewhere. That place is the **database**. Lovable sets one up for you with its built-in backend, **Lovable Cloud**, which also handles logins, file storage and email.' },
        { t: 'table', head: ['Word', 'Plain meaning'], rows: [
          ['**Database**', 'Where your app keeps its information'],
          ['**Table**', 'One list inside it, like one sheet in a spreadsheet: "requests"'],
          ['**Row**', 'One entry: one booking request'],
          ['**Column**', 'One piece of information: phone number, dog breed'],
          ['**Backend**', 'The behind-the-scenes part of the app that stores data and runs logic'],
        ] },
        { t: 'steps', id: 'db', title: 'Check your data', items: [
          { id: 'send', text: 'Send two test requests through your form.' },
          { id: 'open', text: 'Open the **Cloud** panel in the editor and find your tables.' },
          { id: 'see', text: 'Open the requests table and check both test rows are there with the right details.' },
          { id: 'ask', text: 'If something is missing, ask in Build mode: "Also save the dog\'s size (small, medium, large) with each request."' },
        ] },
        { t: 'tip', kind: 'tip', text: 'Ask the AI to explain: in Chat mode, "Explain in simple words what tables my app has and what each one stores." This is a cheap way to understand your own app.' },
        { t: 'story', who: 'Lena', text: 'Lena realises she needs to know whether the dog is nervous with clippers. She asks Lovable to add a "Notes for the groomer" field to the form and the table, then checks a new test request saves it.' },
        { t: 'check', q: 'In the database, what is one booking request?', options: ['A table', 'A row', 'A column'], answer: 1, why: 'Each request is a row in the requests table; each detail is a column.' },
        { t: 'tip', kind: 'tip', text: 'Use fake names and test phone numbers until your app passes its access tests in lesson 8. AI builders can create tables, pages and rules you didn\'t expect, so real customer data should never be your first test.' },
        { t: 'task', title: 'Find your data', text: 'Send two test entries through your app and find them in the Cloud panel. Add one field you forgot.', done: 'you can see your test data and your new field saves correctly.' },
      ],
    },
    // ---------------------------------------------------------------- 7
    {
      slug: 'add-login', title: 'Add a login so only you see private information', minutes: 14,
      goal: 'add sign-in for the owner and make sure the private pages are really private',
      blocks: [
        { t: 'p', text: 'Your request list contains customers\' names and phone numbers. Only you (and maybe your staff) should see it. That needs two things: a **login** (proving who someone is) and **permissions** (deciding what each person may see and do).' },
        { t: 'prompt', title: 'Add owner login', text: 'Add email and password login for the owner. Only logged-in users with the role "owner" can see the requests dashboard and change request status. Customers never need to log in and can only submit the form. Enforce these rules in the database, not only by hiding pages.', note: 'The last sentence matters. Hiding a page is not the same as protecting the data behind it.' },
        { t: 'h', text: 'Test it properly' },
        { t: 'list', items: [
          'Log out, then type the dashboard address directly in the browser. You should be sent to the login page.',
          'Create a second test account that is not the owner. Log in with it: you must not see any requests.',
          'Log in as the owner: you should see everything.',
        ] },
        { t: 'tip', kind: 'warn', text: 'If the second account can see requests, stop and fix it before you continue. Ask: "A logged-in user who is not the owner can see the requests. Fix the database rules so only the owner can read requests."' },
        { t: 'story', who: 'Lena', text: 'Lena makes herself the owner and adds her colleague Maria as "staff", who can see and confirm requests but not delete them. She tests all three: logged out, Maria, and herself.' },
        { t: 'check', q: 'Why ask Lovable to enforce access "in the database, not only by hiding pages"?', options: ['It looks nicer', 'Someone could still reach hidden data unless the database itself refuses them', 'It costs fewer credits'], answer: 1, why: 'A hidden page can still have open data behind it. Database rules are what actually protect it.' },
        { t: 'tip', kind: 'tip', text: 'I\'ve often seen beginners add a login page and think the data is now private. A login proves who someone is. Database rules decide what they can see. Test as a visitor, a normal user and the owner: if you only test as the owner, you haven\'t tested privacy.' },
        { t: 'task', title: 'Lock the private part', text: 'Add login and roles to your app, then run all three tests: logged out, non-owner account, owner.', done: 'only the right accounts can see private data, and you tested it.' },
      ],
    },
    // ---------------------------------------------------------------- 8
    {
      slug: 'make-it-safe', title: 'Make it safe before anyone uses it', minutes: 16,
      goal: 'run the security checks, fix database rules and keep secret keys out of your app',
      blocks: [
        { t: 'p', text: 'This is the lesson most people skip, and why many AI-built apps have leaked data. The most common problems found in 2025 and 2026 were the same few, over and over:' },
        { t: 'table', head: ['Problem', 'What it means', 'What you do'], rows: [
          ['**Database rules missing**', 'Anyone who knows the address can read or change your tables', 'Make sure every table has row-level security with correct rules'],
          ['**Secret keys in the app**', 'A paid service\'s key (e.g. for AI or payments) is visible to anyone', 'Store keys only as secrets in Cloud, never paste them in the chat'],
          ['**Pages protected, data not**', 'The page is hidden but the data behind it is open', 'Test with a non-owner account (lesson 7)'],
        ] },
        { t: 'p', text: '**Row-level security (RLS)** is the database\'s own bouncer: for every row it checks who is asking and whether they are allowed. Lovable Cloud apps use it, but the rules must be right for your app.' },
        { t: 'steps', id: 'security', title: 'Your safety checklist', items: [
          { id: 'scan', text: 'Open **Security** from the project toolbar (look under **More** if you don\'t see it) and run the checks. Fix everything marked critical or high, one at a time, with Lovable\'s help, and read the warnings too.' },
          { id: 'rls', text: 'Ask in Chat mode: "List every table, whether row-level security is on, and who can read, add, change and delete rows in plain words." Compare with your access rules from lesson 2.' },
          { id: 'keys', text: 'If your app uses a paid service, add its key as a **secret** when Lovable asks, never in a normal chat message.' },
          { id: 'test', text: 'Repeat the three login tests from lesson 7.' },
          { id: 'data', text: 'Collect only what you need. If you don\'t need a home address, don\'t ask for it.' },
        ] },
        { t: 'prompt', title: 'A security review request', text: 'Review this app for security before I publish. Check: every table has row-level security with rules that match these access rules: [paste your access rules]. No secret keys are in the front-end code. Every private page and every database action checks the user\'s role. List problems in plain words, most serious first, then fix them one at a time.' },
        { t: 'tip', kind: 'warn', text: 'Lovable itself says its checks can\'t guarantee security or replace a full review. "No findings" is not a certificate. Don\'t enter real customer data until your login tests pass, and if your app holds sensitive data or many people\'s details, pay a developer for a one-hour security check before launch.' },
        { t: 'tip', kind: 'tip', text: 'Don\'t skip this because the preview looks good. A form can work perfectly and still show private data to the wrong person. Test who can see each record before you publish.' },
        { t: 'tip', kind: 'tip', text: 'In Europe, your app\'s customer data falls under the GDPR. Add a short privacy notice to the form saying what you collect and why, and how people can ask you to delete it.' },
        { t: 'check', q: 'Lovable asks for your payment provider\'s secret key. Where should it go?', options: ['Paste it into the chat so the AI can use it', 'Into the secure secrets field Lovable shows you', 'Into the app\'s text on the home page'], answer: 1, why: 'Secrets go only in the secure secrets field. Anything in chat or the app\'s code can leak.' },
        { t: 'task', title: 'Pass your safety checklist', text: 'Run the checks, fix critical and high findings, get the plain-words list of table rules, and repeat the login tests: logged out you can send a request but see none; as a test user who isn\'t the owner you see no other people\'s requests; as the owner you see all of them.', done: 'no critical findings, every table has rules you understand, and all three login tests pass.' },
      ],
    },
    // ---------------------------------------------------------------- 9
    {
      slug: 'fix-problems', title: 'When something breaks: fix it calmly', minutes: 12,
      goal: 'describe bugs so the AI can fix them, and know when to go back instead',
      blocks: [
        { t: 'p', text: 'Things will break. That\'s normal, also for professional developers. The trick is to describe the problem precisely.' },
        { t: 'flow', items: [
          { title: 'Repeat it', text: 'Make the problem happen again and note the exact steps.' },
          { title: 'Describe it', text: 'What you did, what you expected, what happened instead, and any error message.' },
          { title: 'Ask in Chat first', text: 'Ask for the cause without changing anything. Cheaper, and you learn what\'s wrong.' },
          { title: 'Then fix', text: 'Switch to Build and ask for the fix. Test again.' },
        ] },
        { t: 'prompt', title: 'A good bug report', text: 'Bug: when I [steps], I expect [what should happen], but instead [what happens]. Error message: [paste it, or say none]. It happens on [phone / desktop]. Find the cause first and explain it simply, then fix only that.' },
        { t: 'tip', kind: 'tip', text: 'Screenshots help. Attach one showing the problem with your message.' },
        { t: 'h', text: 'When to stop and go back' },
        { t: 'p', text: 'If three attempts at the same fix fail, stop spending credits. Open History, restore the last version that worked, and describe the change differently or in smaller steps.' },
        { t: 'fix', items: [
          { problem: 'The preview is blank', fix: 'Refresh the preview first. If it stays blank, ask in Chat mode "The preview is blank. What is the error and what caused it?" or restore the previous version.' },
          { problem: 'The fix keeps creating new problems', fix: 'Restore the last good version. Split the change into two smaller requests.' },
          { problem: 'Login works in the preview but not on the published site', fix: 'Ask Lovable to check the published address is allowed in the login settings, then publish again.' },
        ] },
        { t: 'check', q: 'You\'ve asked for the same fix three times and it still fails. What now?', options: ['Ask a fourth time with the same words', 'Restore the last working version and try smaller steps', 'Give up on the app'], answer: 1, why: 'Repeating the same request burns credits. Go back and change your approach.' },
        { t: 'task', title: 'Fix one real issue', text: 'Pick one problem from your list and fix it with a proper bug report: Chat mode first, then Build.', done: 'one bug fixed using the report format.' },
      ],
    },
    // ---------------------------------------------------------------- 10
    {
      slug: 'publish', title: 'Publish your app and put it on your own address', minutes: 14,
      goal: 'publish on a lovable.app address, understand updates, and connect your own domain',
      blocks: [
        { t: 'steps', id: 'publish', title: 'Publish', items: [
          { id: 'scan', text: 'Make sure lesson 8\'s checklist is done.' },
          { id: 'click', text: 'Select **Publish** in the top right of the editor.' },
          { id: 'address', text: 'Choose your lovable.app address, for example happypaws.lovable.app, check the audience is set to **Public**, and publish. If Public isn\'t offered on your plan, you\'ll need Pro to share it with customers.' },
          { id: 'test', text: 'Open the address in a private browser window and on your phone. Send one test request and check it arrives in your dashboard.' },
        ] },
        { t: 'tip', kind: 'warn', text: 'Changes you make after publishing are not live until you publish again. Edit, test in the preview, then select Publish to update.' },
        { t: 'h', text: 'Your own domain (optional)' },
        { t: 'p', text: 'A custom domain like booking.happypaws.com needs a paid plan. You can buy the domain through Lovable, or connect one you already own by adding the DNS records Lovable shows you at your domain company. Publish first: the domain shows nothing until the project is published.' },
        { t: 'path', items: ['Publish', 'Add domain'] },
        { t: 'list', items: [
          'Paid plans also remove the "Edit with Lovable" badge.',
          'Set the page title and description that appear in Google and when you share the link.',
          'Add the link to your Instagram bio, Google Business profile and email signature.',
        ] },
        { t: 'story', who: 'Lena', text: 'Lena publishes at happypaws.lovable.app, tests it on her phone, and puts the link in her Instagram bio. In the first week, nine requests arrive in her dashboard instead of her messages.' },
        { t: 'check', q: 'You changed the form after publishing, but customers still see the old one. Why?', options: ['The internet is slow', 'You need to publish again', 'Lovable deleted your changes'], answer: 1, why: 'Edits stay in the editor until you publish again.' },
        { t: 'task', title: 'Go live', text: 'Publish your app, test it on your phone from the public address, and share the link with one real person.', done: 'your app is live and someone other than you has opened it.' },
      ],
    },
    // ---------------------------------------------------------------- 11
    {
      slug: 'costs-and-next-steps', title: 'Costs, upkeep and what to build next', minutes: 12,
      goal: 'budget your credits, keep the app healthy, and choose your next feature wisely',
      blocks: [
        { t: 'h', text: 'What it really costs' },
        { t: 'table', head: ['Item', 'Typical cost (December 2026)'], rows: [
          ['Building a first small app', 'Often more than the free 30 credits a month; one month of Pro ($25) is usually enough'],
          ['Running the app (Cloud)', 'Small apps usually stay within the monthly Cloud allowance; check usage in the Cloud panel'],
          ['Custom domain', 'Paid plan, plus the yearly cost of the domain from your domain company'],
          ['Developer security check (optional)', 'One or two hours of a freelancer\'s time'],
        ] },
        { t: 'tip', kind: 'tip', text: 'Use Chat mode for questions and planning, and send one focused change per message. Both save credits.' },
        { t: 'h', text: 'Keep it healthy' },
        { t: 'list', items: [
          'Once a month: open the app as a customer and send a test request.',
          'Run the security scan again after any big change.',
          'Lovable keeps automatic backups of your database, but don\'t rely on them alone. Once a week, open each table in the Database view and use **Export CSV**, and keep the files somewhere safe. Try opening one export once, so you know your backup really works.',
          'Optional: connect the project to GitHub so your code is also stored outside Lovable.',
        ] },
        { t: 'h', text: 'Good next features' },
        { t: 'list', items: [
          '**Email notifications:** "Email me when a new request arrives." Lovable can send emails from your own domain.',
          '**Confirmation emails** to customers when you confirm a request.',
          '**A simple calendar view** of confirmed bookings.',
          '**Payments or deposits:** Lovable has built-in Stripe and Paddle options. Do this only after your app has run safely for a while, and test with test payments first.',
        ] },
        { t: 'prompt', title: 'Plan the next feature', text: 'In Plan mode: I want to add [feature]. Ask me any questions, then write a short plan. Keep the existing access rules and tell me if this feature needs any new database rules or secrets.' },
        { t: 'check', q: 'What should you do after every big change?', options: ['Nothing', 'Run the security scan and the login tests again', 'Delete the old versions'], answer: 1, why: 'Big changes can open new gaps. Re-check before customers use the new version.' },
        { t: 'task', title: 'Choose your next feature', text: 'Pick one next feature and get a plan for it in Plan mode. Don\'t build it until your app has been used by real people for a week.', done: 'you have a plan for your next feature and a date to build it.' },
      ],
    },
  ],
  quiz: [
    { q: 'Which is the best first app to build?', options: ['A booking request form with a private list for the owner', 'A small shop that takes card payments, so it pays for itself quickly', 'A client portal where customers upload their ID documents'], answer: 0, why: 'Start small, useful and low-risk. Payments and ID documents come later, if ever.' },
    { q: 'Why write an app brief before you build?', options: ['Lovable won\'t start a project without one', 'The brief becomes the privacy notice for your app', 'Clear instructions give a better first version and waste fewer credits'], answer: 2, why: 'Vague requests make the AI guess, and you pay credits to fix the guesses.' },
    { q: 'You want to ask why your form looks different on phones, without changing anything yet. What do you use?', options: ['Build mode, with "don\'t change anything" at the end', 'Chat mode', 'Restore an earlier version from History first'], answer: 1, why: 'Chat mode discusses your app without editing it.' },
    { q: 'Your last change broke the login. What do you do first?', options: ['Ask Lovable to fix it and describe the bug in detail', 'Start a new project and copy the pages over', 'Restore the previous working version in History, then try the change again in a smaller step'], answer: 2, why: 'Every change is a version. Go back to what worked, then change less at once.' },
    { q: 'A customer can submit the booking form. A logged-in test user who isn\'t the owner can also read every booking. What do you do?', options: ['Stop the launch and fix the database rules so only the owner can read bookings', 'Hide the dashboard link from the menu', 'Add "private" to the dashboard title'], answer: 0, why: 'Hiding a page doesn\'t protect the data behind it. Database rules do.' },
    { q: 'Lovable\'s security check shows no findings. What does that mean?', options: ['Your app is certified safe to collect customer data', 'Good sign, but you still run the login tests, and get a developer check for sensitive data', 'You can turn off the database rules to make the app faster'], answer: 1, why: 'Scans help, but they can\'t guarantee security.' },
    { q: 'You have tested your app only while logged in as the owner. What is still missing?', options: ['Asking Lovable in chat whether the app is safe', 'Testing logged out and as a non-owner user, then checking the database rules', 'Publishing it and waiting to see if anyone complains'], answer: 1, why: 'Only testing with the wrong accounts proves they are kept out.' },
    { q: 'Lovable asks for your payment provider\'s secret key. Where does it go?', options: ['In the secure secrets field Lovable shows you', 'In a chat message, so Lovable can set it up for you', 'In a hidden field on the page, where customers can\'t see it'], answer: 0, why: 'Secrets go only in the secure secrets field. Anything in chat or page code can leak.' },
    { q: 'You changed the form in the editor. Customers still see the old version. Why?', options: ['The database backup hasn\'t run yet', 'Customers\' browsers keep the old page for a week', 'You need to publish the changes'], answer: 2, why: 'Edits stay in the editor until you publish again.' },
  ],
};
