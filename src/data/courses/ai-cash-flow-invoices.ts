import type { Course } from './types';

// Small-business money with AI: cash flow and overdue invoices. Checked 30 December 2026: EU Late Payment
// Directive 2011/7/EU as summarised by the European Commission and Your Europe Business (statutory interest
// = ECB reference rate + at least 8 points; at least EUR 40 compensation per late B2B invoice; 60-day limit
// between businesses unless agreed and not grossly unfair). Not accounting, tax or legal advice.
export const course: Course = {
  slug: 'ai-cash-flow-invoices',
  checked: 'December 2026',
  example: 'Sofia, who runs a three-person graphic design studio and keeps running short of money even in busy months',
  welcome: "Plenty of profitable small businesses still run out of cash, because money comes in later than it goes out. In this course you use a spreadsheet and AI to see your money clearly: a cleaned month of income and costs, simple categories, the difference between profit and cash, a three-month cash-flow view with your assumptions written down, a list of overdue invoices sorted by age, polite reminders ready to send, and a monthly checklist to share with your accountant. No accounting background needed. AI does the sorting and drafting; you and your accountant make the decisions.",
  before: [
    "Last month\u2019s bank statement export (CSV or Excel) and your list of sent invoices",
    "Excel or Google Sheets, basic use is enough",
    "ChatGPT or Claude, free plan is enough",
    "Your accountant\u2019s contact, if you have one (the course ends with a checklist for them)",
    "About 2.5 hours",
  ],
  lessons: [
    // ---------------------------------------------------------------- 1
    {
      slug: 'safe-exports', title: 'Choose safe exports and remove personal data', minutes: 14, free: true,
      goal: "have last month\u2019s bank and invoice data in a spreadsheet, safe to work on with AI",
      blocks: [
        { t: 'story', who: 'Sofia', text: "Sofia\u2019s studio had its best quarter ever on paper. Yet in March she had to delay her own salary, because three big clients paid 70 days late while rent, software and freelancers were due on the 1st. She has never looked at her numbers beyond the bank balance." },
        { t: 'steps', id: 'export', title: 'Get your data', items: [
          { id: 'bank', text: "Download last month\u2019s bank transactions as CSV or Excel from your online banking." },
          { id: 'invoices', text: "Export your sent invoices (from your invoicing tool or your own list): number, client, date, due date, amount, paid or not." },
          { id: 'copy', text: "Save a copy of the originals and work only on the copy." },
        ] },
        { t: 'h', text: 'What stays out of AI' },
        { t: 'table', head: ['Remove or replace', 'Why'], rows: [
          ['Your bank account numbers (IBAN) and card numbers', 'Never needed, and dangerous if leaked'],
          ['Clients\u2019 and suppliers\u2019 bank details', 'Same'],
          ['Private individuals\u2019 names', 'Replace with “Client A”, “Client B”'],
          ['Salary lines for named staff', 'Group as “Salaries” or leave out'],
        ] },
        { t: 'prompt', title: 'Get help preparing the file, without sharing it', text: "My bank export has these columns: [column names only]. I want to delete the account number columns, replace client names with codes (Client A, B, C) using a separate key sheet that stays only on my computer, and keep date, description, amount and balance. Give me step-by-step instructions for [Excel / Google Sheets]. Don\u2019t ask me to paste the data." },
        { t: 'tip', kind: 'warn', text: "Even with names removed, use an AI account where you\u2019ve switched off training on your chats, and never paste whole bank statements into a free tool you haven\u2019t checked. When in doubt, ask the AI for formulas and keep the data in your spreadsheet." },
        { t: 'check', q: "Which column should Sofia delete before using AI on her bank export?", options: ['Date', 'Account number', 'Amount'], answer: 1, why: "Bank and card numbers are never needed for analysis." },
        { t: 'task', title: 'Prepare your safe copy', text: "Download last month\u2019s bank and invoice data, make a working copy, remove account numbers, and replace names with codes.", done: "you have one working spreadsheet with no account numbers or private names." },
      ],
    },
    // ---------------------------------------------------------------- 2
    {
      slug: 'profit-vs-cash', title: 'Revenue, costs, profit and cash, in plain words', minutes: 12,
      goal: "explain why a profitable month can still leave you short of cash",
      blocks: [
        { t: 'table', head: ['Word', 'Plain meaning', 'Sofia\u2019s March'], rows: [
          ['**Revenue**', 'What you invoiced', '€18,000 invoiced'],
          ['**Costs**', 'What the business spent to run', '€12,500'],
          ['**Profit**', 'Revenue minus costs', '€5,500 on paper'],
          ['**Cash in**', 'Money that actually arrived in the bank', '€9,000 (clients pay late)'],
          ['**Cash out**', 'Money that actually left the bank', '€12,500'],
          ['**Cash flow**', 'Cash in minus cash out', '\u2212€3,500 this month'],
        ] },
        { t: 'p', text: "Profit is a promise; cash is what pays rent. A business can be profitable and still run out of money if clients pay late, a big bill comes all at once, or tax is due." },
        { t: 'prompt', title: 'Explain it with your own situation', text: "Explain in plain words, with a short example, the difference between profit and cash flow for a small service business like mine: [one line about your business, how clients pay, your big regular costs]. Then list the three most common reasons a business like mine runs short of cash. No jargon." },
        { t: 'check', q: "Sofia invoiced €18,000 and spent €12,500, but only €9,000 arrived. Why was she short?", options: ['She wasn\u2019t profitable', 'Clients paid late, so cash in was lower than cash out', 'Her costs were too high'], answer: 1, why: "On paper she made a profit; in the bank, money went out faster than it came in." },
        { t: 'task', title: 'Your own March', text: "Fill in the table for your last month: invoiced, costs, profit, cash in, cash out, cash flow. Rough numbers are fine for now.", done: "you have last month\u2019s six numbers written down." },
      ],
    },
    // ---------------------------------------------------------------- 3
    {
      slug: 'clean-a-month', title: 'Clean a month of income and expense data', minutes: 16,
      goal: "turn your bank export into a clean table of income and costs",
      blocks: [
        { t: 'p', text: "Bank exports are messy: codes, split payments, transfers between your own accounts. Clean them once and the rest gets easy." },
        { t: 'steps', id: 'clean', title: 'Cleaning steps', items: [
          { id: 'columns', text: "Keep: date, description, amount. Add columns: In or Out, Category (lesson 4), Note." },
          { id: 'transfers', text: "Mark transfers between your own accounts so they don\u2019t count as income or cost." },
          { id: 'split', text: "Mark refunds and reversed payments." },
          { id: 'check', text: "Check: the total of all rows should equal the change in your bank balance over the month." },
        ] },
        { t: 'prompt', title: 'Get the formulas', text: "My spreadsheet has columns: Date (A), Description (B), Amount (C, negative for money out). Give me formulas for [Excel / Google Sheets] to: 1) fill column D with “In” or “Out”, 2) total money in and money out for the month, 3) flag rows where the description contains “transfer” or my other account code [code] so I can check them. Explain each formula in one line." },
        { t: 'tip', kind: 'tip', text: "The balance check is your safety net. If your totals don\u2019t match the change in your bank balance, something is double-counted or missing. Find it before going further." },
        { t: 'fix', items: [
          { problem: "Amounts show as text and won\u2019t add up", fix: "The export may use a comma for decimals. Use Data › Split text to columns or Find and replace to fix the separator, or ask the AI for the right formula for your format." },
          { problem: "My totals don\u2019t match the bank balance", fix: "Look for duplicated rows, a missing first or last day, or transfers counted twice." },
        ] },
        { t: 'check', q: "Sofia moved €2,000 from her savings account to her business account. How should it count?", options: ['As income', 'As a transfer: neither income nor cost', 'As a cost'], answer: 1, why: "Moving your own money isn\u2019t income. Counting it would make the month look better than it was." },
        { t: 'task', title: 'Clean your month', text: "Clean last month\u2019s bank data with the steps and formulas, and do the balance check.", done: "your totals match the change in your bank balance." },
      ],
    },
    // ---------------------------------------------------------------- 4
    {
      slug: 'categories', title: 'Group transactions into simple categories', minutes: 14,
      goal: "put every transaction into one of about ten categories",
      blocks: [
        { t: 'p', text: "Ten categories are enough to see where the money goes. Your accountant may use more detailed ones for tax; that\u2019s fine, these are for you." },
        { t: 'table', head: ['Money in', 'Money out'], rows: [
          ['Client payments', 'Salaries and freelancers'],
          ['Other income', 'Rent and utilities'],
          ['', 'Software and subscriptions'],
          ['', 'Equipment'],
          ['', 'Marketing'],
          ['', 'Taxes and social security'],
          ['', 'Bank fees and loans'],
          ['', 'Other'],
        ] },
        { t: 'prompt', title: 'Suggest categories from descriptions only', text: "Here are transaction descriptions from my business bank account, with amounts but no names or account numbers: [paste 20\u201330 lines: description and amount only]. Suggest a category for each from this list: [your categories]. Where you\u2019re not sure, write “CHECK” instead of guessing. Return a table: description, amount, category." },
        { t: 'tip', kind: 'warn', text: "Check every “CHECK” row yourself, and spot-check five others. AI can misread a supplier\u2019s name as a client payment." },
        { t: 'p', text: "Once most descriptions repeat every month, add a small lookup table in your sheet (description keyword \u2192 category) so new months categorise themselves." },
        { t: 'check', q: "The AI marks a €1,200 payment to “Adobe Systems” as “Client payments”. What should Sofia do?", options: ['Accept it, the AI knows', 'Fix it to Software, and spot-check more rows', 'Delete the row'], answer: 1, why: "AI categories are a first draft. Money out can\u2019t be client income." },
        { t: 'task', title: 'Categorise your month', text: "Categorise every transaction of last month, check every unsure row, and make a total per category.", done: "every transaction has a category and you have totals per category." },
      ],
    },
    // ---------------------------------------------------------------- 5
    {
      slug: 'sales-costs-cash', title: 'Compare sales, costs and cash received', minutes: 14,
      goal: "see in one table how much you invoiced, spent and actually received",
      blocks: [
        { t: 'p', text: "Put three numbers side by side for the last three months. The gap between invoiced and received is often the whole story." },
        { t: 'table', head: ['Month', 'Invoiced', 'Received', 'Costs paid', 'Cash flow'], rows: [
          ['January', '€14,000', '€12,500', '€12,000', '+€500'],
          ['February', '€16,000', '€11,000', '€12,300', '\u2212€1,300'],
          ['March', '€18,000', '€9,000', '€12,500', '\u2212€3,500'],
        ] },
        { t: 'prompt', title: 'Read your three months', text: "Here are my last three months: invoiced, received, costs paid, cash flow: [paste table]. In plain words: what is the trend, where is the gap, and what two questions should I look into? Don\u2019t give tax or legal advice, and don\u2019t guess numbers I haven\u2019t given." },
        { t: 'story', who: 'Sofia', text: "Sofia sees it at once: she invoices more every month, but receives less. Clients are paying later and later. The problem isn\u2019t sales, it\u2019s collection." },
        { t: 'check', q: "Invoicing goes up every month, money received goes down. What\u2019s the most likely issue?", options: ['Not enough sales', 'Clients paying later; invoices are piling up unpaid', 'Costs are too low'], answer: 1, why: "More invoiced but less received points to late payment." },
        { t: 'task', title: 'Make your three-month table', text: "Fill in invoiced, received, costs paid and cash flow for your last three months, and run the prompt.", done: "you have the table and know your biggest gap." },
      ],
    },
    // ---------------------------------------------------------------- 6
    {
      slug: 'three-month-view', title: 'Build a three-month cash-flow view with stated assumptions', minutes: 16,
      goal: "see roughly how much cash you will have in each of the next three months",
      blocks: [
        { t: 'p', text: "A cash-flow view isn\u2019t a prediction you must get right. It\u2019s a way to see trouble coming early, with every assumption written down so you can change it." },
        { t: 'table', head: ['', 'April', 'May', 'June'], rows: [
          ['Cash at start', '€4,000', '=end of April', '=end of May'],
          ['+ Expected client payments', 'Invoices due, adjusted for usual delays', '', ''],
          ['\u2212 Fixed costs', 'Rent, salaries, software', '', ''],
          ['\u2212 Known one-offs', 'Tax payment, new laptop', '', ''],
          ['= Cash at end', '', '', ''],
        ] },
        { t: 'template', id: 'assume', title: 'Write down your assumptions', fields: [
          { key: 'delay', label: 'How late clients usually pay', placeholder: 'e.g. On average 25 days after the due date' },
          { key: 'fixed', label: 'Monthly fixed costs', placeholder: 'e.g. €11,800 (rent, 2 salaries, software)' },
          { key: 'oneoff', label: 'Known one-off payments', placeholder: 'e.g. VAT payment in April, about €2,600 (ask the accountant for the real figure)' },
          { key: 'new', label: 'New work you\u2019re counting on', placeholder: 'e.g. Only signed projects, none that are just likely' },
        ], output: "Assumptions: clients pay {delay}. Fixed costs {fixed}. One-offs: {oneoff}. New work counted: {new}." },
        { t: 'prompt', title: 'Get the sheet layout', text: "Help me build a 3-month cash-flow sheet in [Excel / Google Sheets]. Rows: cash at start, expected client payments, fixed costs, one-off payments, cash at end. Cash at start of each month = cash at end of the previous one. Put my assumptions in a separate block of cells that the formulas read, so I can change them. Explain each formula in one line. Don\u2019t invent any numbers; leave cells for me to fill." },
        { t: 'tip', kind: 'warn', text: "Count only signed work and invoices already sent. “Probably” projects go in a separate line you can switch on in lesson 9." },
        { t: 'check', q: "Why keep assumptions in separate cells?", options: ['It looks tidy', 'So you can change one assumption and see the whole view update', 'Accountants require it'], answer: 1, why: "The view is only as good as its assumptions; changing them should be easy." },
        { t: 'task', title: 'Build your view', text: "Build the three-month view with your real starting balance, fixed costs, one-offs and expected payments, and write down your assumptions.", done: "you can see your expected cash at the end of each of the next three months." },
      ],
    },
    // ---------------------------------------------------------------- 7
    {
      slug: 'overdue-list', title: 'Create an overdue-invoice list sorted by age', minutes: 14,
      goal: "list every unpaid invoice, grouped by how late it is",
      blocks: [
        { t: 'p', text: "An overdue list with age bands shows who to chase first. Older debts are harder to collect, so start there." },
        { t: 'table', head: ['Band', 'Days past due date'], rows: [['Current', 'Not yet due'], ['1\u201330', 'Slightly late'], ['31\u201360', 'Late'], ['61\u201390', 'Very late'], ['90+', 'Serious']] },
        { t: 'prompt', title: 'Get the age formulas', text: "My invoice list has columns: Invoice number (A), Client code (B), Due date (C), Amount (D), Paid? (E, yes or no). Give me [Excel / Google Sheets] formulas to: 1) calculate days past due for unpaid invoices, 2) put each in a band: Current, 1\u201330, 31\u201360, 61\u201390, 90+, 3) total the amount in each band. Explain each formula in one line." },
        { t: 'h', text: 'Your rights as a business (EU)' },
        { t: 'p', text: "For invoices to other businesses, EU rules give you an [automatic right](https://europa.eu/youreurope/business/finance-funding/making-receiving-payments/late-payment) to interest on late payment (if no rate was agreed, at least 8 percentage points above the European Central Bank\u2019s reference rate) and at least **€40 compensation per late invoice**. Some countries allow more. These rules don\u2019t apply to private consumers. Whether to claim them is a business decision; many owners mention them only for repeat late payers." },
        { t: 'check', q: "Which invoice should Sofia chase first?", options: ['A €500 invoice 10 days late', 'A €3,200 invoice 75 days late', 'A €1,000 invoice due next week'], answer: 1, why: "Old and large debts carry the most risk. Start with them." },
        { t: 'task', title: 'Make your overdue list', text: "Add days past due and age bands to your invoice list, and total each band.", done: "you have every unpaid invoice in an age band and a total per band." },
      ],
    },
    // ---------------------------------------------------------------- 8
    {
      slug: 'payment-reminders', title: 'Draft polite payment reminders, without sending them', minutes: 14,
      goal: "have three reminder templates ready, from friendly to firm, that you review before sending",
      blocks: [
        { t: 'table', head: ['When', 'Tone'], rows: [
          ['A few days after the due date', 'Friendly: “maybe this slipped through”'],
          ['About 2\u20133 weeks late', 'Clear: amount, date, ask for a payment date'],
          ['30+ days late', 'Firm: next steps, and late payment rights if you choose to use them'],
        ] },
        { t: 'prompt', title: 'Draft the three reminders', text: "Write three payment reminder emails for my business. Use placeholders: [client name], [invoice number], [amount], [due date], [payment link or bank details placeholder]. Reminder 1: friendly, short. Reminder 2: clear, asks them to confirm a payment date. Reminder 3: firm but polite, says what happens next: [your next step, e.g. pausing new work], and optionally mentions statutory late payment interest and the €40 compensation for business customers. No threats, no legal claims beyond what I said. Under 100 words each." },
        { t: 'tip', kind: 'warn', text: "AI drafts, you send. Before each reminder, check the invoice is really unpaid (payments cross in the post), the amount and dates are right, and you put in your real bank details yourself." },
        { t: 'tip', kind: 'tip', text: "A phone call often works faster than a third email. Sofia calls before sending reminder 3, and half the time the client just needed a copy of the invoice." },
        { t: 'check', q: "Sofia is about to send reminder 2 to Client C. What must she check first?", options: ['That the email sounds nice', 'That the invoice is still unpaid and the amount and dates are right', 'That the AI approved it'], answer: 1, why: "A reminder for an invoice that\u2019s already paid damages the relationship." },
        { t: 'task', title: 'Prepare your reminders', text: "Draft the three reminders, adjust the tone to sound like you, and save them as templates. Prepare (don\u2019t send yet) reminder 1 for your oldest overdue invoice.", done: "three templates are saved and the first reminder is ready to check and send." },
      ],
    },
    // ---------------------------------------------------------------- 9
    {
      slug: 'scenarios', title: 'Run best, base and worst cash scenarios', minutes: 12,
      goal: "know how your cash looks if things go better or worse than expected",
      blocks: [
        { t: 'p', text: "Change two or three assumptions in your three-month view and see what happens. You\u2019re looking for the month where cash gets tight." },
        { t: 'table', head: ['Scenario', 'Sofia\u2019s assumptions'], rows: [
          ['**Best**', 'Clients pay on time; the likely project is signed in May'],
          ['**Base**', 'Clients pay 25 days late, as now; no new project'],
          ['**Worst**', 'The biggest client pays 60 days late; one freelancer invoice comes early'],
        ] },
        { t: 'prompt', title: 'Plan for the worst case', text: "In my worst case, cash drops to [amount] in [month]. My fixed costs are [amount] a month. Suggest practical options a small business could consider to avoid a shortfall (for example: chasing overdue invoices, asking for deposits on new work, moving a payment date, talking to the bank early). Mark which ones I should discuss with my accountant or bank. Don\u2019t recommend specific financial products." },
        { t: 'story', who: 'Sofia', text: "In the worst case Sofia\u2019s cash drops below one month of salaries in May. She decides to ask new clients for 30% upfront and to chase the two 60+ day invoices this week, and books a call with her accountant." },
        { t: 'check', q: "What is the main purpose of a worst-case scenario?", options: ['To predict the future exactly', 'To spot the month cash gets tight early enough to act', 'To scare yourself'], answer: 1, why: "It gives you time to act while you still have options." },
        { t: 'task', title: 'Run three scenarios', text: "Copy your three-month view twice, change the assumptions for best and worst, and note the lowest cash point in each.", done: "you know your lowest expected cash in the best, base and worst case." },
      ],
    },
    // ---------------------------------------------------------------- 10
    {
      slug: 'monthly-review-accountant', title: 'Monthly review and accountant checklist', minutes: 12,
      goal: "set up a 30-minute monthly money review and a checklist to share with your accountant",
      blocks: [
        { t: 'steps', id: 'monthly', title: 'Every month, first week, 30 minutes', items: [
          { id: 'export', text: "Export last month\u2019s bank data and invoices (lesson 1)." },
          { id: 'clean', text: "Clean and categorise (lessons 3\u20134); check the balance matches." },
          { id: 'compare', text: "Update invoiced vs received vs costs (lesson 5)." },
          { id: 'overdue', text: "Update the overdue list and send reminders (lessons 7\u20138)." },
          { id: 'view', text: "Roll the three-month view forward one month (lesson 6)." },
        ] },
        { t: 'template', id: 'acct', title: 'Your monthly note for the accountant', fields: [
          { key: 'month', label: 'Month', placeholder: 'e.g. April' },
          { key: 'invoiced', label: 'Invoiced / received', placeholder: 'e.g. €17,000 / €15,200' },
          { key: 'overdue', label: 'Overdue total and oldest invoice', placeholder: 'e.g. €6,400, oldest 82 days' },
          { key: 'lowest', label: 'Lowest cash expected in next 3 months', placeholder: 'e.g. €2,100 in June (base case)' },
          { key: 'questions', label: 'Questions for the accountant', placeholder: 'e.g. Exact VAT due in July? Should I charge late interest to Client C?' },
        ], output: "{month} summary. Invoiced / received: {invoiced}. Overdue: {overdue}. Lowest cash expected: {lowest}. My questions: {questions}." },
        { t: 'tip', kind: 'tip', text: "Your accountant knows your tax deadlines and rules; you know your clients and plans. Sending this short note every month makes each conversation faster and cheaper." },
        { t: 'check', q: "Who should decide whether to take a loan or change how VAT is paid?", options: ['The AI, based on your numbers', 'You, with your accountant or bank, using your numbers', 'Nobody, it doesn\u2019t matter'], answer: 1, why: "AI helps you see and draft; decisions with tax or legal effects need a professional." },
        { t: 'task', title: 'Set up your routine', text: "Put a 30-minute monthly money review in your calendar, fill in the accountant note for last month, and send it.", done: "the review is in your calendar and your first note is sent." },
        { t: 'next', items: ["Add deposits or upfront payments to your terms for new clients.", "Add a lookup table so categories fill in automatically each month."] },
      ],
    },
  ],
  quiz: [
    { q: "Before asking AI for help with your bank export, what must you remove?", options: ['Dates', 'Account and card numbers', 'Totals'], answer: 1, why: "They\u2019re never needed and dangerous to share." },
    { q: "A business made a profit but can\u2019t pay rent. What\u2019s the most likely reason?", options: ['Cash came in later than it went out, often because of late payments', 'Profit was calculated wrong', 'Rent is too low'], answer: 0, why: "Profit isn\u2019t cash; timing matters." },
    { q: "You move €3,000 from savings into the business account. How does it count?", options: ['As income', 'As a loan to a client', 'As a transfer, neither income nor cost'], answer: 2, why: "Moving your own money doesn\u2019t change profit." },
    { q: "Your totals don\u2019t match the change in your bank balance. What do you do?", options: ['Ignore it, close enough', 'Ask the AI to adjust the numbers', 'Look for duplicates, missing days or double-counted transfers before going on'], answer: 2, why: "The balance check catches errors early." },
    { q: "The AI suggests categories for your transactions. What next?", options: ['Check every unsure row and spot-check others', 'Accept them all', 'Ask it twice and average'], answer: 0, why: "AI categories are a draft." },
    { q: "Which items belong in your three-month cash view?", options: ['Every project you hope to win', 'Only signed work and sent invoices, with likely projects kept separate', 'Only last month\u2019s numbers'], answer: 1, why: "Hopes in the base case hide real risk." },
    { q: "A business customer pays 45 days late in an EU country, with no agreed rate. What are you generally entitled to?", options: ['Nothing', 'Double the invoice', 'Statutory interest and at least €40 compensation per invoice'], answer: 2, why: "The Late Payment Directive gives these rights between businesses." },
    { q: "Before sending reminder 2, what do you check?", options: ['That the AI sent it', 'That the invoice is still unpaid and the details are right', 'That it is longer than reminder 1'], answer: 1, why: "Wrong reminders damage relationships." },
    { q: "Your worst case shows cash below one month of costs in May. What\u2019s a sensible first step?", options: ['Chase overdue invoices now and talk to your accountant early', 'Wait and see', 'Take the first loan offer you find'], answer: 0, why: "Early action gives you more options." },
  ],
};
