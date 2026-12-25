// Example images that exist in public/img/course/<course>/<id>.<ext>. An image block only shows
// when its file is listed here, so lessons never show a broken or empty image.
export const COURSE_IMAGES: Record<string, { ext: string; w: number; h: number }> = {
  'ai-video-ads/juice-before-after': { ext: 'webp', w: 1344, h: 756 },
  'ai-video-ads/juice-storyboard': { ext: 'webp', w: 1344, h: 756 },
  'ai-video-ads/brand-character': { ext: 'webp', w: 895, h: 1120 },
  'first-ai-agent/inbox-labels': { ext: 'webp', w: 1344, h: 756 },
  'website-ai-chatbot/bakery-chat-mockup': { ext: 'webp', w: 895, h: 1120 },
  'claude-code-for-non-coders/bakery-site-v1': { ext: 'webp', w: 1344, h: 756 },
};
