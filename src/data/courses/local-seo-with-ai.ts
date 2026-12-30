import type { Course } from './types';

// Local SEO with AI. Checked 30 December 2026 against Google Business Profile Help:
// local ranking (answer/7091), guidelines (3038177), categories (7249669, 3039617: primary + up to 9 more),
// description (750 characters, no URLs), posts (7342169: posts older than six months are archived unless dated),
// reviews policy (3474122) and review link / QR code (16816815), performance metrics (9918094).
export const course: Course = {
  slug: 'local-seo-with-ai',
  checked: 'December 2026',
  example: 'Kostas, a plumber in Chania who works at customers\u2019 homes and wants more calls from people searching on Google',
  welcome: "When someone nearby searches “plumber near me” or “bakery open now”, Google shows a map with three businesses first. This course helps you give Google and your customers complete, accurate information so you have a fair chance of being one of them. You will check and fix your Google Business Profile, choose the right categories, write your description and services with AI, improve one page of your website, ask for reviews the right way, and track the calls, clicks and direction requests your profile brings. Nobody can promise a top position: distance to the searcher matters and you can\u2019t change it. What you can change is how complete, accurate and trusted your business looks.",
  before: [
    "A Google Business Profile you manage, or the details to create one (business name, address or service area, phone, hours)",
    "Your website if you have one (lesson 6 improves one page; you can skip it if you have no site)",
    "ChatGPT or Claude, free plan is enough",
    "About 2.5 hours, plus a few minutes a week afterwards",
  ],
  lessons: [
    // ---------------------------------------------------------------- 1
    {
      slug: 'how-local-search-works', title: 'How local search works, and what it can\u2019t promise', minutes: 12, free: true,
      goal: "know the three things Google uses to rank local businesses and which of them you can improve",
      blocks: [
        { t: 'story', who: 'Kostas', text: "Kostas has fixed pipes in Chania for 15 years. Most of his work comes from word of mouth, but younger customers tell him they “just googled a plumber”. When he searches himself, three competitors appear on the map and he doesn\u2019t. His profile has no hours, an old phone number and one photo of his van." },
        { t: 'p', text: "Google says local results are mainly based on three things: **relevance**, **distance** and **prominence**. [Google\u2019s own explanation](https://support.google.com/business/answer/7091) is short and worth reading once." },
        { t: 'table', head: ['Factor', 'What it means', 'Can you improve it?'], rows: [
          ['**Relevance**', 'How well your profile matches what the person searched for', 'Yes: complete, accurate categories, services and description'],
          ['**Distance**', 'How far you are from the person searching', 'No. You can only make sure your address or service area is right'],
          ['**Prominence**', 'How well known you are: reviews, rating, links and mentions around the web', 'Yes, slowly: honest reviews, replies, a good website, local mentions'],
        ] },
        { t: 'tip', kind: 'warn', text: "Be wary of anyone who guarantees “number 1 on Google Maps”. Distance alone means you will rank differently for someone across town. This course gives you a complete, honest profile and a routine, not a guarantee." },
        { t: 'p', text: "AI helps with the writing and checking: drafting your description, finding the words customers really use, answering reviews and planning posts. It can\u2019t know your real hours, prices or service area, so every fact comes from you." },
        { t: 'check', q: "A customer searches “plumber” from the other side of the city and Kostas doesn\u2019t appear. Which factor is most likely the reason?", options: ['His description is too short', 'Distance: other plumbers are closer to that customer', 'He has no posts this month'], answer: 1, why: "Distance is a strong factor and you can\u2019t change it. You can only make relevance and prominence as strong as possible." },
        { t: 'task', title: 'Search like a customer', text: "On your phone, search for your main service plus your town (for example “plumber Chania”) and for “[service] near me”. Note which businesses appear on the map, how many reviews they have, and whether you appear at all. Take a screenshot.", done: "you have a screenshot of today\u2019s results to compare with in lesson 10." },
      ],
    },
    // ---------------------------------------------------------------- 2
    {
      slug: 'check-your-profile', title: 'Check your Google Business Profile and fix missing details', minutes: 16,
      goal: "find and fix every missing or wrong basic detail on your profile",
      blocks: [
        { t: 'p', text: "Most local profiles lose customers on simple things: no hours, a wrong phone number, a website link that doesn\u2019t work. Fix these before writing anything clever." },
        { t: 'path', items: ['Search your business name on Google (signed in)', 'Your profile appears with editing buttons', 'Edit profile'] },
        { t: 'steps', id: 'basics', title: 'Check each basic detail', items: [
          { id: 'name', text: "**Name**: exactly as on your sign and documents. No extra words like “best plumber Chania”.", detail: "Adding keywords to the name breaks Google\u2019s guidelines and can get your profile suspended." },
          { id: 'address', text: "**Address or service area**: a shop or office customers visit shows its address. If you go to customers (like Kostas), set a service area and hide your home address." },
          { id: 'phone', text: "**Phone**: the number you actually answer. Call it from another phone to test." },
          { id: 'hours', text: "**Hours**: regular hours, plus special hours for holidays." },
          { id: 'website', text: "**Website**: open the link and check it loads on a phone." },
          { id: 'photos', text: "**Photos**: at least your logo, your work, the outside of your shop if customers visit, and you or your team." },
        ] },
        { t: 'prompt', title: 'Ask AI for a checklist of what you\u2019re missing', text: "I run a [type of business] in [town]. I will paste the details currently on my Google Business Profile. List which basic details are missing or look inconsistent (name, address or service area, phone, hours, website, photos, categories, description, services). Don\u2019t invent any details. For each problem, say what I should check.\n\n[paste your profile details]" },
        { t: 'tip', kind: 'tip', text: "Changing your name, address or main category can trigger a new verification. Change them only when they are actually wrong, and keep proof (a photo of your sign, an invoice) in case Google asks." },
        { t: 'fix', items: [
          { problem: "I can\u2019t find the edit buttons", fix: "Make sure you\u2019re signed in with the Google account that manages the profile. If someone else created it, ask them to add you as a manager, or request access from the profile page." },
          { problem: "There are two profiles for my business", fix: "One business should have one profile. Use Google\u2019s option to report a duplicate rather than creating a third." },
        ] },
        { t: 'check', q: "Kostas wants to change his profile name to “Kostas Plumbing \u2013 Best Emergency Plumber Chania”. Good idea?", options: ['Yes, keywords in the name help ranking', 'No: the name must match his real business name, or the profile risks suspension', 'Only if he also adds them to the description'], answer: 1, why: "Google\u2019s guidelines say the name must reflect the real-world name. Keywords belong in services and the description." },
        { t: 'task', title: 'Fix the basics', text: "Go through the checklist and fix every wrong or missing basic detail. Test the phone number and website link from your phone.", done: "name, address or service area, phone, hours, website and at least four photos are correct and complete." },
      ],
    },
    // ---------------------------------------------------------------- 3
    {
      slug: 'choose-categories', title: 'Choose the right primary and extra categories', minutes: 12,
      goal: "pick one primary category and only the extra categories that really describe your business",
      blocks: [
        { t: 'p', text: "Your **primary category** tells Google what you are. It has a big effect on which searches you appear in. You can add up to nine more, but [Google asks](https://support.google.com/business/answer/3038177) you to use the fewest categories that describe your core business." },
        { t: 'compare', bad: "Plumber, Heating contractor, Bathroom remodeler, Kitchen remodeler, Water heater installation service, Gas installation service, Air conditioning contractor (because they might bring searches)", good: "Primary: Plumber. Extra: Water heater installation service, Drainage service (things Kostas really does every week)", badLabel: 'Categories as keywords', goodLabel: 'Categories that describe the business' },
        { t: 'steps', id: 'cats', title: 'Choose your categories', items: [
          { id: 'search', text: "Search for your top three competitors on Google Maps and note the category shown under each name." },
          { id: 'primary', text: "Choose the most specific category for what most of your income comes from. That\u2019s your primary." },
          { id: 'extra', text: "Add an extra category only for a real department or regular service, not for something you did once." },
          { id: 'save', text: "Save, then check in a few days that the categories still show." },
        ] },
        { t: 'prompt', title: 'Ask AI to compare category options', text: "I run a [type of business] in [town]. Most of my income comes from [main service]. I also regularly do [other services]. Here are Google Business Profile categories I am considering: [list]. Which one fits best as the primary category and which extras really describe my business? Only use the categories I listed; if you think a better one exists, say so and tell me to check it exists in Google\u2019s list." },
        { t: 'tip', kind: 'warn', text: "The AI doesn\u2019t see Google\u2019s live category list, which changes. Only pick categories that appear when you type in the category box." },
        { t: 'check', q: "A café also sells a few jars of honey. Should it add “Honey farm” as a category?", options: ['Yes, more categories mean more searches', 'No: categories describe what the business is, not every product', 'Yes, as the primary category'], answer: 1, why: "Use categories for what you really are. Products can go in the products or services section." },
        { t: 'task', title: 'Set your categories', text: "Choose one primary category and at most a few extra ones that really match your regular work. Save them.", done: "your profile has a specific primary category and only extras you can justify." },
      ],
    },
    // ---------------------------------------------------------------- 4
    {
      slug: 'description-and-services', title: 'Write your description and services with AI', minutes: 16,
      goal: "publish a clear 750-character description and a complete list of services in your customers\u2019 words",
      blocks: [
        { t: 'p', text: "Your description can be up to **750 characters**. It shouldn\u2019t contain links, prices that change often, or a list of keywords. Write it for a person deciding whether to call you." },
        { t: 'template', id: 'desc-facts', title: 'Your facts first', fields: [
          { key: 'what', label: 'What you do, in one sentence', placeholder: 'e.g. Plumbing repairs and installations for homes and small shops' },
          { key: 'where', label: 'Where you work', placeholder: 'e.g. Chania town and villages within 25 km' },
          { key: 'special', label: 'What makes you different (true and checkable)', placeholder: 'e.g. 15 years experience, same-day visits for leaks, fixed price quoted before work starts' },
          { key: 'years', label: 'How long you have been in business', placeholder: 'e.g. Since 2011' },
        ], output: "Write a Google Business Profile description, under 700 characters, for this business. Use only these facts and do not add any others: What: {what}. Area: {where}. Different because: {special}. In business: {years}. Plain, friendly, no keyword lists, no links, no superlatives like “best” or “number 1”, no prices." },
        { t: 'h', text: 'Services' },
        { t: 'p', text: "Add each service separately with a short description. This is where words like “leak repair” or “boiler service” belong, because they describe what you really do." },
        { t: 'prompt', title: 'Turn your service list into short descriptions', text: "Here are the services I offer: [list each service, what is included, and anything you do NOT do]. For each one, write a description under 300 characters that a customer understands. Use only what I wrote. If something is unclear, ask me instead of guessing." },
        { t: 'tip', kind: 'tip', text: "Count the characters before you paste: Google rejects descriptions that are too long. Most AI answers are a bit longer than asked, so ask for 700 to leave room." },
        { t: 'check', q: "The AI writes: “Chania\u2019s best and cheapest plumber, available 24/7.” Kostas doesn\u2019t work nights. What should he do?", options: ['Keep it, it sounds good', 'Remove every claim that isn\u2019t true or can\u2019t be checked, then re-check the facts', 'Just remove “cheapest”'], answer: 1, why: "A false claim like 24/7 brings angry calls and bad reviews. Only publish what is true." },
        { t: 'task', title: 'Publish your description and services', text: "Use the template to draft your description, edit it until every word is true, check it is under 750 characters, and publish it. Add at least five services with short descriptions.", done: "your description and five services are live on your profile." },
      ],
    },
    // ---------------------------------------------------------------- 5
    {
      slug: 'customer-search-phrases', title: 'Find the phrases real customers use', minutes: 14,
      goal: "build a list of 15 local search phrases taken from real customer questions",
      blocks: [
        { t: 'p', text: "Customers don\u2019t search the way businesses talk. Kostas says “sanitary installations”; his customers type “toilet keeps running” or “water heater leaking Chania”. The best source of words is your own customers." },
        { t: 'steps', id: 'sources', title: 'Collect real phrases from', items: [
          { id: 'messages', text: "Your last 20 messages, emails and call notes: what did people ask for, in their words?" },
          { id: 'reviews', text: "Your reviews and your competitors\u2019 reviews: which jobs do people mention?" },
          { id: 'searches', text: "Your profile\u2019s **Performance** page: the searches people used to find you (updated monthly)." },
          { id: 'google', text: "Google itself: type the start of a phrase and note the suggestions, and the “People also ask” questions." },
        ] },
        { t: 'prompt', title: 'Group the phrases', text: "Here are phrases and questions my customers used: [paste]. Group them by service. For each group, list the exact phrases customers used, keeping their words, and add the town or area if they mentioned one. Don\u2019t add phrases that aren\u2019t in my list. Then point out which services customers ask about that are missing from my services list: [paste your services]." },
        { t: 'tip', kind: 'tip', text: "Remove names, phone numbers and addresses from messages before you paste them into AI. You only need the question, not the person." },
        { t: 'check', q: "Which list is most useful for Kostas?", options: ['“Plumbing services”, “sanitary solutions”, “professional plumber”', '“Water heater leaking”, “blocked drain Chania”, “toilet keeps running”', '“Best plumber”, “cheap plumber”, “plumber number 1”'], answer: 1, why: "Real problems in customers\u2019 words match real searches and make good services, FAQs and posts." },
        { t: 'task', title: 'Make your phrase list', text: "Collect at least 15 real phrases from your messages, reviews and Performance page, and group them by service with AI.", done: "you have 15 grouped phrases. You will use them in lessons 6, 7 and 9." },
      ],
    },
    // ---------------------------------------------------------------- 6
    {
      slug: 'improve-a-service-page', title: 'Improve one service page with local information', minutes: 16,
      goal: "rewrite one service page on your website so it answers a local customer\u2019s questions",
      blocks: [
        { t: 'p', text: "Your profile links to your website, and Google also looks at what your site says. One clear page per main service helps more than a long page about everything. No website? Skip to lesson 7; you can come back later." },
        { t: 'table', head: ['A good local service page has', 'Example for Kostas'], rows: [
          ['A title saying the service and the area', 'Water heater repair and installation in Chania'],
          ['What\u2019s included and what isn\u2019t', 'Electric and solar heaters; no gas boilers'],
          ['The areas you cover', 'Chania town, Souda, Akrotiri, villages within 25 km'],
          ['How it works and how fast', 'Call, photo of the problem on WhatsApp, visit usually within 2 days'],
          ['How pricing works', 'Visit fee and a fixed price quoted before work starts'],
          ['Real photos of your work', 'Before and after photos (with the customer\u2019s permission)'],
          ['One clear way to contact you', 'A call button and a WhatsApp link'],
        ] },
        { t: 'prompt', title: 'Draft the page', text: "Write a service page for my website about [service] in [area]. Use only these facts: [what\u2019s included, what isn\u2019t, areas, how fast, how pricing works, years in business]. Use these customer phrases naturally where they fit: [3\u20135 phrases from lesson 5]. Structure: title with service and area, short intro, what\u2019s included, areas covered, how it works, pricing, FAQ (I\u2019ll add it in lesson 7), contact. No claims I didn\u2019t give you. No fake reviews or numbers." },
        { t: 'tip', kind: 'warn', text: "Don\u2019t create one page per village with the same text and the town name swapped. That reads as spam to people and to Google. One honest page listing your areas is better." },
        { t: 'check', q: "Which page title is better?", options: ['Services', 'Water heater repair and installation in Chania', 'Best cheap plumber Chania Souda Akrotiri Kounoupidiana water heater boiler'], answer: 1, why: "It says the service and the area in plain words, without stuffing." },
        { t: 'task', title: 'Publish one improved page', text: "Pick the service that brings most of your income and rewrite its page with the prompt. Check every fact, add real photos, and publish.", done: "one service page is live with the service, area, what\u2019s included, pricing method and a clear contact button." },
      ],
    },
    // ---------------------------------------------------------------- 7
    {
      slug: 'faqs-and-business-details', title: 'Add FAQs and accurate business details to your site', minutes: 14,
      goal: "add five real FAQs and make sure your website\u2019s name, address and phone match your profile",
      blocks: [
        { t: 'p', text: "Every place that shows your business should give the same name, address and phone number: your profile, your website, Facebook, directories. Different numbers in different places confuse customers and make Google less sure of your details." },
        { t: 'steps', id: 'nap', title: 'Make your details match', items: [
          { id: 'list', text: "Write your exact name, address (or area) and phone as on your profile." },
          { id: 'site', text: "Check your website footer and contact page." },
          { id: 'social', text: "Check Facebook, Instagram and any directory listing you can edit." },
          { id: 'fix', text: "Fix every mismatch, especially old phone numbers." },
        ] },
        { t: 'h', text: 'FAQs from real questions' },
        { t: 'prompt', title: 'Turn real questions into FAQs', text: "From these customer questions [paste from lesson 5], pick the five most common. Write a short, honest answer to each using only these facts: [your facts]. If I haven\u2019t given you the answer, write “ANSWER NEEDED” instead of guessing." },
        { t: 'h', text: 'Business details for search engines (optional)' },
        { t: 'p', text: "Websites can include hidden “structured data” (LocalBusiness) that states your name, address, phone and hours in a format search engines read. If someone else built your site, ask them to add it with your real details. Every detail must also be visible on the page. It helps Google read your details; it doesn\u2019t guarantee anything." },
        { t: 'tip', kind: 'warn', text: "Never add star ratings or reviews to structured data unless they are real reviews shown on that page. Fake or copied ratings break Google\u2019s rules." },
        { t: 'check', q: "Kostas\u2019s website footer shows his old mobile number. What\u2019s the risk?", options: ['None, Google only reads the profile', 'Customers call a dead number, and his details look inconsistent across the web', 'Only that the website looks old'], answer: 1, why: "Matching details everywhere helps customers reach you and helps Google trust your information." },
        { t: 'task', title: 'Match your details and add FAQs', text: "Fix every mismatch in name, address and phone you can find, and add five real FAQs with checked answers to your website (or to your service page).", done: "your details match everywhere you control, and five FAQs are live." },
      ],
    },
    // ---------------------------------------------------------------- 8
    {
      slug: 'reviews', title: 'Ask for honest reviews and reply to them', minutes: 16,
      goal: "set up a fair review request routine and reply to your recent reviews",
      blocks: [
        { t: 'p', text: "Reviews help customers choose and help prominence. [Google\u2019s policy](https://support.google.com/business/answer/3474122) is strict: you may ask every customer for a review, but you may not buy them, reward them or steer them." },
        { t: 'table', head: ['Allowed', 'Not allowed'], rows: [
          ['Asking every customer the same neutral way', 'Asking only the customers you think are happy'],
          ['Sending your review link or QR code', 'Offering a discount, gift or entry to a draw for a review'],
          ['Replying to every review, good and bad', 'Asking for a specific star rating or specific words'],
          ['Reporting a review that breaks Google\u2019s rules', 'Writing reviews yourself, or asking staff and family to'],
        ] },
        { t: 'path', items: ['Your profile on Google Search', 'Read reviews', 'Get more reviews', 'Copy the link or download the QR code'] },
        { t: 'p', text: "The QR code can only be made on a computer, not on the phone. Put the link in your invoice email or WhatsApp message after the job, and the QR code on your receipts or counter." },
        { t: 'prompt', title: 'Draft a neutral review request', text: "Write a short WhatsApp message I can send to every customer after a job. Thank them, and ask if they would share their honest experience on Google using this link: [link]. Don\u2019t mention stars, don\u2019t offer anything in return, don\u2019t suggest what to write. Under 40 words." },
        { t: 'prompt', title: 'Reply to a review', text: "Help me reply to this Google review: [paste review, without the customer\u2019s full name]. Facts about what happened: [your facts]. Thank them, respond to their specific point, stay calm and polite. If it\u2019s negative, don\u2019t argue or share private details; offer to talk by phone. Under 80 words. No keywords or promotion." },
        { t: 'tip', kind: 'tip', text: "Reply to a bad review within a day or two, once you\u2019ve calmed down. Future customers read your reply more than the complaint." },
        { t: 'check', q: "Kostas wants to give €10 off the next visit to customers who leave a review. Is that OK?", options: ['Yes, if he asks everyone', 'No: any reward for a review is against Google\u2019s policy, even for honest reviews', 'Yes, if the review is honest'], answer: 1, why: "Incentives in exchange for reviews are prohibited, and Google can remove reviews or restrict the profile." },
        { t: 'task', title: 'Start your review routine', text: "Copy your review link, write your neutral request message, and send it to your last 10 customers. Reply to every review from the last three months.", done: "your request message is saved, 10 requests are sent, and every recent review has a reply." },
      ],
    },
    // ---------------------------------------------------------------- 9
    {
      slug: 'post-plan', title: 'Make a simple monthly post plan', minutes: 12,
      goal: "plan four Google Business Profile posts for next month and publish the first",
      blocks: [
        { t: 'p', text: "Posts show on your profile in Search and Maps. There are three types: **Updates**, **Offers** (with start and end dates) and **Events**. [Google archives posts older than six months](https://support.google.com/business/answer/7342169) unless they have a date range, so a few posts a month keeps your profile looking alive." },
        { t: 'path', items: ['Your Business Profile', 'Posts (or Add update)', 'Choose Update, Offer or Event', 'Add photo, text and a button'] },
        { t: 'table', head: ['Week', 'Post idea for Kostas', 'Type'], rows: [
          ['1', 'Before and after of a water heater swap (real photos)', 'Update'],
          ['2', 'Tip: what to do when a pipe leaks before the plumber arrives', 'Update'],
          ['3', 'Autumn heater check for a fixed price (real offer, real end date)', 'Offer'],
          ['4', 'Answer to a common question from lesson 5', 'Update'],
        ] },
        { t: 'prompt', title: 'Draft a month of posts', text: "Plan four Google Business Profile posts for next month for my [business] in [town]. Use these real things: [recent jobs, a real offer with dates if any, common questions from lesson 5]. Each post under 300 characters, one clear action (call, book, learn more). No phone numbers in the text (Google may reject them), no fake offers, no claims I didn\u2019t give you." },
        { t: 'tip', kind: 'warn', text: "Only post offers you really run, with the real end date. A fake “today only” offer is misleading to customers." },
        { t: 'check', q: "Why should Kostas leave his phone number out of the post text?", options: ['It looks unprofessional', 'Google may reject posts that include a phone number; the call button uses the profile\u2019s number', 'Phone numbers are private'], answer: 1, why: "Google\u2019s help says posts with phone numbers in the text may be rejected. Use the Call button instead." },
        { t: 'task', title: 'Plan and publish', text: "Draft four posts for next month with the prompt, add a real photo to each, and publish the first one today.", done: "four posts are planned and one is live." },
      ],
    },
    // ---------------------------------------------------------------- 10
    {
      slug: 'track-results', title: 'Track calls, clicks, directions and enquiries', minutes: 14,
      goal: "set up a monthly 15-minute check of the numbers that show whether your profile brings customers",
      blocks: [
        { t: 'p', text: "Your profile\u2019s **Performance** page shows how people interacted with it. [Google lists](https://support.google.com/business/answer/9918094) calls, website clicks, direction requests, messages and the searches people used. Only metrics that apply to your business appear." },
        { t: 'table', head: ['Number', 'What it tells you', 'Watch out'], rows: [
          ['**Calls**', 'People who tapped Call on your profile', 'People who copy your number and dial it themselves aren\u2019t counted'],
          ['**Website clicks**', 'People who tapped through to your site', 'Check your service page is ready for them'],
          ['**Directions**', 'People who asked how to get to you', 'Mostly useful for shops and offices customers visit'],
          ['**Searches**', 'The words people used to find you', 'Updated at the start of each month'],
        ] },
        { t: 'p', text: "Google\u2019s numbers aren\u2019t the whole picture. The best check is the simplest: **ask every new customer how they found you** and write it down." },
        { t: 'template', id: 'monthly', title: 'Your monthly check', fields: [
          { key: 'month', label: 'Month', placeholder: 'e.g. January' },
          { key: 'calls', label: 'Calls from profile', placeholder: 'e.g. 18' },
          { key: 'clicks', label: 'Website clicks', placeholder: 'e.g. 25' },
          { key: 'asked', label: 'New customers who said “Google”', placeholder: 'e.g. 6' },
          { key: 'reviews', label: 'New reviews this month', placeholder: 'e.g. 3' },
        ], output: "{month}: {calls} calls and {clicks} website clicks from my profile, {asked} new customers said they found me on Google, {reviews} new reviews. Next month I will change one thing: ____." },
        { t: 'prompt', title: 'Read your month', text: "Here are my Google Business Profile numbers for the last three months: [paste]. And how many new customers said they found me on Google: [numbers]. In plain words: what changed, what might explain it, and one thing to try next month. Don\u2019t guess causes you can\u2019t see in the numbers; say what I would need to check." },
        { t: 'check', q: "Calls from the profile went up from 12 to 20 this month. Kostas also got a big newspaper mention. What can he conclude?", options: ['The new description caused it', 'Calls went up; the cause isn\u2019t certain, so he asks new callers how they found him', 'The posts doubled his calls'], answer: 1, why: "Numbers show what changed, not why. Asking customers fills the gap." },
        { t: 'task', title: 'Do your first monthly check', text: "Open Performance, fill in the template for last month, and repeat your search from lesson 1 to compare the results. Put a 15-minute reminder in your calendar for the first Monday of every month.", done: "your first monthly check is written down, and the reminder is in your calendar." },
        { t: 'next', items: ["Ask a local partner (a supplier, a hardware shop, a local news site) if they would link to your service page.", "Add a second service page using lesson 6."] },
      ],
    },
  ],
  quiz: [
    { q: "Which of Google\u2019s three local ranking factors can you NOT change?", options: ['Relevance', 'Prominence', 'Distance'], answer: 2, why: "Distance to the searcher is fixed. Work on relevance and prominence." },
    { q: "A gym wants to rename its profile “FitZone \u2013 Best Gym & Personal Trainer Heraklion”. What do you advise?", options: ['Use the real business name only; put services in the services section', 'Do it, keywords in the name help', 'Add the keywords to the address instead'], answer: 0, why: "Keywords in the name break the guidelines and can get the profile suspended." },
    { q: "A bakery also sells coffee to take away. How should it set categories?", options: ['Ten categories to catch every search', 'Primary “Bakery”, extra “Coffee shop” only if it\u2019s a real regular part of the business', 'Primary “Coffee shop” because more people search for coffee'], answer: 1, why: "The primary describes what the business mainly is; extras only for real parts of it." },
    { q: "The AI-written description says “open 24/7” but the business closes at 8pm. What do you do?", options: ['Remove the claim and check every other fact before publishing', 'Keep it, nobody checks', 'Change it to “open late”'], answer: 0, why: "Only publish facts that are true. False claims cost trust and reviews." },
    { q: "Which source gives the most useful local search phrases?", options: ['A list of popular keywords from a blog', 'Your competitors\u2019 business names', 'Your customers\u2019 own messages, reviews and your Performance searches'], answer: 2, why: "Real customer words match real searches." },
    { q: "A salon wants to send review requests only to clients who looked happy. Is that allowed?", options: ['Yes, it\u2019s their choice', 'No: selectively asking happy customers is against Google\u2019s policy', 'Yes, if there is no reward'], answer: 1, why: "Ask every customer the same neutral way." },
    { q: "A customer leaves a one-star review that includes a false accusation. What is the best first step?", options: ['A calm, polite reply that sticks to the facts, and report the review if it breaks Google\u2019s rules', 'Reply with the customer\u2019s booking details to prove them wrong', 'Ask friends to leave five-star reviews to balance it'], answer: 0, why: "Stay polite, never share private details, and report only real policy violations." },
    { q: "A post includes the business phone number in the text and gets rejected. What should you do?", options: ['Write the number with spaces to trick the filter', 'Remove the number and use the post\u2019s Call button', 'Stop posting'], answer: 1, why: "Google may reject posts with phone numbers in the text." },
    { q: "Website clicks went up 40% this month. What should you check first?", options: ['Nothing, it\u2019s good news', 'Whether you should raise prices', 'Whether enquiries and new customers also went up, and ask new customers how they found you'], answer: 2, why: "Clicks matter only if they turn into customers; asking fills the gaps in the numbers." },
  ],
};
