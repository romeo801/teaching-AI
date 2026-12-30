// Lower-case the first letter for use mid-sentence, but keep tool names and "I" as they are.
const KEEP = /^(Claude|ChatGPT|Lovable|Zapier|Tidio|Gemini|Excel|Google|Instagram|TikTok|LinkedIn|AI|I)\b/;
export const lcFirst = (s: string) => (KEEP.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));
