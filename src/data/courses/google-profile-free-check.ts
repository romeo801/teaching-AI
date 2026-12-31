import type { Course } from './types';

// Free mini course (needs a free account). A short version of the first lessons of Local SEO with AI.
// Checked 30 December 2026 against Google Business Profile Help (guidelines 3038177, reviews policy 3474122,
// performance metrics 9918094).
export const course: Course = {
  slug: 'google-profile-free-check',
  checked: 'December 2026',
  example: 'Kostas, a plumber in Chania who wants more calls from people searching on Google',
  welcome: "When people nearby search for what you do, Google shows a map with a few businesses first. In three short lessons you check your Google Business Profile the way a customer sees it, fix the details that most often cost local businesses calls, and start asking for reviews the right way. It\u2019s free: sign in with your email to save your progress.",
  before: [
    "A Google Business Profile you manage (or the details to create one)",
    "ChatGPT or Claude, free plan is enough",
    "About 30 minutes",
  ],
  lessons: [
    {
      slug: 'see-it-like-a-customer', title: 'See your profile the way customers do', minutes: 8, free: true,
      goal: "search for your business like a customer and write down what\u2019s missing",
      blocks: [
        { t: 'story', who: 'Kostas', text: "Kostas has fixed pipes in Chania for 15 years. When he searches “plumber Chania” on his phone, three competitors appear on the map. He doesn\u2019t. His own profile has no hours and an old phone number." },
        { t: 'p', text: "Google says local results depend mainly on relevance, distance and prominence. You can\u2019t change your distance from the person searching, but you can make your profile complete and trustworthy." },
        { t: 'steps', id: 'look', title: 'Look like a customer', items: [
          { id: 'search', text: "On your phone, search for your main service plus your town, and for “[service] near me”." },
          { id: 'shot', text: "Take a screenshot of the map results." },
          { id: 'open', text: "Open your own profile (search your business name) and note: hours, phone, website, photos, number of reviews." },
          { id: 'compare', text: "Compare with the top three: what do they have that you don\u2019t?" },
        ] },
        { t: 'check', q: "Which of these can Kostas improve?", options: ['How far he is from each customer', 'Missing hours and an old phone number', 'Where his competitors are'], answer: 1, why: "Complete, correct details are fully in your control." },
        { t: 'task', title: 'Write your gap list', text: "Write down everything your profile is missing compared with the top three results.", done: "you have a screenshot and a list of what\u2019s missing." },
      ],
    },
    {
      slug: 'fix-the-five-details', title: 'Fix the five details that cost calls', minutes: 12,
      goal: "fix hours, phone, categories, description and photos on your profile",
      blocks: [
        { t: 'steps', id: 'five', title: 'The five details', items: [
          { id: 'hours', text: "**Hours**, including holidays. People don\u2019t call a business that might be closed." },
          { id: 'phone', text: "**Phone**: the number you answer. Call it from another phone to test." },
          { id: 'category', text: "**Primary category**: the most specific one for what most of your income comes from (e.g. Plumber).", detail: "Add extra categories only for things you really do regularly." },
          { id: 'desc', text: "**Description**: up to 750 characters, plain and true, no links or keyword lists." },
          { id: 'photos', text: "**Photos**: your work, your shop if customers visit, and you or your team." },
        ] },
        { t: 'tip', kind: 'warn', text: "Keep your business name exactly as on your sign. Adding words like “best plumber Chania” to the name breaks Google\u2019s guidelines and can get the profile suspended." },
        { t: 'prompt', title: 'Write your description', text: "Write a Google Business Profile description, under 700 characters, for my business. Use only these facts: what I do: [ ], where I work: [ ], what makes me different (true and checkable): [ ], in business since: [ ]. Plain and friendly, no links, no prices, no words like “best” or “number 1”." },
        { t: 'check', q: "The AI writes “available 24/7”, but Kostas stops at 8pm. What should he do?", options: ['Keep it, it sounds good', 'Remove it and check every other fact', 'Change it to “available late”'], answer: 1, why: "A false claim brings angry calls and bad reviews." },
        { t: 'task', title: 'Fix the five', text: "Fix all five details on your profile today.", done: "hours, phone, primary category, description and at least four photos are correct." },
      ],
    },
    {
      slug: 'reviews-and-one-number', title: 'Ask for reviews the right way and watch one number', minutes: 10,
      goal: "send your first review requests and know which number to check each month",
      blocks: [
        { t: 'p', text: "You may ask every customer for a review. You may not reward reviews, ask only happy customers, or ask for a specific star rating. [Google\u2019s policy](https://support.google.com/business/answer/3474122) is strict." },
        { t: 'path', items: ['Your profile on Google Search', 'Read reviews', 'Get more reviews', 'Copy the link'] },
        { t: 'prompt', title: 'A neutral review request', text: "Write a short WhatsApp message I can send to every customer after a job. Thank them, and ask if they would share their honest experience on Google using this link: [link]. Don\u2019t mention stars or offer anything in return. Under 40 words." },
        { t: 'p', text: "Then check one number once a month: **calls** from your profile, on the Performance page. And ask new customers how they found you." },
        { t: 'check', q: "Kostas wants to give €10 off to customers who leave a review. OK?", options: ['Yes, if the review is honest', 'No: any reward for a review breaks Google\u2019s policy', 'Yes, if he asks everyone'], answer: 1, why: "Incentives for reviews are prohibited." },
        { t: 'task', title: 'Send five requests', text: "Copy your review link, write your request message, and send it to your last five customers.", done: "five review requests are sent and you know where to find your calls number." },
        { t: 'next', items: ["Go further with Local SEO with AI: services, a better website page, customer search phrases, posts and a monthly routine, in 10 lessons."] },
      ],
    },
  ],
  quiz: [
    { q: "Which local ranking factor can you not change?", options: ['Distance to the person searching', 'Your description', 'Your photos'], answer: 0, why: "Distance is fixed; the rest you can improve." },
    { q: "Where do words like “leak repair” belong?", options: ['In your business name', 'In your services and description', 'Nowhere'], answer: 1, why: "Keywords in the name break the guidelines." },
    { q: "Which review request is allowed?", options: ['Asking only happy customers', 'Asking every customer the same neutral way', 'Offering a discount for a review'], answer: 1, why: "Ask everyone, reward nobody." },
    { q: "Which number shows best whether your profile brings work?", options: ['Calls from the profile, plus asking customers', 'Photo views', 'Number of posts'], answer: 0, why: "Calls and real customers matter most." },
  ],
};
