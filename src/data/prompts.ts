// Free prompt library: a visual dictionary of techniques.
// Field -> group -> prompt. Write [blanks] in square brackets: they are highlighted and listed under "Fill in".
// Example images (made in Gemini with the prompts below) go in public/img/p/:
//   <slug>.webp        result of the full prompt (right side of the compare)
//   <slug>-basic.webp  result of the basic prompt (left side)
// They are picked up automatically at build time; until then a placeholder shows.

export const FIELDS = {
  cinema: 'Cinematography',
  trends: 'AI photo trends',
  product: 'Product photos',
  people: 'People & characters',
  work: 'Work with ChatGPT & Claude',
} as const;
export type FieldKey = keyof typeof FIELDS;

export type Prompt = {
  slug: string;
  keyword?: string; // the Google search phrase this page targets; becomes the H1
  title: string; // short name for cards
  field: FieldKey;
  group: string;
  summary: string; // what the technique is, in one sentence
  why: string; // when and why to use it
  prompt: string;
  blanks: Record<string, string>; // blank -> example value
  basic: string; // the lazy one-line prompt most people type
  tips: string[];
  tools: string[];
  workshop: string; // related workshop slug
  ratio?: string;
  result?: string; // work prompts: what a good answer looks like
};

import { MORE } from './prompts-more';
const IMG = ['Nano Banana (Gemini)', 'Midjourney', 'Krea'];
const VID = ['Higgsfield', 'Veo (Gemini)', 'Kling'];
const CHAT = ['ChatGPT', 'Claude', 'Gemini'];

