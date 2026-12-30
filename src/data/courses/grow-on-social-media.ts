import type { Course } from './types';

// Facts checked in December 2026 against platform announcements and recent industry reports.
// Platforms change often: keep claims about how they work general, and re-check the dated ones.
export const course: Course = {
  slug: 'grow-on-social-media',
  checked: 'December 2026',
  example: 'Nora, who runs a small hair salon called Studio Nora and wants more bookings from Instagram and TikTok',
  welcome: 'You will set up a social media system for your business that you can keep up in about two hours a week: the right platforms, a profile that turns visitors into customers, a 30-day content plan, short videos people actually watch and share, and the few numbers that tell you what to change. AI does the heavy lifting on ideas and writing; you stay the voice of the business. One example business, a hair salon, runs through every lesson.',
  before: [
    'A business, product, service or personal brand you want to grow',
    'A phone that records video, and the free CapCut app (or any video editor you like)',
    'ChatGPT, Claude or Gemini (free versions are enough)',
    'About 2.5–3 hours for the course, then about 2 hours a week to keep posting',
  ],
  lessons: [
    // ---------------------------------------------------------------- 1
    {
      slug: 'how-reach-works-now', title: 'How reach works now', minutes: 10, free: true,
      goal: 'understand what the platforms reward today, so every later lesson makes sense',
      blocks: [
        { t: 'story', who: 'The example in this course', text: 'Nora runs a two-chair hair salon. She posts photos of finished haircuts every few days, gets a handful of likes from regulars, and almost no new bookings. In this course we turn her account into something that brings in new clients, one step at a time, and you do the same for your business.' },
        { t: 'p', text: 'Most people still think social media works like this: more followers, more people see your posts. That stopped being true a while ago. Today every big platform shows posts mainly to people who **don\'t** follow you yet, based on how the first viewers react.' },
        { t: 'flow', items: [
          { title: 'You post', text: 'The platform shows it to a small test group.' },
          { title: 'It watches', text: 'Do people keep watching, save it, share it?' },
          { title: 'Good signals', text: 'It shows the post to a bigger group.' },
          { title: 'Repeat', text: 'Good posts keep travelling, even from small accounts.' },
        ] },
        { t: 'h', text: 'What each platform pays attention to' },
        { t: 'table', head: ['Platform', 'What helps a post travel', 'Good for'], rows: [
          ['**Instagram**', 'Watch time, and how many viewers like it and send it to a friend in a DM', 'Local businesses, products, visual services'],
          ['**TikTok**', 'Watch time and rewatches; it also works as a search engine', 'Reaching new people fast, how-to and before/after content'],
          ['**YouTube Shorts**', 'How long people keep watching; original content', 'How-to videos that keep getting found'],
          ['**LinkedIn**', 'Real conversations, saves and expertise; it cuts reach for engagement bait', 'B2B, consultants, freelancers, hiring'],
          ['**Facebook**', 'Similar to Instagram; strong for groups and older audiences', 'Local communities, events'],
        ] },
        { t: 'p', text: 'Instagram\'s head, Adam Mosseri, has said three important signals are watch time, likes per reach and sends per reach. Likes mainly help you reach people who already follow you. Sends, when someone DMs your post to a friend, can be an important signal for reaching people who don\'t follow you. These are signals, not guarantees: ranking differs by feed and viewer.' },
        { t: 'tip', kind: 'win', text: 'This is good news for small businesses. A useful 20-second video from an account with 300 followers can reach thousands of people, because the platform judges the post, not the follower count.' },
        { t: 'check', q: 'Nora\'s post got 40 likes but nobody shared it. Her friend\'s post got 15 likes and 25 sends. Which is more likely to reach new people?', options: ['Nora\'s, because it has more likes', 'Her friend\'s, because sends signal it is worth showing to new people', 'Neither; only follower count matters'], answer: 1, why: 'Sends are a strong sign a post is worth passing on, so platforms show it to more non-followers.' },
        { t: 'task', title: 'Look at your last 10 posts', text: 'Open your insights and note, for each of your last 10 posts, the views and the shares or sends. Which one travelled furthest?', done: 'you know which past post reached the most people and have a guess why.' },
      ],
    },
    // ---------------------------------------------------------------- 2
    {
      slug: 'choose-your-platforms', title: 'Choose your 1–2 platforms', minutes: 12,
      goal: 'pick the one or two platforms where your customers are, and ignore the rest for now',
      blocks: [
        { t: 'p', text: 'Being average on five platforms brings less than being good on one. Start with one main platform and, at most, one where you reuse the same content.' },
        { t: 'template', id: 'customer', title: 'Your customer in three lines', fields: [
          { key: 'who', label: 'Who buys from you most?', placeholder: 'e.g. Women 25–45 living within 5 km of the salon' },
          { key: 'problem', label: 'What do they want or worry about?', placeholder: 'e.g. A cut that looks good for weeks without much styling' },
          { key: 'where', label: 'Where do you think they spend time online?', placeholder: 'e.g. Instagram and TikTok, some Facebook groups' },
        ], output: 'My customer: {who}. They want: {problem}. They are probably on: {where}.' },
        { t: 'table', head: ['If your business is…', 'Start with', 'Reuse on'], rows: [
          ['Local service (salon, café, gym, clinic)', 'Instagram', 'TikTok or Facebook'],
          ['A product you ship', 'TikTok or Instagram', 'YouTube Shorts, Pinterest'],
          ['B2B, consulting, freelance services', 'LinkedIn', 'YouTube Shorts or Instagram'],
          ['Teaching, tutorials, expertise', 'YouTube Shorts or TikTok', 'Instagram'],
          ['Events and older local audiences', 'Facebook', 'Instagram'],
        ] },
        { t: 'prompt', title: 'Ask AI to check your choice', text: 'I run [describe your business] in [city or country]. My customers are [your customer from the template]. Which one social media platform should I focus on first, and which one second, to win new customers? Give me the reasons in 5 short bullet points and tell me what kind of content works best on each.' },
        { t: 'story', who: 'Nora\'s choice', text: 'Nora picked Instagram as her main platform, because her clients book there and it shows local accounts in search. She reuses her best videos on TikTok, where people search things like "haircut for thin hair". Facebook stays as it is, with her opening hours.' },
        { t: 'task', title: 'Pick your platforms', text: 'Fill in the template, use the table and the prompt, and write down one main platform and, if you want, one reuse platform.', done: 'you have chosen one main platform and at most one second platform.' },
      ],
    },
    // ---------------------------------------------------------------- 3
    {
      slug: 'profile-that-converts', title: 'A profile that turns visitors into customers', minutes: 14,
      goal: 'fix your name, bio, link and pinned posts so a stranger knows in 5 seconds what you do and how to buy',
      blocks: [
        { t: 'p', text: 'When a post travels, curious people tap your profile. You have about five seconds to answer three questions: what is this, is it for me, and what do I do next?' },
        { t: 'compare', bad: 'Studio Nora ✂️ | Hair is my passion | Love what you do 💕', good: 'Studio Nora · Hair salon in Kalamaria\nCuts and colour for fine and thin hair\nBook online below 👇', badLabel: 'Says nothing', goodLabel: 'Clear in 5 seconds' },
        { t: 'steps', id: 'profile', items: [
          { id: 'name', text: 'Put a search word in your **name field**, not just your brand: "Studio Nora · Hair salon".', detail: 'The name field is searchable on Instagram and TikTok. People type "hair salon", not your brand.' },
          { id: 'photo', text: 'Use a clear logo or a friendly face photo that is readable at a tiny size.' },
          { id: 'bio', text: 'Write the bio as: what you do · who it is for · the next step.' },
          { id: 'link', text: 'Add one link that goes straight to booking, buying or contacting you. If you need more links, use a simple link page on your own website.' },
          { id: 'pins', text: 'Pin 3 posts: one that shows your best result, one that explains what you offer and prices, one that shows who you are.' },
          { id: 'contact', text: 'Switch to a business or creator account and add contact buttons and your location.' },
        ] },
        { t: 'template', id: 'bio', title: 'Write your bio', fields: [
          { key: 'what', label: 'What you do and where', placeholder: 'e.g. Hair salon in Kalamaria' },
          { key: 'for', label: 'Who it is for or what makes you different', placeholder: 'e.g. Cuts and colour for fine and thin hair' },
          { key: 'next', label: 'The next step', placeholder: 'e.g. Book online below' },
        ], output: '{what}\n{for}\n{next}' },
        { t: 'prompt', title: 'Get 5 bio options', text: 'Write 5 Instagram bio options for my business, each under 150 characters, three short lines: what I do and where, who it is for, the next step. My business: [describe]. Avoid clichés like "passion" and "love what you do". No emojis except one arrow at the end.' },
        { t: 'img', id: 'profile-before-after', alt: 'Two phone screens side by side: a vague salon profile with a generic bio, and the improved profile with a clear name, bio, booking link and three pinned posts', caption: 'Nora\'s profile before and after.' },
        { t: 'task', title: 'Fix your profile', text: 'Update your name field, bio, link and pinned posts, then ask a friend who doesn\'t know your business what you do and how to buy, after looking for 5 seconds.', done: 'a stranger can say what you do and how to buy after 5 seconds.' },
      ],
    },
    // ---------------------------------------------------------------- 4
    {
      slug: 'content-pillars-and-plan', title: 'Content pillars and a 30-day plan', minutes: 16,
      goal: 'turn your business into 3–4 content themes and a month of post ideas you can actually keep up',
      blocks: [
        { t: 'p', text: 'Running out of ideas is the main reason people stop posting. Content pillars fix that: 3–4 themes you rotate, each serving a different purpose.' },
        { t: 'table', head: ['Pillar type', 'Purpose', 'Nora\'s version'], rows: [
          ['**Teach**', 'Saves and shares: people keep useful posts', '"3 haircuts that make thin hair look fuller"'],
          ['**Show results**', 'Proof that you deliver', 'Before and after of a real client (with permission)'],
          ['**Behind the scenes**', 'Trust and personality', 'Setting up the salon at 8 am, choosing colours'],
          ['**Offer**', 'Turns attention into bookings', '"Two free slots this Thursday for a fringe trim"'],
        ] },
        { t: 'tip', kind: 'tip', text: 'A good mix for most small businesses: 2 teaching or result posts for every 1 behind-the-scenes post, and an offer post about once a week.' },
        { t: 'template', id: 'pillars', title: 'Your pillars', fields: [
          { key: 'teach', label: 'Teach: what do customers often ask you?', placeholder: 'e.g. Which cut suits a round face?', long: true },
          { key: 'results', label: 'Results: what can you show before and after?', placeholder: 'e.g. Colour corrections, curly cuts' },
          { key: 'behind', label: 'Behind the scenes: what happens that customers never see?', placeholder: 'e.g. Mixing colours, cleaning tools, the morning routine' },
          { key: 'offer', label: 'Offer: what do you want people to book or buy?', placeholder: 'e.g. Cut and blow-dry, gift cards' },
        ], output: 'Teach: {teach}\nResults: {results}\nBehind the scenes: {behind}\nOffer: {offer}' },
        { t: 'prompt', title: 'Generate your 30-day plan', text: 'You are a social media strategist for small businesses. My business: [describe]. My customers: [describe]. My main platform: [platform]. My content pillars:\n[paste your pillars]\n\nCreate a 30-day plan with 12 posts (3 per week). For each post give: day, pillar, format (short video, carousel or photo), a hook for the first line or first second, and a one-sentence description. Keep ideas simple enough to film on a phone in under 20 minutes. Put it in a table.' },
        { t: 'steps', id: 'plan', items: [
          { id: 'paste', text: 'Paste the plan into a note or spreadsheet you check every week.' },
          { id: 'cut', text: 'Delete any idea you wouldn\'t be happy filming. Replace it with a question a real customer asked you.' },
          { id: 'block', text: 'Block two fixed times in your week: one to film 3 posts, one to edit and schedule them.' },
        ] },
        { t: 'story', who: 'Nora\'s routine', text: 'Nora films three short videos on Monday mornings before the first client, and edits and schedules them on Monday evening. That is all the time she gives it, and she keeps it up because it fits her week.' },
        { t: 'tip', kind: 'tip', text: 'Keep a note of the questions customers ask you in person, on the phone and in DMs. They make better posts than any list of viral ideas, because they come from real buying decisions.' },
        { t: 'task', title: 'Make your plan', text: 'Fill in your pillars, generate the 30-day plan, cut what you won\'t film, and block your two weekly time slots.', done: 'you have 12 post ideas and two fixed times in your calendar.' },
      ],
    },
    // ---------------------------------------------------------------- 5
    {
      slug: 'hooks-and-short-video', title: 'Hooks and short videos people watch', minutes: 18,
      goal: 'plan, film and edit a 15–30 second video built for watch time and sends',
      blocks: [
        { t: 'p', text: 'Short video is where most new reach comes from on Instagram, TikTok and YouTube. The first second decides whether someone stays, and the content decides whether they send it to a friend.' },
        { t: 'h', text: 'The simple structure' },
        { t: 'flow', items: [
          { title: 'Hook (0–2 s)', text: 'Show the result or say the problem straight away.' },
          { title: 'Value (2–20 s)', text: 'The steps, the tip or the transformation.' },
          { title: 'Payoff', text: 'The final result, clearly visible.' },
          { title: 'Next step', text: 'One clear action: save, send, book.' },
        ] },
        { t: 'table', head: ['Hook type', 'Example for Nora', 'Use it for'], rows: [
          ['Result first', 'Open on the finished cut, then rewind', 'Before and after'],
          ['Problem', '"If your fine hair goes flat by lunch, watch this."', 'Teaching'],
          ['Mistake', '"Stop asking for layers if your hair is thin."', 'Teaching, gets comments'],
          ['Number', '"3 cuts that make thin hair look fuller."', 'Lists, very saveable'],
          ['Curiosity', '"This 2-minute trick changed how my clients style at home."', 'Tips'],
        ] },
        { t: 'tip', kind: 'warn', text: 'The hook must match the video. A hook that promises something the video doesn\'t deliver makes people swipe away, and platforms learn from that.' },
        { t: 'h', text: 'Length' },
        { t: 'p', text: 'Instagram Reels and YouTube Shorts can now be up to three minutes long, but length alone doesn\'t win. What matters is how much of the video people watch. Start with 15–30 seconds: long enough to deliver value, short enough to finish.' },
        { t: 'steps', id: 'film', title: 'Film and edit', items: [
          { id: 'light', text: 'Film vertically, facing a window for soft light. Clean the lens.' },
          { id: 'sound', text: 'If you talk, film close to the phone in a quiet room.' },
          { id: 'cut', text: 'In CapCut, cut every pause and every second that doesn\'t add anything.' },
          { id: 'captions', text: 'Add auto-captions and check them for mistakes; many people watch without sound.' },
          { id: 'text', text: 'Put the hook as large text on screen in the first second.' },
          { id: 'original', text: 'Use your own footage. Instagram and Facebook favour original content, and TikTok can keep reused clips out of the For You feed.' },
        ] },
        { t: 'prompt', title: 'Write the script', text: 'Write a 20-second vertical video script for my business: [describe]. Topic: [post idea from your plan]. Format: on-screen hook text for the first 2 seconds, then 3 short spoken lines with what to show for each, then one final line with a clear next step. Plain, friendly language, no clichés.' },
        { t: 'h', text: 'Test before you post: trial Reels' },
        { t: 'p', text: 'On Instagram, trial Reels let you show a Reel to non-followers first, if your account is eligible (public professional accounts need at least 200 followers, personal accounts 1,000). Use them to try two hooks for the same video. It isn\'t a strict test, so check the insights after at least 24 hours and treat the result as a hint.' },
        { t: 'story', who: 'Nora\'s first video', text: 'Nora\'s first try was a 45-second slideshow of photos. Few people finished it. Her second was 18 seconds: a client\'s flat hair, three quick shots of the cut, then the finished look with the text "fine hair, 3 weeks later". It got sent around between friends far more than anything she had posted before.' },
        { t: 'task', title: 'Make your first video', text: 'Pick one idea from your plan, write the script with the prompt, film it and edit it to 15–30 seconds with captions.', done: 'you have one finished video with a hook in the first second and captions.' },
      ],
    },
    // ---------------------------------------------------------------- 6
    {
      slug: 'get-found-in-search', title: 'Get found in search', minutes: 12,
      goal: 'use the words your customers search for, so your posts keep getting found for months',
      blocks: [
        { t: 'p', text: 'People don\'t only scroll; they search. TikTok and Instagram are used to look for things like "haircut for thin hair", "brunch in Thessaloniki" or "how to style curly hair". A post that matches a search can keep bringing views long after the first days.' },
        { t: 'steps', id: 'keywords', title: 'Find your keywords', items: [
          { id: 'type', text: 'Type a broad word for your business into the TikTok and Instagram search bars and note the suggestions that appear.' },
          { id: 'questions', text: 'Write down the questions customers ask you in person; they search the same way.' },
          { id: 'local', text: 'If you\'re local, add your city or neighbourhood to the words.' },
          { id: 'pick', text: 'Pick 5–10 phrases. Each future post targets one of them.' },
        ] },
        { t: 'h', text: 'Where to put the keyword' },
        { t: 'list', items: [
          '**Say it** in the first sentence of the video. Platforms turn speech into text.',
          '**Show it** as on-screen text.',
          '**Write it** in the first line of the caption, in a natural sentence.',
          '**Tag it** with a few specific hashtags. Instagram now allows at most five per post. They help label the post, not boost it, so pick specific ones over popular ones.',
        ] },
        { t: 'compare', bad: 'Love this one!! ✨ #hair #hairstyle #beauty #instagood #love', good: 'The best haircut for thin, fine hair (and how to style it in 2 minutes). Booking link in bio. #thinhair #finehaircut #kalamariahair', badLabel: 'Not searchable', goodLabel: 'Matches a real search' },
        { t: 'tip', kind: 'tip', text: 'On TikTok you can now see the search keywords it has linked to your video, and remove or suggest terms. Check them after posting; if they\'re wrong, your caption probably isn\'t clear enough.' },
        { t: 'template', id: 'keywords', title: 'Your keyword list', fields: [
          { key: 'list', label: '5–10 phrases your customers search', placeholder: 'e.g. haircut for thin hair, fringe for round face, hair salon Kalamaria', long: true },
        ], output: 'My keywords:\n{list}' },
        { t: 'task', title: 'Match your plan to searches', text: 'Write your keyword list, then add one keyword to each post idea in your 30-day plan.', done: 'every post in your plan targets one search phrase.' },
      ],
    },
    // ---------------------------------------------------------------- 7
    {
      slug: 'your-voice-with-ai', title: 'Write in your own voice with AI', minutes: 14,
      goal: 'use AI for captions and posts that still sound like you, not like a robot',
      blocks: [
        { t: 'p', text: 'People can tell when a post was pasted straight from AI: long, vague, full of the same phrases. LinkedIn says it is showing less generic, repetitive content and posts with no clear point of view. The fix isn\'t to stop using AI. It is to give it your voice and your facts.' },
        { t: 'template', id: 'voice', title: 'Your voice guide', fields: [
          { key: 'tone', label: 'Three words for how you talk', placeholder: 'e.g. warm, direct, a bit funny' },
          { key: 'use', label: 'Words and phrases you actually use', placeholder: 'e.g. "honestly", "let\'s fix that", calling clients by first name' },
          { key: 'never', label: 'Words you never use', placeholder: 'e.g. "elevate", "game-changer", "unleash", "in today\'s fast-paced world"' },
          { key: 'sample', label: 'Paste one or two captions you wrote yourself and like', placeholder: 'Your own words, as written', long: true },
        ], output: 'Write in this voice. Tone: {tone}. Words I use: {use}. Never use: {never}. Short sentences. No hashtags in the middle of sentences.\n\nExamples of my writing:\n{sample}' },
        { t: 'prompt', title: 'Caption from your notes', text: '[paste your voice guide]\n\nWrite a caption for this post: [what the video shows]. Main search phrase: [keyword]. Structure: first line that matches the hook, 2–3 short lines of value, one clear next step. Under 80 words. Use only the facts I gave you; don\'t invent results or numbers.' },
        { t: 'h', text: 'The 30-second human edit' },
        { t: 'steps', id: 'edit', items: [
          { id: 'detail', text: 'Add one real detail only you know: a client\'s question, a number, a place.' },
          { id: 'cut', text: 'Cut the first sentence if it is a warm-up. Start with the point.' },
          { id: 'read', text: 'Read it out loud. Change anything you would never say.' },
          { id: 'facts', text: 'Check every claim. Remove anything you can\'t back up.' },
        ] },
        { t: 'compare', bad: 'Elevate your look with our transformative hair services! ✨ Unleash your inner confidence today!', good: 'Maria came in with fine hair that went flat by noon. We took 4 cm off and added soft layers at the front. Three weeks later it still holds. If that sounds like your hair, the booking link is in my bio.', badLabel: 'Sounds like AI', goodLabel: 'Sounds like a person' },
        { t: 'task', title: 'Write three captions', text: 'Fill in your voice guide, then write the caption for your next post with the prompt and the 30-second edit.', done: 'your voice guide is saved and one caption is ready to post.' },
        { t: 'next', items: ['Write captions for the two posts after that.'] },
      ],
    },
    // ---------------------------------------------------------------- 8
    {
      slug: 'one-idea-many-posts', title: 'One idea, many posts', minutes: 12,
      goal: 'turn one piece of content into several posts across formats and platforms',
      blocks: [
        { t: 'p', text: 'Making something new every day burns people out. Making one solid piece and reshaping it is how small teams keep up.' },
        { t: 'flow', items: [
          { title: 'One video', text: 'Your 20-second Reel or TikTok.' },
          { title: 'Carousel', text: 'The same tip as 5–7 slides; very saveable.' },
          { title: 'Story', text: 'Behind the scenes of filming, with a poll.' },
          { title: 'Text post', text: 'The lesson as a short post for LinkedIn or Facebook.' },
          { title: 'Short', text: 'The same video on YouTube Shorts with a searchable title.' },
        ] },
        { t: 'prompt', title: 'Reshape one post', text: '[paste your voice guide]\n\nHere is a video script and caption: [paste]. Turn it into: 1) a 6-slide carousel (one short line per slide, slide 1 is the hook, last slide is the next step), 2) three Story frames with one poll question, 3) a 120-word LinkedIn or Facebook post, 4) a YouTube Shorts title under 60 characters with my keyword. Keep the same facts.' },
        { t: 'tip', kind: 'warn', text: 'Upload the original file to each platform rather than a downloaded copy with another app\'s watermark. Instagram and Facebook favour original uploads, and TikTok can keep reused content out of the For You feed.' },
        { t: 'story', who: 'Nora\'s week', text: 'From one video about fringe cuts, Nora made a carousel ("5 fringes and which face shape they suit"), a Story asking "would you try a curtain fringe?", and a Facebook post for her local group. One filming session, four posts.' },
        { t: 'task', title: 'Reshape your first video', text: 'Use the prompt to turn your video from lesson 5 into one other format, like a carousel or a caption post, and schedule it.', done: 'one new post made from your video is scheduled.' },
        { t: 'next', items: ['Make a second format from the same video.', 'Schedule both across the next two weeks.'] },
      ],
    },
    // ---------------------------------------------------------------- 9
    {
      slug: 'grow-through-people', title: 'Grow through people, not just posts', minutes: 12,
      goal: 'use comments, DMs and collaborations to turn viewers into customers',
      blocks: [
        { t: 'p', text: 'Posting gets attention. Talking to people turns that attention into trust and sales. Ten minutes a day here often matters more than one extra post a week.' },
        { t: 'steps', id: 'daily', title: 'The 10-minute daily routine', items: [
          { id: 'reply', text: 'Reply to every comment on your posts from the last 24 hours with a real answer, not just an emoji.' },
          { id: 'dm', text: 'Answer DMs, especially questions about prices and availability, the same day.' },
          { id: 'others', text: 'Leave three thoughtful comments on posts from local businesses or people in your field.' },
        ] },
        { t: 'h', text: 'Collaborations' },
        { t: 'p', text: 'Partner with businesses that serve the same customers without competing: a salon with a nail studio, a café with a bakery, a consultant with an accountant. Instagram\'s Collab posts show one post on both accounts.' },
        { t: 'template', id: 'collab', title: 'Collaboration message', fields: [
          { key: 'them', label: 'The business and something specific you like about them', placeholder: 'e.g. Lina\'s nail studio, I love your autumn colours' },
          { key: 'idea', label: 'Your idea', placeholder: 'e.g. a joint "get ready for the weekend" video, hair and nails' },
        ], output: 'Hi! I\'m Nora from Studio Nora, a hair salon nearby. {them}. Would you be up for {idea}? We would post it together as a Collab, so both our clients see it. Happy to film at my place or yours.' },
        { t: 'h', text: 'What not to do' },
        { t: 'list', items: [
          'Engagement bait like "comment YES if you agree". LinkedIn in particular now cuts reach for it.',
          'Engagement groups or pods that like each other\'s posts automatically.',
          'Buying followers or likes. Fake followers don\'t watch, which tells the platform your posts are weak.',
          'Sending the same sales message to people who never contacted you.',
        ] },
        { t: 'task', title: 'Start one collaboration', text: 'Send one collaboration message to a business that shares your customers.', done: 'your message is sent.' },
        { t: 'next', items: ['Do the daily 15-minute routine for three days in a row.'] },
      ],
    },
    // ---------------------------------------------------------------- 10
    {
      slug: 'read-your-numbers', title: 'Read your numbers and know what to change', minutes: 14,
      goal: 'track a few numbers monthly and make one change at a time',
      blocks: [
        { t: 'p', text: 'You don\'t need a dashboard of 30 numbers. You need to know, each month, what to keep doing and what to change.' },
        { t: 'table', head: ['Number', 'What it tells you', 'If it is low, change…'], rows: [
          ['**Views from non-followers**', 'Whether posts reach new people', 'Hooks and topics'],
          ['**Average watch time**', 'Whether people stay', 'Cut the start, shorten the video'],
          ['**Sends and saves per view**', 'Whether it is worth passing on or keeping', 'Make it more useful or more specific'],
          ['**Profile visits → link clicks**', 'Whether your profile converts', 'Bio and link (lesson 3)'],
          ['**Enquiries or sales**', 'Whether it pays', 'Offer posts and how quickly you reply'],
        ] },
        { t: 'h', text: 'Realistic expectations' },
        { t: 'p', text: 'Engagement rates are much lower than people expect. Large 2026 studies of brand accounts found average Instagram engagement under 1% of followers, and TikTok a few percent. Different studies measure differently, so compare yourself with your own last month, not with someone else\'s screenshot.' },
        { t: 'template', id: 'monthly', title: 'Your monthly review', fields: [
          { key: 'best', label: 'Your best post this month and why you think it worked', placeholder: 'e.g. The thin-hair video: clear problem in the first second' },
          { key: 'worst', label: 'Your weakest post and why', placeholder: 'e.g. Salon photo with no hook' },
          { key: 'numbers', label: 'Enquiries or sales from social this month', placeholder: 'e.g. 9 bookings mentioned Instagram' },
          { key: 'change', label: 'One thing to change next month', placeholder: 'e.g. Test the result-first hook on every before/after' },
        ], output: 'Best: {best}\nWeakest: {worst}\nResults: {numbers}\nNext month I will change: {change}' },
        { t: 'tip', kind: 'tip', text: 'Ask new customers "how did you find us?" and keep a tally. It is the most reliable number you have, because the apps can\'t see bookings made by phone or in person.' },
        { t: 'story', who: 'Nora after one month', text: 'Nora\'s best posts were all teaching videos with a problem hook; her slideshows did worst. She now asks every new client where they heard of her. In her first month of the new routine, several new clients said Instagram, which she had never heard before. Her one change for month two: a result-first hook on every before and after.' },
        { t: 'tip', kind: 'tip', text: 'Views aren\'t the business result. A video with fewer views can bring the right customer. Track profile visits, enquiries and bookings, and ask new customers how they found you.' },
        { t: 'task', title: 'Set up your review', text: 'Put a monthly 20-minute review in your calendar and start asking new customers how they found you.', done: 'the review is in your calendar and you are tracking where customers come from.' },
      ],
    },
    // ---------------------------------------------------------------- 11
    {
      slug: 'first-paid-boost', title: 'Your first small paid boost', minutes: 12,
      goal: 'know when paying to promote a post makes sense and do it with a small, safe budget',
      blocks: [
        { t: 'p', text: 'You don\'t need ads to grow. But a small budget on a post that already works can bring it to more of the right people, especially for local businesses.' },
        { t: 'steps', id: 'boost', items: [
          { id: 'pick', text: 'Only promote a post that already did well without money: above-average watch time and sends.' },
          { id: 'goal', text: 'Choose one goal: profile visits, messages or website clicks. Not "engagement".' },
          { id: 'audience', text: 'For a local business, set the area to where your customers really come from, for example 5–10 km.' },
          { id: 'budget', text: 'Set a total budget you are happy to lose, for example €30–50, over 5–7 days.' },
          { id: 'track', text: 'Note messages, clicks and real enquiries during those days and compare them with a normal week.' },
        ] },
        { t: 'tip', kind: 'warn', text: 'The boost button is the simplest option. For more control, use Meta Ads Manager or TikTok Ads Manager later. Never pay for followers, and don\'t keep spending on a promotion that brings likes but no enquiries.' },
        { t: 'check', q: 'Which post should Nora promote first?', options: ['Her newest post, so more people see it', 'A video that already got lots of sends and watch time without money', 'A photo of the salon logo'], answer: 1, why: 'Money multiplies what already works. A post people already share is the safest bet.' },
        { t: 'task', title: 'Plan your first boost', text: 'Pick your best post from the last month, choose one goal, an area and a budget, and decide what result would make it worth repeating.', done: 'you have a written boost plan with a budget limit and a success number.' },
      ],
    },
    // ---------------------------------------------------------------- 12
    {
      slug: 'the-honest-rules', title: 'The honest rules: AI labels, ads and disclosure', minutes: 12,
      goal: 'stay on the right side of platform rules and the law, so your reach isn\'t cut',
      blocks: [
        { t: 'p', text: 'Platforms and the EU have become much stricter about content that could mislead people. Following these rules keeps your reach and your reputation.' },
        { t: 'h', text: 'AI-generated content' },
        { t: 'table', head: ['Platform', 'What needs a label', 'If you skip it'], rows: [
          ['Instagram and Facebook', 'Realistic AI video, audio and, since 2 December 2026, photorealistic images', 'The post can be removed from recommendations; repeat cases can affect the whole account'],
          ['TikTok', 'Content that is fully generated or significantly edited by AI', 'TikTok can label, restrict or remove it; don\'t put the label on content that isn\'t AI'],
          ['YouTube', 'Realistic altered or synthetic content, via the upload toggle', 'YouTube may add the label itself; repeated failures can affect monetisation'],
        ] },
        { t: 'p', text: 'You don\'t need a label for obvious edits like colour correction, a blurred background or an AI-written caption. You do need one for a realistic person, place or event that wasn\'t real. When in doubt and AI really was involved, label it. On Instagram and Facebook, skipping the label is what can cost you reach, not the label. Rules change, so check the current posting screen; paid ads have their own disclosure step.' },
        { t: 'h', text: 'Ads, gifts and partnerships' },
        { t: 'list', items: [
          'If someone paid you, gave you something for free, or you are posting for a partner, say so clearly at the start of the caption, not hidden in hashtags, and use the platform\'s **paid partnership** label where it exists.',
          'If you pay a creator to post about you, ask them to use that label and tag you.',
          'Never post fake reviews or invented testimonials, and never present an AI person as a real customer. Fake reviews are banned under EU consumer law.',
          'Only show a customer\'s photo or video with their permission.',
        ] },
        { t: 'h', text: 'Music and other people\'s content' },
        { t: 'p', text: 'Business accounts often can\'t use popular songs from the music library in organic posts. Use the platform\'s own commercial sound library, or music whose licence covers that platform (CapCut\'s commercial sounds may only cover CapCut and TikTok), and don\'t repost other people\'s videos as your own.' },
        { t: 'task', title: 'Check your last 10 posts', text: 'Go through your last 10 posts: any realistic AI content without a label, any partner post without disclosure, any client photo without permission? Fix them.', done: 'your recent posts follow the rules. Then take the final check for your certificate.' },
      ],
    },
  ],
  quiz: [
    { q: 'Nora\'s post has 40 likes and no sends. Another has 15 likes and 25 sends. Which is more likely to reach new people?', options: ['The second, because sends are a strong signal for non-followers', 'The first, because likes count most', 'Both the same, since reach depends only on followers'], answer: 0, why: 'Likes mostly reach followers; sends can carry a post to new people.' },
    { q: 'Nora has time for about three posts a week. How many platforms should she start with?', options: ['Instagram, TikTok and LinkedIn, one post each', 'Every platform, with the same post copied', 'One main platform, and at most one to reuse videos on'], answer: 2, why: 'Being good on one platform brings more than being average on three.' },
    { q: 'What belongs in your Instagram name field?', options: ['Just "Studio Nora"', '"Studio Nora | Hair salon Chania"', 'Your slogan and three hashtags'], answer: 1, why: 'The name field is searchable, and people search for what you do.' },
    { q: 'What should happen in the first seconds of a short video?', options: ['Your logo, so people know who you are', 'A greeting and a short introduction', 'The result or the problem, so people know why to stay'], answer: 2, why: 'People can scroll away at any moment. Give them a reason to stay.' },
    { q: 'Where should your main search word go?', options: ['Spoken in the video, on screen and in the first caption line', 'In five popular hashtags', 'In your profile bio only'], answer: 0, why: 'Platforms read speech, on-screen text and captions to match searches.' },
    { q: 'You want to use the same Reel on TikTok. What do you upload?', options: ['The version you saved from Instagram, with its watermark', 'The original video file from your phone or CapCut', 'A screen recording of the Reel'], answer: 1, why: 'Reused, watermarked clips can be kept out of recommendations.' },
    { q: 'How do you keep AI-written captions sounding like you?', options: ['Ask AI for "a friendly, human caption"', 'Give it your voice guide and real facts, then edit it yourself', 'Paste it and add emojis'], answer: 1, why: 'Your voice guide, real details and a quick edit make the difference.' },
    { q: 'A realistic AI image of a happy customer who doesn\'t exist goes on Instagram unlabelled. What is true?', options: ['It can be kept out of recommendations, and presenting a fake customer misleads people', 'It\'s fine as long as the caption is positive', 'The label would hurt reach, so leaving it off is smarter'], answer: 0, why: 'Label realistic AI content, and never present an AI person as a customer.' },
    { q: 'How do you best know if social media brings customers?', options: ['Watch your follower count grow', 'Count the likes on each post', 'Ask new customers how they found you, and track booking links'], answer: 2, why: 'Apps can\'t see bookings made by phone or in person; asking can.' },
  ],
};
