// Reviews from buyers of the earlier video edition of these courses, sold on our previous website.
// Copied word for word from that site. Only add reviews from real buyers; never edit or invent them.
export type Review = { course: string; stars: 1 | 2 | 3 | 4 | 5; text: string };

export const REVIEWS_SOURCE = 'Reviews from buyers of the earlier video edition of this course on our previous website, shown word for word.';
export const REVIEWS_SOURCE_ALL = 'Reviews from buyers of the earlier video editions of these courses on our previous website, shown word for word.';

export const REVIEWS: Review[] = [
  { course: 'ai-video-ads', stars: 5, text: 'I was sceptical at first but the results are really impressive. Need more practice with prompts but happy I purchased it.' },
  { course: 'claude-code-for-non-coders', stars: 5, text: 'Finished my first website!! It is not perfect but I did it myself. This course gave me confidence to continue.' },
  { course: 'website-ai-chatbot', stars: 5, text: 'Easy to understand even if you are beginner. The testing lesson was very useful because I found many mistakes in my chatbot.' },
  { course: 'ai-video-ads', stars: 5, text: 'Good course, not too much theory and straight to the point. I already have ideas for my own products.' },
  { course: 'claude-code-for-non-coders', stars: 4, text: 'Very interesting! I would like maybe more examples about fixing errors because sometimes Claude does strange things haha. Overall very good.' },
  { course: 'first-ai-agent', stars: 5, text: 'I automated something that was taking me time every morning. This alone was worth the course for me!' },
  { course: 'website-ai-chatbot', stars: 5, text: 'Soo good!! Finally something explained in normal language and not only technical words. Thank you Romeo 🙌' },
  { course: 'ai-video-ads', stars: 5, text: 'Loved it!! Especially the examples. Much better than watching 20 different youtube videos and getting confused 😅' },
  { course: 'claude-code-for-non-coders', stars: 5, text: 'This is crazy what we can do now with AI. I created my landing page in one evening. Thank you so much!' },
  { course: 'first-ai-agent', stars: 5, text: 'I finally understand what an AI agent actually does. The practical part was my favourite.' },
  { course: 'website-ai-chatbot', stars: 5, text: 'Installed it on my website today!! Works very good. I need to improve some answers but really happy with the result ❤️' },
  { course: 'ai-video-ads', stars: 5, text: 'Wooooowww!! I made my first video ad today and honestly I didnt expect this result 😂🖤' },
  { course: 'claude-code-for-non-coders', stars: 5, text: 'Romeooo thank you!! I have my own website now hahaha. Never thought I can do this without coding!!' },
  { course: 'first-ai-agent', stars: 5, text: 'Very nice course!! I was completely lost with automation before. Now I understand how everything connects.' },
  { course: 'website-ai-chatbot', stars: 4, text: 'Really helpful and easy to follow. Some steps were little confusing for me but managed to make it work in the end!' },
];
