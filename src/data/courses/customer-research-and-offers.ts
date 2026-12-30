import type { Course } from './types';

// Customer research and offers with AI. Method course: no tool-specific click paths beyond ChatGPT/Claude
// and Google Forms. Checked 30 December 2026. Pricing rules referenced: EU 30-day prior price rule for
// announced price reductions (Directive 98/6/EC as amended by 2019/2161).
export const course: Course = {
  slug: 'customer-research-and-offers',
  checked: 'December 2026',
  example: 'Petra, who runs small Greek cooking classes for visitors in Rhodes and wants more bookings outside the summer months',
  welcome: "Most marketing fails before the first word is written, because the offer is vague: “cooking classes”, “web design”, “consulting”. In this course you turn what your customers actually say into one clear offer and a landing page message. You collect reviews and feedback, let AI find the patterns, separate what you know from what you guess, look at competitors fairly, and write an offer with a clear result, scope, price and limits. Then you test the message with five real people before you spend money promoting it.",
  before: [
    "A product or service you already sell, or are about to sell",
    "Customer feedback you can find: reviews, emails, messages, notes from calls (even 10 is enough)",
    "ChatGPT or Claude, free plan is enough",
    "A free Google account if you want to send a short survey (optional)",
    "About 2.5 hours, plus a few days to hear back from the five people in lesson 9",
  ],
  lessons: [
    // ---------------------------------------------------------------- 1
    {
      slug: 'one-product-one-group', title: 'Choose one product and one group', minutes: 12, free: true,
      goal: "pick the one product and the one group of customers this course will focus on",
      blocks: [
        { t: 'story', who: 'Petra', text: "Petra runs Greek cooking classes in her kitchen in Rhodes. Summer is full. From October to April she has almost no bookings. Her website says “Cooking classes for everyone”. She has tried discounts, which filled a few places but with people who didn\u2019t return or recommend her." },
        { t: 'p', text: "An offer for “everyone” speaks to no one. Pick **one product** and **one group** for now. You can repeat the course for others later." },
        { t: 'table', head: ['Too wide', 'Focused'], rows: [
          ['Cooking classes for everyone', 'Half-day Greek cooking class for cruise and winter visitors'],
          ['Web design for businesses', 'One-page websites for local tradespeople'],
          ['Bookkeeping services', 'Monthly bookkeeping for freelancers in their first two years'],
        ] },
        { t: 'prompt', title: 'Find your best group', text: "I sell [product or service]. Here is what I know about my past customers, without names: [who they were, why they bought, which ones were happiest, which ones came back or recommended me]. Suggest three customer groups I could focus on. For each: why they might need this, how I could reach them, and what I would need to check. Only use what I told you; mark guesses as guesses." },
        { t: 'tip', kind: 'tip', text: "Pick the group you can reach and enjoy working with, not only the biggest. Petra picks winter visitors from cruise ships and city breaks, because they come all year and book short activities." },
        { t: 'check', q: "Which focus will make Petra\u2019s research most useful?", options: ['Everyone who likes food', 'Winter visitors who book half-day activities', 'Locals, tourists, schools and companies all at once'], answer: 1, why: "One clear group means feedback, competitors and messages can all be compared." },
        { t: 'task', title: 'Choose your focus', text: "Write one sentence: “This course is about [product] for [group].”", done: "you have one product and one group written down." },
      ],
    },
    // ---------------------------------------------------------------- 2
    {
      slug: 'collect-feedback', title: 'Collect reviews and feedback, without personal details', minutes: 14,
      goal: "gather 20 or more pieces of real customer feedback in one anonymous document",
      blocks: [
        { t: 'p', text: "Your best research is already written: reviews, thank-you messages, complaints and questions. Collect them into one document." },
        { t: 'steps', id: 'collect', title: 'Where to look', items: [
          { id: 'reviews', text: "Your Google, TripAdvisor, Facebook or marketplace reviews." },
          { id: 'messages', text: "Emails, WhatsApp and Instagram messages from before and after people bought." },
          { id: 'questions', text: "Questions people asked before buying, and why some didn\u2019t buy." },
          { id: 'notes', text: "Your own notes from calls or conversations." },
        ] },
        { t: 'tip', kind: 'warn', text: "Before you paste feedback into AI, remove names, email addresses, phone numbers, booking numbers and anything that identifies a person. Keep only what they said." },
        { t: 'h', text: 'Not enough feedback? Ask' },
        { t: 'p', text: "Send a short survey to past customers with three open questions. A free Google Form is enough." },
        { t: 'list', ordered: true, items: [
          "What made you decide to book (or buy)?",
          "What almost stopped you?",
          "How would you describe it to a friend?",
        ] },
        { t: 'tip', kind: 'tip', text: "Only send the survey to people you are allowed to email (for example, past customers about your own service), and say it takes 2 minutes. Don\u2019t offer a reward that makes people say what you want to hear." },
        { t: 'check', q: "Which piece of feedback is most useful for research?", options: ['“5 stars”', '“I almost didn\u2019t book because I wasn\u2019t sure I could manage it with my bad knee, but there were chairs and we sat most of the time.”', '“Great!!!”'], answer: 1, why: "It shows a real worry before buying and what solved it. That\u2019s gold for your offer." },
        { t: 'task', title: 'Build your feedback document', text: "Collect at least 20 pieces of feedback into one document, with all personal details removed.", done: "you have one anonymous document with 20 or more real quotes and questions." },
      ],
    },
    // ---------------------------------------------------------------- 3
    {
      slug: 'find-patterns', title: 'Group common questions, wins and complaints', minutes: 14,
      goal: "turn your feedback into a short list of patterns with real quotes",
      blocks: [
        { t: 'p', text: "AI is good at sorting a lot of text into groups. Your job is to check the groups are really in the text." },
        { t: 'prompt', title: 'Find the patterns', text: "Below is anonymous customer feedback about my [product] for [group]. Group it into: 1) reasons they bought, 2) worries before buying, 3) what they liked most, 4) complaints or disappointments, 5) words they use to describe it. For each group, list the pattern, how many pieces of feedback mention it, and 2 exact quotes. Use only the feedback below. If a group has no evidence, say so.\n\n[paste feedback]" },
        { t: 'steps', id: 'verify', title: 'Check the AI\u2019s work', items: [
          { id: 'quotes', text: "Search your document for each quote. Is it really there, word for word?" },
          { id: 'counts', text: "Spot-check one count: does the pattern really appear that often?" },
          { id: 'missing', text: "Is anything you remember from customers missing? Add it." },
        ] },
        { t: 'story', who: 'Petra', text: "The biggest pattern in Petra\u2019s feedback isn\u2019t the food. Eleven people mention “felt like visiting a Greek family” and seven say they were worried a class would be “too touristy”. Nobody mentions price as a reason to book." },
        { t: 'check', q: "The AI says “price” is the main reason people book, with a quote. Petra can\u2019t find that quote in her document. What now?", options: ['Trust the AI, it read everything', 'Treat the pattern as unproven, find the real quotes, and fix the summary', 'Lower her prices'], answer: 1, why: "AI can invent quotes. A pattern counts only if you find it in your own feedback." },
        { t: 'task', title: 'Write your patterns', text: "Run the prompt, check every quote exists, and keep a list of the top five patterns with their real quotes.", done: "you have five checked patterns, each with real quotes." },
      ],
    },
    // ---------------------------------------------------------------- 4
    {
      slug: 'evidence-or-guess', title: 'Separate evidence from assumptions', minutes: 12,
      goal: "know which beliefs about your customers are proven and which still need testing",
      blocks: [
        { t: 'p', text: "Every business owner has beliefs about customers: “they want it cheaper”, “they need it faster”. Some are true. Some are only what we fear. Mark the difference before building an offer on them." },
        { t: 'table', head: ['Belief', 'Evidence', 'Status'], rows: [
          ['Visitors want an authentic family feel', '11 reviews mention it', '**Evidence**'],
          ['People worry it will be too touristy', '7 messages before booking', '**Evidence**'],
          ['People book because it\u2019s cheap', 'No feedback mentions price', '**Guess, probably wrong**'],
          ['Cruise visitors need to finish by 2pm', 'Petra thinks so; nobody said it', '**Guess, test in lesson 9**'],
        ] },
        { t: 'prompt', title: 'Challenge your beliefs', text: "Here are my beliefs about my customers: [list]. Here are the patterns from real feedback: [paste from lesson 3]. For each belief, say whether the feedback supports it, contradicts it, or says nothing. Be direct. For beliefs with no evidence, suggest one simple way I could test them with real customers." },
        { t: 'tip', kind: 'tip', text: "The most expensive mistake is a confident guess. A belief marked “test” is fine; a belief you\u2019ve forgotten is a guess is not." },
        { t: 'check', q: "Petra believes winter visitors want a cheaper class. No feedback mentions price. What should she do?", options: ['Lower the price for winter', 'Mark it as a guess and test it before changing anything', 'Ignore price completely forever'], answer: 1, why: "With no evidence, it\u2019s a guess to test, not a fact to act on." },
        { t: 'task', title: 'Sort your beliefs', text: "List five beliefs about your customers and mark each as evidence or guess, using your patterns.", done: "every belief is marked, and each guess has a way to test it." },
      ],
    },
    // ---------------------------------------------------------------- 5
    {
      slug: 'competitors', title: 'Research competitors using public information', minutes: 14,
      goal: "compare three competitors\u2019 offers and find a gap you can honestly fill",
      blocks: [
        { t: 'p', text: "Look at what customers see when they compare you: competitors\u2019 websites, listings, prices and reviews. Use only public information, and never copy their words." },
        { t: 'template', id: 'comp', title: 'One line per competitor', fields: [
          { key: 'name', label: 'Competitor', placeholder: 'e.g. Rhodes Cooking Experience' },
          { key: 'promise', label: 'What they promise', placeholder: 'e.g. Learn 5 dishes in a modern kitchen' },
          { key: 'price', label: 'Price and what\u2019s included', placeholder: 'e.g. €85, 4 hours, lunch and wine' },
          { key: 'praise', label: 'What their reviews praise', placeholder: 'e.g. Fun chef, great view' },
          { key: 'complain', label: 'What their reviews complain about', placeholder: 'e.g. Big groups, felt rushed' },
        ], output: "{name}: promises {promise}. {price}. Reviews praise: {praise}. Complaints: {complain}." },
        { t: 'prompt', title: 'Find the gap', text: "Here are three competitors [paste the three lines] and my customers\u2019 top patterns [paste from lesson 3]. What do customers value that competitors don\u2019t clearly offer, or get complaints about? Suggest two honest ways my offer could be different, based only on this information. Don\u2019t suggest copying any competitor\u2019s wording." },
        { t: 'tip', kind: 'warn', text: "Don\u2019t pretend to be a customer to get competitors\u2019 private prices, and don\u2019t post fake reviews. Public information is enough." },
        { t: 'story', who: 'Petra', text: "Two competitors run classes for 12 to 20 people and get reviews like “felt rushed”. Petra takes at most 6 guests in her own kitchen. That\u2019s her honest difference, and it matches what her customers love." },
        { t: 'check', q: "Which is a fair gap for Petra to use?", options: ['Copy the best competitor\u2019s description and lower the price', 'Small groups in a real family kitchen, which customers praise and competitors\u2019 reviews say is missing', 'Claim to be “the only authentic class in Rhodes”'], answer: 1, why: "It\u2019s true, it matches customer evidence, and it\u2019s different from competitors." },
        { t: 'task', title: 'Compare three competitors', text: "Fill in one line for each of three competitors and run the gap prompt.", done: "you have three competitor lines and one honest difference." },
      ],
    },
    // ---------------------------------------------------------------- 6
    {
      slug: 'problem-and-outcome', title: 'Choose one problem and one result to focus on', minutes: 12,
      goal: "write one sentence that says who it\u2019s for, the problem, and the result",
      blocks: [
        { t: 'p', text: "Now pick one problem your group has and one result your product gives them. This sentence becomes the centre of your offer." },
        { t: 'template', id: 'core', title: 'Your core sentence', fields: [
          { key: 'who', label: 'For', placeholder: 'e.g. Visitors to Rhodes in winter' },
          { key: 'problem', label: 'Who want / worry that', placeholder: 'e.g. want a real local experience but fear tourist traps' },
          { key: 'result', label: 'The result you give', placeholder: 'e.g. cook and eat a Greek family lunch in a small group, and take the recipes home' },
        ], output: "For {who} who {problem}: {result}." },
        { t: 'prompt', title: 'Sharpen it', text: "Here is my core offer sentence: [paste]. And my customers\u2019 own words: [5 quotes]. Rewrite the sentence three ways using my customers\u2019 words where possible. Keep every claim true to this information. Under 25 words each." },
        { t: 'compare', bad: "We offer high-quality, authentic Greek cooking experiences for all.", good: "For visitors who want a real Greek lunch, not a tourist show: cook with Petra in her family kitchen, six guests at most.", badLabel: 'Vague', goodLabel: 'Specific' },
        { t: 'check', q: "Which result is clearest?", options: ['“An unforgettable culinary journey”', '“Cook four family dishes, eat together, and leave with the recipes”', '“The best class in Greece”'], answer: 1, why: "A specific, checkable result tells people exactly what they get." },
        { t: 'task', title: 'Write your core sentence', text: "Fill in the template, sharpen it with the prompt, and choose the version you can say out loud comfortably.", done: "you have one core sentence under 25 words." },
      ],
    },
    // ---------------------------------------------------------------- 7
    {
      slug: 'build-the-offer', title: 'Build an offer with a clear scope, price and limits', minutes: 16,
      goal: "write a complete offer: what\u2019s included, what isn\u2019t, the price and who it\u2019s not for",
      blocks: [
        { t: 'p', text: "A clear offer answers the questions people would otherwise ask, or leave over. Use the table as your checklist." },
        { t: 'table', head: ['Part', 'Petra\u2019s winter class'], rows: [
          ['Name', 'Winter family lunch class'],
          ['Result', 'Cook four dishes, eat together, take the recipes home'],
          ['Included', '3.5 hours, ingredients, lunch, local wine or juice, printed recipes'],
          ['Not included', 'Hotel pick-up; vegan menu needs a week\u2019s notice'],
          ['For', 'Visitors who want a small, home-style class'],
          ['Not for', 'Groups over 6, people wanting professional chef training'],
          ['Price', '€75 per person'],
          ['When', 'Tuesday and Friday, 10:00\u201313:30, finished in time for most cruise departures'],
          ['Cancellation', 'Free until 48 hours before'],
        ] },
        { t: 'prompt', title: 'Find the gaps in your offer', text: "Here is my offer: [paste your table]. Act as a careful customer in my group: [group]. List every question you would still have before booking, and anything that sounds unclear or too good to be true. Don\u2019t rewrite the offer yet." },
        { t: 'h', text: 'Pricing honestly' },
        { t: 'list', items: [
          "Base the price on what it costs you, what competitors charge for something similar, and the value of the result, not only on being the cheapest.",
          "If you announce a discount in the EU, the crossed-out price must be the lowest price you charged in the last 30 days.",
          "Don\u2019t invent a “normal price” you never charged.",
        ] },
        { t: 'check', q: "Why does Petra write “Not for: groups over 6”?", options: ['To sound exclusive', 'It sets expectations, prevents bad bookings and supports her honest difference', 'Because the AI suggested it'], answer: 1, why: "Saying who it isn\u2019t for saves everyone time and protects reviews." },
        { t: 'task', title: 'Write your offer', text: "Fill in every row of the table for your product, then run the gap prompt and answer each question it raises in the offer.", done: "your offer has a name, result, scope, limits, price, timing and cancellation terms." },
      ],
    },
    // ---------------------------------------------------------------- 8
    {
      slug: 'landing-page-message', title: 'Write a landing page headline, benefits and FAQ', minutes: 16,
      goal: "draft the words for one page that sells your offer",
      blocks: [
        { t: 'flow', items: [
          { title: 'Headline', text: 'The result for the group, in their words' },
          { title: 'Proof', text: 'One or two real quotes' },
          { title: 'What you get', text: 'Included, not included, when' },
          { title: 'Price and book', text: 'Clear price and one button' },
          { title: 'FAQ', text: 'The worries from lesson 3, answered' },
        ] },
        { t: 'prompt', title: 'Draft the page', text: "Write the text for a one-page offer. Core sentence: [paste]. Offer table: [paste]. Real customer quotes I may use: [paste 3, without names, or with first names only if they agreed]. Top worries to answer in an FAQ: [paste from lesson 3]. Structure: headline under 10 words, one subheading, 3 short benefit points, what\u2019s included, price and button text, FAQ with 5 questions. Use only my facts. Don\u2019t invent reviews, numbers or awards." },
        { t: 'tip', kind: 'warn', text: "Only show reviews you really received, and ask before using someone\u2019s name. Made-up or edited reviews are banned in the EU." },
        { t: 'compare', bad: "Experience the magic of Greek cuisine!", good: "Cook a Greek family lunch in Petra\u2019s kitchen. Six guests, four dishes, recipes to take home.", badLabel: 'Headline that says nothing', goodLabel: 'Headline with the result' },
        { t: 'check', q: "The AI adds “Rated 4.9 by 500 guests”. Petra has 63 reviews averaging 4.8. What does she do?", options: ['Keep 4.9, it\u2019s close', 'Use her real numbers or leave it out', 'Change it to “hundreds of happy guests”'], answer: 1, why: "Only real, current numbers. Rounding up or inventing breaks trust and consumer law." },
        { t: 'task', title: 'Draft your page', text: "Draft the full page with the prompt and replace every line that isn\u2019t true or doesn\u2019t sound like you.", done: "you have a full page draft with headline, benefits, offer, price and FAQ." },
      ],
    },
    // ---------------------------------------------------------------- 9
    {
      slug: 'test-with-five', title: 'Test the message with five real people', minutes: 14,
      goal: "get honest reactions from five people in your target group before you promote the offer",
      blocks: [
        { t: 'p', text: "Five honest reactions catch most problems. Choose people who match your group: past customers, people in a relevant online group, or friends of customers. Not your family." },
        { t: 'steps', id: 'test', title: 'The five-second and five-question test', items: [
          { id: 'show', text: "Show the headline and first screen for five seconds, then hide it." },
          { id: 'q1', text: "Ask: “What is this offering, and who is it for?”" },
          { id: 'q2', text: "Show the whole page. Ask: “What would stop you from booking?”" },
          { id: 'q3', text: "Ask: “What questions do you still have?”" },
          { id: 'q4', text: "Ask: “Is the price what you expected, more, or less?”" },
          { id: 'write', text: "Write down their exact words, not your summary." },
        ] },
        { t: 'prompt', title: 'Message to ask for feedback', text: "Write a short, friendly message asking someone to give me 10 minutes of honest feedback on a new offer page. Make clear I want criticism, not compliments, and that there\u2019s nothing to buy. Under 60 words." },
        { t: 'tip', kind: 'tip', text: "Don\u2019t defend or explain while they react. If you need to explain it, the page needs to." },
        { t: 'check', q: "Three of five people think the class includes hotel pick-up. What does this tell Petra?", options: ['Those people didn\u2019t read carefully', 'The page isn\u2019t clear about pick-up; she should say it plainly near the price', 'She should start offering pick-up'], answer: 1, why: "When several people misunderstand the same thing, the page is unclear." },
        { t: 'task', title: 'Run the test', text: "Show your page to five people from your group and write down their exact answers to the four questions.", done: "you have five sets of written reactions." },
      ],
    },
    // ---------------------------------------------------------------- 10
    {
      slug: 'revise-and-measure', title: 'Revise the offer and decide what to measure', minutes: 12,
      goal: "update your offer from the test and choose the one number that shows if it works",
      blocks: [
        { t: 'prompt', title: 'Sort the feedback', text: "Here are five people\u2019s reactions to my offer page: [paste exact answers]. Group them into: misunderstood points, missing information, objections, and price reactions. For each, say how many people mentioned it and suggest one change to the page. Don\u2019t suggest changes nobody\u2019s feedback supports." },
        { t: 'steps', id: 'revise', title: 'Revise', items: [
          { id: 'two', text: "Fix anything two or more people misunderstood." },
          { id: 'faq', text: "Add missing questions to the FAQ." },
          { id: 'price', text: "Only change the price if several people from your group reacted to it, not one." },
          { id: 'publish', text: "Publish the page or update your existing one." },
        ] },
        { t: 'table', head: ['If your goal is', 'Measure'], rows: [
          ['Bookings', 'Bookings from the page per week, and where those people came from'],
          ['Enquiries', 'Enquiries per week, and how many become customers'],
          ['Sales', 'Orders, and the share of page visitors who buy'],
        ] },
        { t: 'template', id: 'measure', title: 'Your measurement plan', fields: [
          { key: 'number', label: 'The one number', placeholder: 'e.g. Winter bookings from the page per week' },
          { key: 'now', label: 'Where it is now', placeholder: 'e.g. About 1 a week' },
          { key: 'check', label: 'When you check again', placeholder: 'e.g. In 4 weeks, on 1 February' },
        ], output: "I will track {number}. Today: {now}. I check again {check}, and change one thing at a time." },
        { t: 'check', q: "One person said €75 is too expensive; four said it was what they expected. What should Petra do?", options: ['Lower the price to €60', 'Keep the price and make sure the page shows what\u2019s included', 'Remove the price from the page'], answer: 1, why: "One reaction isn\u2019t a pattern. Clear value supports the price." },
        { t: 'task', title: 'Revise and plan', text: "Revise your page from the feedback, publish it, and fill in your measurement plan with a date in your calendar.", done: "your revised offer is live and your check date is in your calendar." },
        { t: 'next', items: ["Repeat lessons 1\u20134 for a second customer group.", "Use your core sentence as the first line of your Google Business Profile and Instagram bio."] },
      ],
    },
  ],
  quiz: [
    { q: "A web designer describes their offer as “websites for businesses”. What would help most?", options: ['Pick one group and one product, like one-page sites for local tradespeople', 'Add more services to the list', 'Lower the price'], answer: 0, why: "A focused offer is easier to research, explain and sell." },
    { q: "You want AI to find patterns in reviews. What should you do before pasting them?", options: ['Nothing, reviews are public', 'Remove names and anything that identifies a person', 'Translate them into English first'], answer: 1, why: "Keep only what people said, not who they are." },
    { q: "The AI gives a pattern with a quote you can\u2019t find in your feedback. What now?", options: ['Use it, the AI read everything', 'Ask the AI if it\u2019s sure and accept its answer', 'Treat it as unproven and check your own document'], answer: 2, why: "A pattern counts only if the quotes are really in your feedback." },
    { q: "You believe customers want a cheaper option, but no feedback mentions price. How do you treat this belief?", options: ['As a fact', 'As a guess to test with real customers', 'As irrelevant'], answer: 1, why: "No evidence means it\u2019s a guess." },
    { q: "Which competitor research is fair?", options: ['Reading their public website, prices and reviews', 'Posing as a customer to get private quotes', 'Copying their best paragraph and changing a few words'], answer: 0, why: "Public information only, and never copy their words." },
    { q: "Which headline gives the clearest result?", options: ['“Unforgettable experiences await”', '“Number 1 class in Greece”', '“Cook four Greek dishes in a family kitchen, six guests at most”'], answer: 2, why: "Specific and checkable." },
    { q: "Why include “who it\u2019s not for” in an offer?", options: ['To sound exclusive', 'It sets expectations and prevents bookings that end in bad reviews', 'Because laws require it'], answer: 1, why: "Clear limits help the right people decide quickly." },
    { q: "Three of five testers misunderstand what\u2019s included. What do you change?", options: ['Nothing, they didn\u2019t read carefully', 'Find five different testers', 'Make that part of the page clearer'], answer: 2, why: "A misunderstanding shared by several people means the page is unclear." },
    { q: "After revising the page, how should you judge it?", options: ['By one number tied to your goal, checked after a set time', 'By how much you like it', 'By the number of compliments from friends'], answer: 0, why: "One number and a date keep you honest." },
  ],
};
