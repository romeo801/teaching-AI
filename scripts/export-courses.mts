// Prints all course content as JSON (used to build the PDF workbooks).
import { course as a } from '../src/data/courses/ai-video-ads.ts';
import { course as b } from '../src/data/courses/claude-code-for-non-coders.ts';
import { course as c } from '../src/data/courses/first-ai-agent.ts';
import { course as d } from '../src/data/courses/website-ai-chatbot.ts';
import { COURSES } from '../src/data/courses/meta.ts';
console.log(JSON.stringify({ meta: COURSES, courses: [a, b, c, d] }));