const BASE: Prompt[] = [
  // ---------- Cinematography: shot sizes ----------
  {
    slug: 'establishing-shot', title: 'Establishing shot', field: 'cinema', group: 'Shot sizes',
    summary: 'A very wide shot that shows where the story takes place before anything else happens.',
    why: 'Open a sequence, an ad or a carousel with it, so the viewer knows the world first. A small figure in the frame shows the scale.',
    prompt: 'Wide establishing shot of [place] at [time of day], a tiny lone figure in the lower third for scale. Deep focus, everything sharp from front to back, soft atmospheric haze in the distance. Cinematic colour grading, [aspect ratio] frame.',
    blanks: { place: 'a fishing village on a rocky coast', 'time of day': 'early morning fog', 'aspect ratio': '2.39:1' },
    basic: 'a fishing village', tips: ['Keep the figure small: under a tenth of the frame height.', 'Name the time of day; it decides the whole mood.', 'Follow it with a close-up of the same figure to build a mini story.'],
    tools: IMG, workshop: 'make-ai-images-look-real', ratio: '2.39:1',
  },
  {
    slug: 'close-up', title: 'Close-up', field: 'cinema', group: 'Shot sizes',
    summary: 'The face fills the frame, so every small emotion is visible.',
    why: 'Use it for the emotional moment: a reaction, a decision, a product being smelled or tasted.',
    prompt: 'Close-up of [person]\'s face, [emotion], filling the frame from chin to forehead. Soft window light from one side, natural skin texture with visible pores, shallow depth of field, 85mm lens, background completely blurred.',
    blanks: { person: 'an older fisherman with a grey beard', emotion: 'quietly proud, almost smiling' },
    basic: 'a man\'s face', tips: ['Describe one clear emotion, not a list.', 'Ask for real skin texture, or the face turns plastic.', '85mm or longer flatters faces; wide lenses distort them.'],
    tools: IMG, workshop: 'make-ai-images-look-real', ratio: '4:5',
  },
  {
    slug: 'extreme-close-up', title: 'Extreme close-up', field: 'cinema', group: 'Shot sizes',
    summary: 'One small detail fills the whole frame: an eye, a hand, a texture.',
    why: 'Great for tension, luxury details and product craftsmanship. It makes ordinary things feel important.',
    prompt: 'Extreme close-up of [detail], filling the entire frame. Macro lens, razor-thin focus on [focus point], everything else melting into soft blur. Dramatic side light that shows every texture.',
    blanks: { detail: 'a watchmaker\'s fingertips holding a tiny gear', 'focus point': 'the teeth of the gear' },
    basic: 'a hand holding a gear', tips: ['Say exactly which point is sharp.', 'Side light shows texture; front light flattens it.', 'Works well as the second frame after a wide shot.'],
    tools: IMG, workshop: 'make-ai-images-look-real', ratio: '16:9',
  },
  {
    slug: 'medium-shot', title: 'Medium shot', field: 'cinema', group: 'Shot sizes',
    summary: 'The person from the waist up: close enough for expression, wide enough for gestures.',
    why: 'The everyday workhorse for talking heads, presenters, interviews and lifestyle images.',
    prompt: 'Medium shot of [person] from the waist up, [action], in [setting]. Eye-level camera, 50mm lens, soft key light from the front left, background slightly out of focus but recognisable. Natural, documentary feel.',
    blanks: { person: 'a young barista in a denim apron', action: 'laughing while pouring latte art', setting: 'a sunny corner café' },
    basic: 'a barista making coffee', tips: ['Give the person something to do with their hands.', 'Keep the background recognisable but soft.', 'Eye level feels honest; use it for testimonials.'],
    tools: IMG, workshop: 'make-ai-images-look-real', ratio: '3:2',
  },
  // ---------- Cinematography: camera angles ----------
  {
    slug: 'low-angle-shot', title: 'Low-angle shot', field: 'cinema', group: 'Camera angles',
    summary: 'The camera looks up at the subject, making it feel tall, strong or heroic.',
    why: 'Use it to make a person, a building or a product feel powerful and confident.',
    prompt: 'Low-angle shot looking up at [subject], camera close to the ground, [sky or ceiling] behind. Wide 24mm lens for dramatic perspective, strong rim light outlining the edges, bold and heroic mood.',
    blanks: { subject: 'a female athlete in running gear standing tall', 'sky or ceiling': 'a deep blue evening sky' },
    basic: 'an athlete standing', tips: ['"Camera close to the ground" makes the angle stronger.', 'A plain sky behind keeps the subject clean.', 'Combine with a wide lens for extra drama.'],
    tools: IMG, workshop: 'make-ai-images-look-real', ratio: '4:5',
  },
  {
    slug: 'high-angle-shot', title: 'High-angle shot', field: 'cinema', group: 'Camera angles',
    summary: 'The camera looks down at the subject, making it feel small, calm or vulnerable.',
    why: 'Good for showing someone overwhelmed, alone or at rest, and for tidy overviews of a space.',
    prompt: 'High-angle shot looking down at [subject] from above, [surroundings] all around. 35mm lens, soft even daylight, muted colours, quiet and reflective mood.',
    blanks: { subject: 'a student asleep on an open book', surroundings: 'piles of papers and coffee cups on a wooden table' },
    basic: 'a student sleeping on a desk', tips: ['Fill the space around the subject to tell the story.', 'Muted colours support the quiet mood.', 'Higher camera, smaller subject.'],
    tools: IMG, workshop: 'make-ai-images-look-real', ratio: '3:2',
  },
  {
    slug: 'birds-eye-view', title: 'Bird\'s-eye view', field: 'cinema', group: 'Camera angles',
    summary: 'Straight down from directly above, turning scenes into patterns and maps.',
    why: 'Use it for graphic, eye-catching images: streets, crowds, food tables, sports fields.',
    prompt: 'Bird\'s-eye view, camera pointing straight down from high above [scene]. Strong graphic shapes and long shadows, [light], clean geometric composition, drone photography style.',
    blanks: { scene: 'a seaside pool with striped sun loungers', light: 'late afternoon sun' },
    basic: 'a pool from above', tips: ['"Straight down" avoids a tilted view.', 'Low sun gives long shadows that add depth.', 'Look for repeating shapes.'],
    tools: IMG, workshop: 'make-ai-images-look-real', ratio: '1:1',
  },
  {
    slug: 'dutch-angle', title: 'Dutch angle', field: 'cinema', group: 'Camera angles',
    summary: 'The camera is tilted, so the horizon runs at a slant and the scene feels uneasy.',
    why: 'Use it for tension, confusion or energy, such as a thriller moment or a hectic city scene.',
    prompt: 'Dutch angle shot tilted about 25 degrees of [scene], horizon running diagonally across the frame. Hard contrast, [colour] light spilling from one side, tense and unsettling mood.',
    blanks: { scene: 'a man in a suit running down a narrow staircase', colour: 'harsh green fluorescent' },
    basic: 'a man running down stairs', tips: ['Give the tilt a number; "slightly tilted" is often ignored.', 'Use it once in a series, not every shot.', 'Hard light adds to the tension.'],
    tools: IMG, workshop: 'make-ai-images-look-real', ratio: '16:9',
  },
  // ---------- Cinematography: camera movement (video) ----------
  {
    slug: 'dolly-in', title: 'Dolly-in', field: 'cinema', group: 'Camera movement',
    summary: 'The camera slowly moves towards the subject, pulling the viewer into the moment.',
    why: 'Use it in video to build focus and emotion, or to reveal a product detail.',
    prompt: 'Slow dolly-in towards [subject] over [seconds] seconds, starting wide and ending in a medium close-up. Smooth, steady camera, [light], subtle film grain, no cuts.',
    blanks: { subject: 'a woman reading a letter by a window', seconds: '5', light: 'warm late-afternoon window light' },
    basic: 'a woman reading a letter, video', tips: ['Give the length in seconds.', 'Say where it starts and where it ends.', '"No cuts" keeps it one smooth move.'],
    tools: VID, workshop: 'social-videos-without-filming', ratio: '16:9',
  },
  {
    slug: 'tracking-shot', title: 'Tracking shot', field: 'cinema', group: 'Camera movement',
    summary: 'The camera moves alongside the subject at the same speed, as if travelling with them.',
    why: 'Perfect for walking, running, cycling or driving scenes that should feel alive.',
    prompt: 'Side tracking shot moving alongside [subject] at the same speed, [setting] passing by in the background with motion blur. Subject stays sharp in the centre, [time of day], energetic and smooth.',
    blanks: { subject: 'a cyclist in a yellow jacket', setting: 'a row of colourful shopfronts', 'time of day': 'golden hour' },
    basic: 'a cyclist riding, video', tips: ['Mention background motion blur for a sense of speed.', 'Keep the subject centred and sharp.', 'Side tracking reads better than following from behind.'],
    tools: VID, workshop: 'social-videos-without-filming', ratio: '16:9',
  },
  {
    slug: 'orbit-shot', title: 'Orbit shot', field: 'cinema', group: 'Camera movement',
    summary: 'The camera circles around the subject, showing it from every side.',
    why: 'The classic move for product reveals, hero moments and fashion looks.',
    prompt: 'Smooth 180-degree orbit shot circling around [subject] standing on [surface], camera at chest height. Clean studio background in [colour], soft top light, the subject stays perfectly still and sharp.',
    blanks: { subject: 'a pair of white sneakers', surface: 'a small concrete plinth', colour: 'pale sage green' },
    basic: 'sneakers rotating, video', tips: ['Say how far it circles: 90, 180 or 360 degrees.', 'Ask for the subject to stay still; only the camera moves.', 'A plain background keeps it premium.'],
    tools: VID, workshop: 'still-images-to-video-ads', ratio: '1:1',
  },
  // ---------- Cinematography: lenses & focus ----------
  {
    slug: 'wide-angle-lens', title: 'Wide-angle lens', field: 'cinema', group: 'Lenses & focus',
    summary: 'A 16–24mm lens fits a lot into the frame and exaggerates depth.',
    why: 'Use it for interiors, landscapes and dynamic action. Avoid it for flattering portraits.',
    prompt: 'Shot on a 16mm wide-angle lens inside [space], strong perspective lines pulling towards the centre, [subject] in the foreground close to the camera. Bright, airy light, everything in focus.',
    blanks: { space: 'a bright modern library with tall shelves', subject: 'a reading chair' },
    basic: 'a modern library', tips: ['Put something close to the lens to show the depth.', 'Straight lines will bend slightly at the edges; that\'s the look.', 'Perfect for real estate and interior images.'],
    tools: IMG, workshop: 'show-spaces-before-built', ratio: '3:2',
  },
  {
    slug: 'telephoto-compression', title: 'Telephoto compression', field: 'cinema', group: 'Lenses & focus',
    summary: 'A long 200mm lens stacks distant things together, making the background look huge and close.',
    why: 'Use it to make a moon, mountain or city skyline tower behind your subject.',
    prompt: 'Shot on a 200mm telephoto lens from far away: [subject] in the foreground with a giant [background] looming right behind. Strong compression, flattened perspective, [time of day], crisp detail.',
    blanks: { subject: 'a lone hiker on a ridge', background: 'full moon rising', 'time of day': 'blue hour' },
    basic: 'a hiker and the moon', tips: ['"From far away" is what makes the background big.', 'Keep the subject small and simple.', 'Blue hour makes the moon glow.'],
    tools: IMG, workshop: 'make-ai-images-look-real', ratio: '16:9',
  },
  {
    slug: 'shallow-depth-of-field', title: 'Shallow depth of field', field: 'cinema', group: 'Lenses & focus',
    summary: 'Only a thin slice is sharp; everything else melts into soft blur.',
    why: 'It separates the subject from a busy background and instantly looks more professional.',
    prompt: '[Subject] in sharp focus, shot at f/1.4 on an 85mm lens, background of [background] dissolved into soft creamy bokeh with round light spots. Natural light, high detail on the subject only.',
    blanks: { Subject: 'A glass of iced coffee on a café table', background: 'string lights and passing people' },
    basic: 'a glass of iced coffee', tips: ['f/1.4 or f/1.8 signals strong blur.', 'Lights in the background become pretty bokeh circles.', 'Keep the subject at the same distance as your focus point.'],
    tools: IMG, workshop: 'product-photos-from-your-phone', ratio: '4:5',
  },
  // ---------- Cinematography: lighting ----------
  {
    slug: 'neon-rain-street', title: 'Neon rain street at night', field: 'cinema', group: 'Lighting',
    summary: 'A moody film still: one figure, a wet street, neon reflections and haze.',
    why: 'Use it for dramatic, cinematic images with strong atmosphere, such as posters, music covers or story openers.',
    prompt: 'Cinematic film still of [subject] walking alone through a narrow city street at night, just after rain. Wet cobblestones reflect [colour] neon signs. Shot on a 35mm lens at eye level, shallow depth of field, soft haze in the air. Moody high-contrast light, gentle film grain, [aspect ratio] widescreen frame.',
    blanks: { subject: 'a woman in a long trench coat', colour: 'red and teal', 'aspect ratio': '2.39:1' },
    basic: 'a woman walking in a street at night', tips: ['24mm feels wide and lonely, 85mm feels close and personal.', 'Two neon colours look cinematic; five look like a video game.', 'For a series, keep the subject description identical.'],
    tools: IMG, workshop: 'make-ai-images-look-real', ratio: '2.39:1',
  },
  {
    slug: 'golden-hour-backlight', title: 'Golden hour backlight', field: 'cinema', group: 'Lighting',
    summary: 'Low sun behind the subject gives a warm glow and a bright outline around hair and edges.',
    why: 'The easiest way to make people, food and products look warm, happy and expensive.',
    prompt: '[Subject] backlit by the low golden-hour sun, warm rim light glowing around the hair and edges, soft lens flare, gentle haze. Shot on 85mm, shallow depth of field, warm amber tones, [setting] in the background.',
    blanks: { Subject: 'A mother lifting her toddler in the air', setting: 'a wheat field' },
    basic: 'a mother and child in a field', tips: ['Put the sun behind the subject, not behind the camera.', 'A little lens flare adds warmth; ask for "soft".', 'Works for products too: try a perfume bottle.'],
    tools: IMG, workshop: 'make-ai-images-look-real', ratio: '3:2',
  },
  {
    slug: 'rembrandt-lighting', title: 'Rembrandt lighting', field: 'cinema', group: 'Lighting',
    summary: 'One soft light from the side leaves a small triangle of light on the shadowed cheek.',
    why: 'A classic, painterly portrait light that feels serious, artistic and timeless.',
    prompt: 'Portrait of [person] with Rembrandt lighting: one soft light from high on the left, a small triangle of light on the shadowed right cheek. Dark [background], deep shadows, rich textures, oil-painting mood.',
    blanks: { person: 'a ceramic artist with clay on her hands', background: 'charcoal-grey studio wall' },
    basic: 'portrait of a ceramic artist', tips: ['Name the triangle; it\'s what makes it Rembrandt.', 'A dark background keeps it dramatic.', 'Great for "meet the maker" brand stories.'],
    tools: IMG, workshop: 'make-ai-images-look-real', ratio: '4:5',
  },
  {
    slug: 'silhouette', title: 'Silhouette', field: 'cinema', group: 'Lighting',
    summary: 'The subject is pure black against a bright background: shape tells the whole story.',
    why: 'Strong, simple and mysterious, ideal for posters and thumbnails where the shape must read at a glance.',
    prompt: 'Silhouette of [subject] completely black against a bright [background], crisp clean outline, no detail inside the shape. Minimal composition, subject on the left third, lots of empty space.',
    blanks: { subject: 'a dancer mid-leap', background: 'orange sunset sky' },
    basic: 'a dancer at sunset', tips: ['Choose a pose with a clear, readable shape.', 'Say "no detail inside the shape" to keep it pure black.', 'Leave empty space for text if it\'s a poster.'],
    tools: IMG, workshop: 'make-ai-images-look-real', ratio: '16:9',
  },
  // ---------- Cinematography: composition ----------
  {
    slug: 'rule-of-thirds', title: 'Rule of thirds', field: 'cinema', group: 'Composition',
    summary: 'The subject sits on one third of the frame instead of the middle, which feels natural and balanced.',
    why: 'An easy fix for flat, centred images, and it leaves room for text on ads.',
    prompt: '[Subject] placed on the right third of the frame, [left side] filling the open space on the left. Balanced rule-of-thirds composition, horizon on the lower third, [light].',
    blanks: { Subject: 'A red vintage bicycle leaning on a lamp post', 'left side': 'an empty cobbled square', light: 'soft overcast daylight' },
    basic: 'a red bicycle', tips: ['Say which third: left or right.', 'Put the horizon on the upper or lower third, never the middle.', 'The empty side is where your headline goes.'],
    tools: IMG, workshop: 'first-ad-campaign', ratio: '16:9',
  },
  {
    slug: 'leading-lines', title: 'Leading lines', field: 'cinema', group: 'Composition',
    summary: 'Roads, rails or walls guide the eye straight to the subject.',
    why: 'Makes viewers look exactly where you want, perfect for hero images and covers.',
    prompt: '[Lines] leading from the bottom corners straight towards [subject] in the centre distance. Symmetrical composition, strong perspective, [mood] colours.',
    blanks: { Lines: 'Long train tracks', subject: 'a small red lantern', mood: 'misty blue' },
    basic: 'train tracks', tips: ['Say where the lines start and where they end.', 'A small, bright subject at the end pops.', 'Fog adds depth along the lines.'],
    tools: IMG, workshop: 'make-ai-images-look-real', ratio: '3:2',
  },
  {
    slug: 'frame-within-a-frame', title: 'Frame within a frame', field: 'cinema', group: 'Composition',
    summary: 'A doorway, window or arch frames the subject inside the picture.',
    why: 'Adds depth and focus, and makes a simple scene look composed and intentional.',
    prompt: '[Subject] seen through [frame] in the foreground, the frame dark and slightly out of focus, the subject bright and sharp in the middle distance. Layered depth, [light].',
    blanks: { Subject: 'A chef plating a dish', frame: 'a round kitchen pass-through window', light: 'warm tungsten kitchen light' },
    basic: 'a chef plating food', tips: ['Keep the frame darker than the subject.', 'A slightly blurred frame adds depth.', 'Arches, mirrors and car windows all work.'],
    tools: IMG, workshop: 'make-ai-images-look-real', ratio: '4:5',
  },
  // ---------- Product photos ----------
  {
    slug: 'white-background-packshot', title: 'White background packshot', field: 'product', group: 'Studio',
    summary: 'The product alone on pure white, evenly lit, for shops and marketplaces.',
    why: 'Most marketplaces want it, and it\'s the base image for every other product shot.',
    prompt: 'Professional packshot of [product] on a pure white background, centred, front three-quarter view. Soft even studio lighting from both sides, a soft natural shadow under the product, true-to-life colours, sharp label details.',
    blanks: { product: 'a matte black stainless steel water bottle' },
    basic: 'a water bottle', tips: ['Upload your real product photo as a reference.', 'Ask for "true-to-life colours" so it matches what buyers receive.', 'Three-quarter view shows shape and depth.'],
    tools: IMG, workshop: 'product-photos-from-your-phone', ratio: '1:1',
  },
  {
    slug: 'floating-product', title: 'Floating product', field: 'product', group: 'Studio',
    summary: 'The product hovers in the air with a soft shadow below, which feels modern and light.',
    why: 'Stands out in feeds and ads, and suits tech, cosmetics and footwear.',
    prompt: '[Product] floating in mid-air, slightly tilted, soft shadow on the [colour] surface below. Clean seamless background in the same colour, soft studio light, crisp detail, minimal and modern.',
    blanks: { Product: 'A pair of wireless earbuds with their open case', colour: 'pastel lilac' },
    basic: 'wireless earbuds', tips: ['A shadow below sells the floating effect.', 'Matching background and surface colour looks premium.', 'A slight tilt adds movement.'],
    tools: IMG, workshop: 'product-photos-from-your-phone', ratio: '4:5',
  },
  {
    slug: 'splash-shot', title: 'Splash shot', field: 'product', group: 'Studio',
    summary: 'Liquid splashes frozen in mid-air around the product.',
    why: 'Shows freshness and energy. The classic look for drinks, skincare and fruit.',
    prompt: '[Product] surrounded by a frozen splash of [liquid], droplets suspended in mid-air, high-speed photography. Dark [background], bright rim lighting catching every droplet, ultra sharp.',
    blanks: { Product: 'A can of sparkling lemon soda', liquid: 'clear water with lemon slices', background: 'deep navy' },
    basic: 'a soda can with water', tips: ['"High-speed photography" freezes the droplets.', 'A dark background makes the liquid shine.', 'Add an ingredient to tell the flavour.'],
    tools: IMG, workshop: 'product-photos-from-your-phone', ratio: '4:5',
  },
  {
    slug: 'product-in-use', title: 'Product in use', field: 'product', group: 'Lifestyle',
    summary: 'A real-looking person using the product in everyday life.',
    why: 'Helps buyers imagine owning it. Lifestyle images often convert better than packshots.',
    prompt: '[Person] using [product] in [setting], natural candid moment, not looking at the camera. Soft natural light, shallow depth of field, product clearly visible and sharp, authentic lifestyle photography.',
    blanks: { Person: 'A young man in a hoodie', product: 'a canvas backpack', setting: 'a busy train station' },
    basic: 'a man with a backpack', tips: ['"Not looking at the camera" feels authentic.', 'Keep the product sharp even if the scene is soft.', 'Match the setting to your real buyer.'],
    tools: IMG, workshop: 'product-photos-from-your-phone', ratio: '4:5',
  },
  {
    slug: 'flat-lay', title: 'Flat lay', field: 'product', group: 'Lifestyle',
    summary: 'Products and props arranged neatly and shot straight from above.',
    why: 'Perfect for bundles, gift sets, outfits and "what\'s in my bag" posts.',
    prompt: 'Flat lay shot from directly above of [product] arranged with [props] on [surface]. Neat, balanced spacing, soft diffused daylight, gentle shadows, [colour] colour palette.',
    blanks: { product: 'a skincare set of three bottles', props: 'eucalyptus leaves, a towel and a ceramic dish', surface: 'light travertine stone', colour: 'calm neutral' },
    basic: 'skincare products', tips: ['"Directly above" keeps it a true flat lay.', 'Three to five props are enough.', 'Pick one colour palette for everything.'],
    tools: IMG, workshop: 'product-photos-from-your-phone', ratio: '1:1',
  },
  {
    slug: 'seasonal-scene', title: 'Seasonal scene', field: 'product', group: 'Lifestyle',
    summary: 'The product placed in a holiday or seasonal setting for campaigns.',
    why: 'Fresh images for every sale and holiday without a new shoot each time.',
    prompt: '[Product] on [surface] in a cosy [season] scene, surrounded by [props]. Warm soft light, shallow depth of field, festive but uncluttered, product in sharp focus in the centre.',
    blanks: { Product: 'A scented candle in an amber glass jar', surface: 'a wooden windowsill', season: 'winter', props: 'pine branches, fairy lights and snow outside the window' },
    basic: 'a candle for Christmas', tips: ['Keep props in the background so the product leads.', 'Reuse the same product reference for every season.', 'Leave space for a sale message.'],
    tools: IMG, workshop: 'product-photos-from-your-phone', ratio: '4:5',
  },
  // ---------- People & characters ----------
  {
    slug: 'professional-headshot', title: 'Professional headshot', field: 'people', group: 'Portraits',
    summary: 'A clean, friendly headshot for LinkedIn, team pages and speaker bios.',
    why: 'Fresh, consistent headshots without booking a photographer.',
    prompt: 'Professional headshot of [person], head and shoulders, friendly confident smile, looking at the camera. Wearing [clothing]. Soft studio light, [background] background, natural skin texture, 85mm lens.',
    blanks: { person: 'the person in my reference photo', clothing: 'a navy blazer over a white T-shirt', background: 'soft warm grey' },
    basic: 'a professional headshot', tips: ['Upload a clear selfie as the reference.', 'Ask for natural skin texture to avoid a fake look.', 'Use the same background for your whole team.'],
    tools: IMG, workshop: 'photos-of-you-from-one-selfie', ratio: '4:5',
  },
  {
    slug: 'editorial-fashion-portrait', title: 'Editorial fashion portrait', field: 'people', group: 'Portraits',
    summary: 'A magazine-style portrait with a strong pose, styling and mood.',
    why: 'Ideal for lookbooks, brand campaigns and personal branding that should feel premium.',
    prompt: 'Editorial fashion portrait of [model] wearing [outfit], strong confident pose, full body, in [location]. Shot on medium format, soft directional light, muted [colour] palette, high-fashion magazine style.',
    blanks: { model: 'a tall model with short silver hair', outfit: 'an oversized camel wool coat', location: 'an empty brutalist concrete stairway', colour: 'beige and grey' },
    basic: 'a model in a coat', tips: ['"Medium format" adds a rich, high-end look.', 'Name the location; it sets the story.', 'Keep the palette to two or three colours.'],
    tools: IMG, workshop: 'consistent-characters-and-products', ratio: '4:5',
  },
  {
    slug: 'character-sheet', title: 'Character reference sheet', field: 'people', group: 'Characters',
    summary: 'One character shown from the front, side and back on one page, for consistent images later.',
    why: 'Create it once, then reuse it to keep the same face and outfit in every future image.',
    prompt: 'Character reference sheet of [character]: front view, side view and back view standing side by side, plus a close-up of the face. Same outfit and proportions in every view, plain [colour] background, even lighting.',
    blanks: { character: 'a friendly delivery courier with curly red hair and a green cap', colour: 'light grey' },
    basic: 'a delivery courier character', tips: ['Use this sheet as the reference for every later image.', 'Keep the background plain so nothing distracts.', 'Add a colour list for outfit details if they drift.'],
    tools: IMG, workshop: 'consistent-characters-and-products', ratio: '16:9',
  },
  {
    slug: 'candid-street-portrait', title: 'Candid street portrait', field: 'people', group: 'Portraits',
    summary: 'A natural, unposed moment of a person in the city.',
    why: 'Feels real and relatable, great for stories, blogs and social posts.',
    prompt: 'Candid street portrait of [person] [action] on [street], caught in a natural moment, not posing. 35mm lens, available light, slight film grain, documentary style, background people softly blurred.',
    blanks: { person: 'an elderly man in a flat cap', action: 'laughing with a friend', street: 'a market street in Lisbon' },
    basic: 'an old man in the street', tips: ['"Not posing" is the key phrase.', '35mm feels like being there.', 'Real places add authenticity.'],
    tools: IMG, workshop: 'make-ai-images-look-real', ratio: '3:2',
  },
  {
    slug: 'brand-mascot', title: 'Brand mascot', field: 'people', group: 'Characters',
    summary: 'A friendly character that represents your brand in posts and ads.',
    why: 'A recognisable mascot makes a small brand memorable, and you can reuse it everywhere.',
    prompt: 'Friendly brand mascot: [character], simple rounded shapes, big expressive eyes, [colour] main colour, waving hello. Clean 3D render style, soft studio lighting, plain white background, full body.',
    blanks: { character: 'a small cheerful coffee bean with tiny arms and legs', colour: 'warm brown with a mint scarf' },
    basic: 'a coffee bean mascot', tips: ['Simple shapes stay consistent across images.', 'Choose one signature detail (a scarf, a hat).', 'Make a character sheet next, then keep reusing it.'],
    tools: IMG, workshop: 'consistent-characters-and-products', ratio: '1:1',
  },
  // ---------- Work with ChatGPT & Claude ----------
  {
    slug: 'deck-outline', title: 'Presentation outline', field: 'work', group: 'Plan & present',
    summary: 'A slide-by-slide outline with headlines that tell the story on their own.',
    why: 'Start every deck here: get the story right before you design anything.',
    prompt: 'You are an experienced presentation coach. Create a [number]-slide outline for a presentation to [audience] about [topic]. The goal is [goal]. For each slide give: a headline that states the main point as a full sentence, three supporting points, and one idea for a visual. First ask me up to three questions if anything important is missing.',
    blanks: { number: '10', audience: 'possible investors', topic: 'our new meal-prep delivery service', goal: 'to get a follow-up meeting' },
    basic: 'make me a presentation about my business', tips: ['Headlines as full sentences make the deck readable without you.', 'Letting it ask questions first saves rewrites.', 'Paste in your real numbers and notes.'],
    tools: CHAT, workshop: 'brief-to-deck-or-prototype',
    result: 'A numbered list of slides, each with a one-sentence headline, three bullets and a visual idea, plus a few questions about missing details.',
  },
  {
    slug: 'cold-outreach-email', title: 'Cold outreach email', field: 'work', group: 'Write & reply',
    summary: 'A short, personal first email that gets replies instead of being ignored.',
    why: 'For sales, partnerships and collaborations: short and specific beats long and generic.',
    prompt: 'Write a cold email from me, [your role], to [recipient] at [company]. I want to offer [offer]. Keep it under 120 words, one clear reason it\'s relevant to them, no buzzwords, and end with one simple question. Give me three subject lines to choose from.',
    blanks: { 'your role': 'founder of a small AI training company', recipient: 'the head of marketing', company: 'a mid-size fashion brand', offer: 'a 2-hour hands-on AI workshop for their team' },
    basic: 'write a sales email', tips: ['A word limit forces it to be clear.', 'Give one real reason it matters to them.', 'End with a question, not a demand for a meeting.'],
    tools: CHAT, workshop: 'delegate-to-ai-assistants',
    result: 'A short email under 120 words with one relevant hook and a closing question, plus three subject line options.',
  },
  {
    slug: 'meeting-notes-to-actions', title: 'Meeting notes to action list', field: 'work', group: 'Organise',
    summary: 'Turn messy notes or a transcript into decisions, tasks and owners.',
    why: 'Saves the hour after every meeting and makes sure nothing is forgotten.',
    prompt: 'Here are my notes from a meeting about [topic]: [paste notes]. Turn them into: 1) the decisions we made, 2) a table of action items with owner and deadline, 3) open questions. Use only what is in the notes; write "not stated" if an owner or date is missing.',
    blanks: { topic: 'the spring product launch', 'paste notes': '(paste your notes or transcript here)' },
    basic: 'summarise this meeting', tips: ['"Use only what is in the notes" stops it inventing tasks.', 'A table makes owners and dates easy to scan.', 'Paste the full transcript if you have one.'],
    tools: CHAT, workshop: 'delegate-to-ai-assistants',
    result: 'Three short sections: decisions, an action table (task, owner, deadline) and open questions, with gaps marked "not stated".',
  },
  {
    slug: 'social-content-calendar', title: 'Social media content calendar', field: 'work', group: 'Plan & present',
    summary: 'A month of post ideas with hooks, formats and captions in one table.',
    why: 'Never stare at a blank screen again: plan a month in ten minutes.',
    prompt: 'Act as a social media strategist for [business], whose customers are [audience]. Create a [weeks]-week content calendar for [platform] with [posts per week] posts per week. For each post give: day, format (reel, carousel or photo), a scroll-stopping first line, the main message and a short caption. Mix education, behind-the-scenes and selling posts.',
    blanks: { business: 'a small bakery', audience: 'young families in the neighbourhood', weeks: '4', platform: 'Instagram', 'posts per week': '3' },
    basic: 'give me instagram post ideas', tips: ['Describe your customers, not just your business.', 'Ask for a mix so it doesn\'t only sell.', 'Then ask it to write the full caption for any post.'],
    tools: CHAT, workshop: 'first-ad-campaign',
    result: 'A table with one row per post: day, format, hook line, message and caption, balanced across education, behind-the-scenes and offers.',
  },
  {
    slug: 'research-brief', title: 'Research brief', field: 'work', group: 'Research',
    summary: 'A clear, sourced overview of a topic before you make a decision.',
    why: 'Get up to speed fast, with sources you can check instead of guesses.',
    prompt: 'Research [topic] for me. I need it to decide [decision]. Give me: a five-sentence summary, the main options with pros and cons in a table, the three biggest risks, and links to the sources you used. Say clearly when something is uncertain or when sources disagree.',
    blanks: { topic: 'online payment providers for a small EU shop', decision: 'which provider to sign up with this month' },
    basic: 'tell me about payment providers', tips: ['Say what the research is for; it focuses the answer.', 'Ask for sources and check the important ones.', 'Use an assistant with web search switched on.'],
    tools: CHAT, workshop: 'delegate-to-ai-assistants',
    result: 'A short summary, a comparison table, three risks and a list of source links, with uncertain points flagged.',
  },
  {
    slug: 'product-description', title: 'Product description', field: 'work', group: 'Write & reply',
    summary: 'Benefit-led product copy for your shop, in your brand\'s voice.',
    why: 'Better descriptions help both buyers and Google understand what you sell.',
    prompt: 'Write a product description for [product] for my online shop. My customers are [audience] and my brand voice is [voice]. Include: a one-line headline, a short paragraph on the main benefit, five bullet points of features written as benefits, and a care or usage note. About 150 words, no exaggerated claims.',
    blanks: { product: 'a handmade linen apron with two deep pockets', audience: 'home cooks who love quality basics', voice: 'warm, simple and a little witty' },
    basic: 'write a description for my apron', tips: ['Describe your buyer and your tone.', '"No exaggerated claims" keeps it honest and legal.', 'Paste in the real materials and sizes.'],
    tools: CHAT, workshop: 'delegate-to-ai-assistants',
    result: 'A headline, a benefit paragraph, five benefit-led bullets and a care note, around 150 words in your voice.',
  },
  {
    slug: 'customer-reply', title: 'Calm customer reply', field: 'work', group: 'Write & reply',
    summary: 'A kind, clear answer to an unhappy customer that solves the problem.',
    why: 'Answer fast without sounding defensive, and keep the customer.',
    prompt: 'Help me reply to this customer message: [paste message]. Our policy is [policy]. Write a reply that thanks them, shows we understood the problem, explains clearly what we can do, and ends with the next step. Friendly and calm, no corporate phrases, under 120 words.',
    blanks: { 'paste message': '(paste the customer\'s message here)', policy: 'free replacement for damaged items within 30 days' },
    basic: 'reply to an angry customer', tips: ['Always paste your actual policy.', 'Read it once before sending: you know the customer.', 'Ask for a shorter version for chat or SMS.'],
    tools: CHAT, workshop: 'delegate-to-ai-assistants',
    result: 'A short, warm reply that acknowledges the problem, explains the solution within your policy and gives a clear next step.',
  },
  {
    slug: 'job-post', title: 'Job post', field: 'work', group: 'Organise',
    summary: 'A clear, inclusive job ad that attracts the right people.',
    why: 'A good job post saves hours of sorting through the wrong applications.',
    prompt: 'Write a job post for a [role] at [company], a [company description]. Include: a two-sentence intro about the team, what the person will do in their first three months, must-have and nice-to-have skills in separate lists, what we offer, and how to apply. Use plain, inclusive language and keep it under 350 words.',
    blanks: { role: 'part-time social media assistant', company: 'Learn by Lunch', 'company description': 'small online school for practical AI skills' },
    basic: 'write a job ad for social media', tips: ['"First three months" makes the job concrete.', 'Split must-have and nice-to-have so more people apply.', 'Add the salary range if you can: it gets more replies.'],
    tools: CHAT, workshop: 'delegate-to-ai-assistants',
    result: 'A structured job post: intro, first-90-days tasks, two skill lists, benefits and how to apply, under 350 words.',
  },
];

