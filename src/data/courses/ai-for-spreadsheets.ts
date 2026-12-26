import type { Course } from './types';

// Excel and Google Sheets with AI, for beginners. Checked in December 2026: Copilot in Excel
// (Agent Mode / edit mode is the default; the =COPILOT() cell function was retired on 14 September 2026),
// Gemini in Sheets (=AI() function and side panel need Google AI Pro/Ultra or eligible Workspace plans),
// and free chatbots (ChatGPT, Claude) for formulas and file analysis. Works with any of these.
export const course: Course = {
  slug: 'ai-for-spreadsheets',
  checked: 'December 2026',
  example: 'Tom, who runs a small online tea shop called Green Leaf and keeps his sales, stock and costs in spreadsheets',
  welcome: 'Spreadsheets run most small businesses, and most people only use a fraction of what they can do. With AI you can describe what you want in plain words and get the formula, the clean-up, the chart or the analysis. This course works with whatever you have: a free AI chatbot next to your spreadsheet, or the AI built into Excel (Copilot) or Google Sheets (Gemini) if your plan includes it. You will clean messy data, write formulas you never knew, build a summary table, make charts and get real answers from your numbers, and learn how to check that the AI got them right.',
  before: [
    'Excel (any recent version) or Google Sheets (free)',
    'A free account on ChatGPT or Claude. Copilot in Excel or Gemini in Sheets are optional extras, covered in lesson 8',
    'One real spreadsheet from your work, such as sales, stock, costs or a client list',
    'No formula knowledge needed',
    'About 2.5 hours',
  ],
  lessons: [
    // ---------------------------------------------------------------- 1
    {
      slug: 'three-ways', title: 'Three ways to use AI with spreadsheets', minutes: 10, free: true,
      goal: 'know which AI option you have and what each one is good for',
      blocks: [
        { t: 'story', who: 'The example in this course', text: 'Tom runs Green Leaf, an online tea shop. Every month he exports orders from his shop into a spreadsheet and spends a Sunday copying, sorting and adding up. He knows SUM and not much more. By the end of this course, his monthly report takes twenty minutes.' },
        { t: 'table', head: ['Option', 'How it works', 'Cost (Dec 2026)'], rows: [
          ['**A chatbot next to your sheet**', 'Ask ChatGPT or Claude for a formula, paste it in your sheet. Or upload the file and ask questions', 'Free plans work'],
          ['**Copilot in Excel**', 'Built into Excel: you describe a change and it edits the workbook for you', 'Microsoft 365 Personal, Family or Premium (with monthly AI credits), or a business Copilot licence'],
          ['**Gemini in Google Sheets**', 'A side panel and an =AI() function inside Sheets', 'Google AI Pro or Ultra, or eligible Google Workspace business plans; not on free accounts'],
        ] },
        { t: 'p', text: 'This course mostly uses the first option, because everyone has it. Lesson 8 shows the built-in tools for those who have them. The skills are the same: describe what you want clearly, then check the result.' },
        { t: 'tip', kind: 'warn', text: 'Spreadsheets often contain personal or confidential data. Before uploading a file to a chatbot, remove columns you don\'t need, like customer names, emails and addresses. Lesson 2 shows how.' },
        { t: 'check', q: 'You have the free Google Sheets and a free ChatGPT account. Can you take this course?', options: ['No, you need Gemini', 'Yes, the chatbot option works for everything in the main lessons', 'Only if you buy Excel'], answer: 1, why: 'The main lessons use a free chatbot alongside any spreadsheet.' },
        { t: 'task', title: 'Pick your spreadsheet', text: 'Choose one real spreadsheet you use often. Make a copy to practise on, so the original stays safe.', done: 'you have a practice copy of a real spreadsheet.' },
      ],
    },
    // ---------------------------------------------------------------- 2
    {
      slug: 'describe-your-data', title: 'Describe your sheet so the AI understands it', minutes: 12, free: true,
      goal: 'give the AI the right description of your columns, safely, so its formulas fit first time',
      blocks: [
        { t: 'p', text: 'The AI can\'t see your sheet unless you show it. The best formula requests describe **where the data is**: which columns, what\'s in them, which row the data starts.' },
        { t: 'compare', bad: 'Give me a formula to add up sales.', good: 'My sheet "Orders" has dates in column A, product names in column B, quantity in C and price per unit in D, from row 2 to row 500. Give me a formula for column E that calculates the total for each row, and one formula to add up all totals for March 2026 only.', badLabel: 'Vague', goodLabel: 'Clear' },
        { t: 'template', id: 'describe', title: 'Describe your sheet', fields: [
          { key: 'app', label: 'Your app', placeholder: 'Google Sheets / Excel for Windows / Excel for Mac' },
          { key: 'sheet', label: 'Sheet name', placeholder: 'Orders' },
          { key: 'cols', label: 'Columns and contents', placeholder: 'A: order date, B: product, C: quantity, D: unit price, E: country', long: true },
          { key: 'rows', label: 'Where the data is', placeholder: 'Headers in row 1, data from row 2 to about row 500' },
          { key: 'want', label: 'What you want', placeholder: 'Total sales per product for each month' },
        ], output: 'I use {app}. My sheet "{sheet}" has these columns: {cols}. {rows}. I want: {want}. Give me the formula, tell me exactly which cell to put it in, and explain in one sentence what it does.' },
        { t: 'h', text: 'Share a safe sample' },
        { t: 'p', text: 'Often it helps to paste the header row and 5–10 example rows. Replace real names and emails with fake ones first ("Customer 1"). The AI only needs the shape of the data, not the real people.' },
        { t: 'tip', kind: 'tip', text: 'Always say whether you use Excel or Google Sheets, and your language settings if they aren\'t English. Some formulas differ, and in many European countries formulas use semicolons (;) instead of commas.' },
        { t: 'task', title: 'Describe your sheet', text: 'Fill in the template for your practice sheet and ask for one formula you need. Paste it in and see if it works.', done: 'you have described your sheet and tried one AI formula.' },
      ],
    },
    // ---------------------------------------------------------------- 3
    {
      slug: 'formulas', title: 'Formulas you never knew you could write', minutes: 15,
      goal: 'get working formulas for lookups, conditions, dates and text, and understand them',
      blocks: [
        { t: 'p', text: 'You don\'t need to memorise formulas. You need to know what\'s **possible**, so you know what to ask for. These are the ones that save small businesses the most time.' },
        { t: 'table', head: ['You want to…', 'Ask for…'], rows: [
          ['Add up only some rows (e.g. one product, one month)', 'A SUMIFS formula'],
          ['Count rows that match something', 'A COUNTIFS formula'],
          ['Find a price or detail from another table', 'An XLOOKUP formula (or VLOOKUP in older versions)'],
          ['Show "Low stock" when quantity is under 10', 'An IF formula'],
          ['Get the month or weekday from a date', 'TEXT, MONTH or WEEKDAY'],
          ['Join or split names and addresses', 'TEXTJOIN, TEXTSPLIT or LEFT/RIGHT/MID'],
          ['Show a list of only matching rows', 'A FILTER formula'],
        ] },
        { t: 'prompt', title: 'Ask for a formula and an explanation', text: 'In [Excel / Google Sheets], [describe your columns]. Write a formula for cell [cell] that [what you want]. Then explain each part in plain words, and tell me one way it could go wrong.' },
        { t: 'story', who: 'Tom', text: 'Tom has a price list on one sheet and orders on another. He asks for a formula to bring each product\'s cost price into the orders sheet. The AI gives him an XLOOKUP, explains it, and warns that a product name with an extra space won\'t match. That turns out to be exactly why two rows show an error.' },
        { t: 'h', text: 'When a formula doesn\'t work' },
        { t: 'fix', items: [
          { problem: 'I get #NAME?', fix: 'Usually a typo, a function your version doesn\'t have, or your language settings use different function names or separators. Tell the AI your app, version and language.' },
          { problem: 'I get #N/A from a lookup', fix: 'The value isn\'t found. Often extra spaces or different spelling. Ask: "Rewrite it to ignore extra spaces and show \'not found\' instead of an error."' },
          { problem: 'It works for one row but not when copied down', fix: 'Ask: "Which parts should have $ signs so I can copy it down the column?"' },
        ] },
        { t: 'check', q: 'You want total sales for one product in one month. Which formula do you ask for?', options: ['SUM', 'SUMIFS', 'VLOOKUP'], answer: 1, why: 'SUMIFS adds up only the rows that match several conditions.' },
        { t: 'task', title: 'Three useful formulas', text: 'Get three formulas you will actually use: one condition (SUMIFS or COUNTIFS), one lookup and one IF. Make sure you can explain each in one sentence.', done: 'three working formulas in your sheet, and you understand them.' },
      ],
    },
    // ---------------------------------------------------------------- 4
    {
      slug: 'clean-data', title: 'Clean messy data in minutes', minutes: 14,
      goal: 'fix inconsistent names, dates, spaces and duplicates with AI help',
      blocks: [
        { t: 'p', text: 'Exported data is often messy: "Earl Grey", "earl grey " and "EarlGrey" counted as three products, dates in two formats, duplicates. Messy data gives wrong totals. Clean first, analyse second.' },
        { t: 'table', head: ['Problem', 'What to ask for'], rows: [
          ['Extra spaces', '"A formula to remove extra spaces from column B" (TRIM)'],
          ['Different capitals', '"Make every product name in column B start with capital letters" (PROPER)'],
          ['Dates stored as text', '"Convert the text dates in column A (like 03/04/2026, meaning 3 April) into real dates"'],
          ['Duplicates', '"How do I find and remove duplicate orders where the order number in column F repeats?"'],
          ['Different names for the same thing', '"Here are all the product names that appear. Group the ones that are the same product and give me a clean name for each."'],
        ] },
        { t: 'tip', kind: 'win', text: 'A safe pattern: put the cleaning formula in a new column next to the messy one, check it, then copy and "paste values only" over the old column. You never lose the original.' },
        { t: 'prompt', title: 'Get a cleaning plan', text: 'Here are the headers and 10 sample rows of my data (names replaced): [paste]. List every data quality problem you see, then give me step-by-step instructions for [Excel / Google Sheets] to fix each one, starting with the most important.' },
        { t: 'story', who: 'Tom', text: 'Tom pastes his product column into the chat and asks it to group the variations. It finds 47 spellings for 18 real products. He creates a small "clean names" table and uses a lookup to fix every order in one go.' },
        { t: 'check', q: 'What\'s the safest way to apply a cleaning formula?', options: ['Overwrite the original column directly', 'Use a new column, check it, then paste values over the original', 'Delete the messy data'], answer: 1, why: 'Working in a new column means you can always go back.' },
        { t: 'task', title: 'Clean one column', text: 'Find the messiest column in your practice sheet and clean it with AI help, using a new column first.', done: 'one column is clean and your totals now count correctly.' },
      ],
    },
    // ---------------------------------------------------------------- 5
    {
      slug: 'summaries-and-pivots', title: 'Turn a long list into a clear summary', minutes: 14,
      goal: 'build a summary table and a pivot table to see totals by month, product or client',
      blocks: [
        { t: 'p', text: 'A list of 500 orders tells you nothing at a glance. A summary table tells you which product sold most, which month was best and where money is going. There are two ways to build one.' },
        { t: 'table', head: ['Method', 'Best for'], rows: [
          ['**Pivot table**', 'Exploring: drag fields to see totals by month, product or country, and change it in seconds'],
          ['**Summary with formulas**', 'A fixed report you update every month, with SUMIFS by month and product'],
        ] },
        { t: 'prompt', title: 'Step-by-step pivot table', text: 'I use [Excel / Google Sheets]. My data has columns [list]. Give me click-by-click steps to make a pivot table showing total [sales] by [product] in rows and [month] in columns, sorted from highest to lowest.' },
        { t: 'prompt', title: 'A monthly summary with formulas', text: 'Make me a summary table layout: products in column A of a new sheet "Summary", months January to December in row 1. Give me one formula for cell B2 that adds up [sales] from the "Orders" sheet for that product and month, which I can copy across and down.' },
        { t: 'story', who: 'Tom', text: 'Tom\'s pivot table shows something he didn\'t know: two teas make 60% of his sales, and one he stocks heavily sold four packs all year. He reduces that order and promotes the two bestsellers.' },
        { t: 'tip', kind: 'tip', text: 'If your dates are real dates, pivot tables can group them by month or quarter for you. If grouping doesn\'t work, the dates are probably text: go back to lesson 4.' },
        { t: 'check', q: 'You want to explore sales by product and month and change the view quickly. What do you build?', options: ['A pivot table', 'A chart only', 'A new sheet typed by hand'], answer: 0, why: 'Pivot tables are made for exploring and regrouping quickly.' },
        { t: 'task', title: 'Build one summary', text: 'Build a pivot table or a formula summary from your practice data that answers one real question you have.', done: 'you have a summary that answers a real question about your business.' },
      ],
    },
    // ---------------------------------------------------------------- 6
    {
      slug: 'charts', title: 'Charts that make the point', minutes: 12,
      goal: 'choose the right chart for your question and make it clean and readable',
      blocks: [
        { t: 'table', head: ['Your question', 'Chart'], rows: [
          ['How did sales change over the months?', 'Line chart'],
          ['Which products sell most?', 'Bar chart, sorted from biggest to smallest'],
          ['How do two years compare month by month?', 'Two lines on one chart, or grouped columns'],
          ['What share does each category have?', 'Bar chart (clearer than a pie chart when there are more than 3–4 parts)'],
        ] },
        { t: 'prompt', title: 'Ask for chart advice', text: 'I want to show [what you want people to understand] to [who]. My summary table has [describe rows and columns]. Which chart should I use, and give me click-by-click steps in [Excel / Google Sheets] to make it clear: title, labels, colours, what to remove.' },
        { t: 'list', items: [
          'Write the title as the message: "Two teas make 60% of sales", not "Sales by product".',
          'Remove what doesn\'t help: background lines, legends with one item, 3D effects.',
          'Sort bars from biggest to smallest.',
          'Start number axes at zero for bar charts, so differences aren\'t exaggerated.',
        ] },
        { t: 'tip', kind: 'tip', text: 'Chatbots can also make a chart from an uploaded file directly. That\'s great for a quick look, but build the chart in your own spreadsheet when you need to update it every month.' },
        { t: 'check', q: 'You want to show how sales changed over twelve months. Which chart?', options: ['Pie chart', 'Line chart', 'Table only'], answer: 1, why: 'Line charts show change over time best.' },
        { t: 'task', title: 'One clear chart', text: 'Make one chart from your summary, with a title that states the message.', done: 'you have a chart someone could understand in five seconds.' },
      ],
    },
    // ---------------------------------------------------------------- 7
    {
      slug: 'ask-your-data', title: 'Ask questions of your data and check the answers', minutes: 14,
      goal: 'upload a file to a chatbot for analysis, and verify the numbers it gives you',
      blocks: [
        { t: 'p', text: 'Chatbots can read an uploaded spreadsheet and analyse it: totals, trends, comparisons, unusual values. You ask in plain words.' },
        { t: 'steps', id: 'analyse', title: 'Analyse a file safely', items: [
          { id: 'copy', text: 'Make a copy of your file and delete columns you don\'t need, especially names, emails and addresses.' },
          { id: 'upload', text: 'Upload it to ChatGPT or Claude and describe it: "This is my 2026 sales data. Each row is one order."' },
          { id: 'ask', text: 'Ask a question: "Which three products grew most from the first half to the second half of the year?"' },
          { id: 'show', text: 'Ask it to show how it calculated the answer.' },
          { id: 'verify', text: 'Check at least one number yourself with a formula or pivot table.' },
        ] },
        { t: 'prompt', title: 'Questions worth asking', text: 'Look at this data and tell me: 1) the three most important things I should know, 2) anything unusual or suspicious, 3) one question I should look into next. Show the numbers behind each point.' },
        { t: 'tip', kind: 'warn', text: 'AI can misread columns, skip rows or make calculation errors, while sounding confident. Never put an AI-calculated number in a report, invoice or tax document without checking it in the spreadsheet itself.' },
        { t: 'story', who: 'Tom', text: 'The chatbot says Tom\'s average order is €38. His own AVERAGE formula says €34. Asking "show your calculation" reveals it skipped refunded orders, which have negative values. Both numbers are useful, but now Tom knows which is which.' },
        { t: 'check', q: 'The AI says your best month was October with €12,400. What do you do?', options: ['Put it straight into your report', 'Check October\'s total with a formula or pivot table first', 'Ask a different AI'], answer: 1, why: 'Always verify AI numbers in the spreadsheet before using them.' },
        { t: 'task', title: 'Ask and verify', text: 'Upload a cleaned copy of your file, ask the "three most important things" question, and verify at least one number in your sheet.', done: 'you have one AI insight and you checked it yourself.' },
      ],
    },
    // ---------------------------------------------------------------- 8
    {
      slug: 'built-in-ai', title: 'Copilot in Excel and Gemini in Sheets', minutes: 14,
      goal: 'use the AI built into your spreadsheet app, if your plan includes it',
      blocks: [
        { t: 'p', text: 'If you have Copilot in Excel or Gemini in Sheets, you can do much of this course without leaving your spreadsheet. If you don\'t, skip this lesson: the chatbot method does the same jobs.' },
        { t: 'h', text: 'Copilot in Excel' },
        { t: 'list', items: [
          '**Who has it (December 2026):** Microsoft 365 Personal and Family (for the subscription owner, with a monthly allowance of AI credits), Microsoft 365 Premium, and business Copilot licences. Availability can vary by country.',
          '**How:** open the file from OneDrive or SharePoint, select the **Copilot** button, and describe what you want: "Add a column with the profit for each order and highlight orders with a loss."',
          '**What changed in 2026:** Copilot now makes the changes in your workbook for you (often called Agent Mode), instead of only suggesting. The old =COPILOT() cell function was switched off on 14 September 2026, so ignore tutorials that use it.',
        ] },
        { t: 'h', text: 'Gemini in Google Sheets' },
        { t: 'list', items: [
          '**Who has it (December 2026):** Google AI Pro or Ultra personal plans, and Workspace business plans from Business Standard up. Free personal accounts don\'t get it.',
          '**Side panel:** select **Ask Gemini** at the top right and ask for a table, formula, chart or analysis.',
          '**The =AI() function:** writes, summarises or categorises text in cells, row by row, for example =AI("Is this review positive, negative or neutral?", B2). Great for sorting customer comments or product descriptions.',
        ] },
        { t: 'tip', kind: 'warn', text: 'Built-in AI changes your real file. Work on a copy, or check the version history after each AI change so you can go back.' },
        { t: 'tip', kind: 'tip', text: 'Results from AI text functions can change when recalculated and can be wrong. Use them for sorting and drafting, and check a sample by eye.' },
        { t: 'check', q: 'A 2025 tutorial tells you to type =COPILOT() in a cell. What happens in December 2026?', options: ['It works as shown', 'It no longer works; use the Copilot button instead', 'It deletes your data'], answer: 1, why: 'Microsoft retired the COPILOT function on 14 September 2026.' },
        { t: 'task', title: 'Try your built-in AI (if you have it)', text: 'On a copy of your sheet, ask Copilot or Gemini to add one useful column or chart, then check what it changed.', done: 'you know whether your built-in AI helps, and you checked its change.' },
      ],
    },
    // ---------------------------------------------------------------- 9
    {
      slug: 'monthly-routine', title: 'Build a monthly report you update in minutes', minutes: 14,
      goal: 'combine everything into a reusable report that updates when you paste new data',
      blocks: [
        { t: 'p', text: 'The real win is doing the work once. Build a report where you paste next month\'s raw data into one place, and the clean-up, summary and charts update by themselves.' },
        { t: 'flow', items: [
          { title: 'Raw data sheet', text: 'One sheet where you paste the new export, always in the same column layout.' },
          { title: 'Clean sheet', text: 'Formulas that pull and clean the raw data automatically (lesson 4).' },
          { title: 'Summary sheet', text: 'SUMIFS or a pivot table on the clean data (lesson 5).' },
          { title: 'Charts and notes', text: 'Charts linked to the summary, plus a box for this month\'s three takeaways.' },
        ] },
        { t: 'prompt', title: 'Design your report', text: 'Help me design a monthly report in [Excel / Google Sheets]. Each month I export [describe the export and its columns]. I want to see [your 3–5 key numbers]. Suggest a layout with separate sheets for raw data, cleaned data, summary and charts, and give me the formulas for each step so the report updates when I paste new data.' },
        { t: 'tip', kind: 'tip', text: 'Convert your raw data into a table (Excel: Insert › Table; Google Sheets: Format › Convert to table). Formulas and pivot tables then grow automatically when you paste more rows.' },
        { t: 'story', who: 'Tom', text: 'Tom\'s report now has four sheets. On the first of each month he pastes the export, refreshes the pivot table, writes three takeaways and sends a PDF to his accountant. Twenty minutes instead of a Sunday.' },
        { t: 'task', title: 'Build your report', text: 'Turn your practice work into a four-sheet report. Test it by pasting a second month of data (or a copy with changed numbers).', done: 'your report updates correctly when you paste new data.' },
      ],
    },
    // ---------------------------------------------------------------- 10
    {
      slug: 'mistakes-to-avoid', title: 'Spreadsheet AI mistakes to avoid', minutes: 10,
      goal: 'avoid the errors that make AI-built spreadsheets give wrong answers',
      blocks: [
        { t: 'table', head: ['Mistake', 'Fix'], rows: [
          ['Trusting a formula because it gives a number', 'Test it on a few rows you can check by hand'],
          ['Formula ranges that stop at row 500 when data grows', 'Use tables or whole columns, and ask the AI to make the formula handle new rows'],
          ['Uploading files with customer data to a chatbot', 'Delete personal columns first, or use an approved business tool'],
          ['Mixing text and numbers ("12 pcs")', 'Keep numbers in their own column, units in the header'],
          ['Hard-coded numbers inside formulas (e.g. VAT typed as 0.21)', 'Put rates in a labelled cell and refer to it'],
          ['No backup before big AI changes', 'Work on a copy, use version history'],
        ] },
        { t: 'prompt', title: 'Ask the AI to audit your sheet', text: 'Here are the formulas in my report and what each sheet does: [paste or describe]. Check for mistakes: ranges that won\'t include new data, references that will break when copied, hard-coded numbers, and anything that could give a wrong total. List problems and fixes.' },
        { t: 'check', q: 'Your VAT rate is typed inside 200 formulas. What\'s the better way?', options: ['Keep it, it works', 'Put the rate in one labelled cell and refer to that cell', 'Remove VAT'], answer: 1, why: 'One cell to change when the rate changes, instead of 200 formulas.' },
        { t: 'task', title: 'Audit your report', text: 'Ask the AI to audit your report\'s formulas and fix the top two problems it finds.', done: 'your report has been checked and improved.' },
      ],
    },
  ],
  quiz: [
    { q: 'What makes a formula request work first time?', options: ['Saying "make it work"', 'Describing your app, columns, rows and what you want', 'Using capital letters'], answer: 1, why: 'The AI needs to know where your data is and what you want.' },
    { q: 'You want total sales for one product in March. Which function?', options: ['SUM', 'SUMIFS', 'AVERAGE'], answer: 1, why: 'SUMIFS adds up rows matching several conditions.' },
    { q: 'A lookup gives #N/A for some rows. What\'s a common cause?', options: ['The file is too big', 'Extra spaces or different spelling', 'The internet is down'], answer: 1, why: 'Lookups need exact matches; extra spaces are a classic cause.' },
    { q: 'How should you apply a cleaning formula?', options: ['Overwrite the original directly', 'New column first, check, then paste values', 'Delete the original first'], answer: 1, why: 'Keep the original until you\'ve checked the result.' },
    { q: 'Which chart shows change over twelve months best?', options: ['Pie chart', 'Line chart', 'Doughnut chart'], answer: 1, why: 'Line charts show trends over time.' },
    { q: 'An AI analysis gives you a total. What do you do?', options: ['Use it in your report', 'Verify it in your spreadsheet first', 'Round it up'], answer: 1, why: 'AI can misread data; always check numbers in the sheet.' },
    { q: 'What happened to the =COPILOT() function in Excel?', options: ['It was retired in September 2026', 'It became free for everyone', 'It works only on Mac'], answer: 0, why: 'Microsoft switched it off on 14 September 2026; use the Copilot button.' },
    { q: 'What should you do before uploading a spreadsheet to a chatbot?', options: ['Nothing', 'Remove columns with personal data you don\'t need', 'Add more customer details'], answer: 1, why: 'Share only what the task needs.' },
  ],
};