// Search phrases for the first 40 prompts (the new ones carry their own).
const KEYWORDS: Record<string, string> = {
  'establishing-shot': 'Establishing shot prompt', 'close-up': 'Close-up shot prompt', 'extreme-close-up': 'Extreme close-up prompt',
  'medium-shot': 'Medium shot prompt', 'low-angle-shot': 'Low angle shot prompt', 'high-angle-shot': 'High angle shot prompt',
  'birds-eye-view': "Bird's eye view prompt", 'dutch-angle': 'Dutch angle prompt', 'dolly-in': 'Dolly in camera movement prompt',
  'tracking-shot': 'Tracking shot prompt', 'orbit-shot': 'Orbit shot prompt for AI video', 'wide-angle-lens': 'Wide angle lens prompt',
  'telephoto-compression': 'Telephoto lens prompt', 'shallow-depth-of-field': 'Shallow depth of field prompt', 'neon-rain-street': 'Cinematic AI image prompt',
  'golden-hour-backlight': 'Golden hour prompt', 'rembrandt-lighting': 'Rembrandt lighting prompt', silhouette: 'Silhouette prompt',
  'rule-of-thirds': 'Rule of thirds prompt', 'leading-lines': 'Leading lines prompt', 'frame-within-a-frame': 'Frame within a frame prompt',
  'white-background-packshot': 'Product photography prompt', 'floating-product': 'Floating product prompt', 'splash-shot': 'Product splash photography prompt',
  'product-in-use': 'Lifestyle product photo prompt', 'flat-lay': 'Flat lay prompt', 'seasonal-scene': 'Christmas product photo prompt',
  'professional-headshot': 'Professional headshot prompt', 'editorial-fashion-portrait': 'Fashion photography prompt', 'character-sheet': 'Character sheet prompt',
  'candid-street-portrait': 'Street photography prompt', 'brand-mascot': 'Mascot prompt', 'deck-outline': 'ChatGPT presentation prompt',
  'cold-outreach-email': 'Cold email prompt', 'meeting-notes-to-actions': 'Meeting notes prompt', 'social-content-calendar': 'Social media post prompt',
  'research-brief': 'ChatGPT research prompt', 'product-description': 'Product description prompt', 'customer-reply': 'Customer service reply prompt',
  'job-post': 'Job description prompt',
};
for (const p of BASE) p.keyword = KEYWORDS[p.slug];
export const PROMPTS: Prompt[] = [...BASE, ...MORE];
// Order on the library page follows FIELDS.

export const PROMPT_BY_SLUG = Object.fromEntries(PROMPTS.map((p) => [p.slug, p]));
export const GROUPS_BY_FIELD = (Object.keys(FIELDS) as FieldKey[]).map((f) => ({
  field: f,
  label: FIELDS[f],
  groups: [...new Set(PROMPTS.filter((p) => p.field === f).map((p) => p.group))],
}));

export const kw = (p: Prompt) => p.keyword ?? `${p.title} prompt`;
export function relatedPrompts(p: Prompt, n = 4) {
  const same = PROMPTS.filter((x) => x.slug !== p.slug && x.group === p.group && x.field === p.field);
  const field = PROMPTS.filter((x) => x.slug !== p.slug && x.field === p.field && x.group !== p.group);
  return [...same, ...field].slice(0, n);
}
