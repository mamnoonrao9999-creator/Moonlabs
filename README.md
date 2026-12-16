# Vidfolio

A one-page website for a talking-head video editor.
Built with Next.js (App Router), JavaScript and Tailwind CSS.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:3000

To check the finished version: `npm run build`, then `npm start`.

## Change things

| What | Where |
| --- | --- |
| Name, contact link, lists, steps and questions | `src/lib/site.js` |
| Headlines | the file for that section in `src/components` |
| Button text | `src/components/Button.js` |
| Colours and spacing | `src/app/globals.css` |
| Videos | `public/videos` |
| Picture shown while a video loads | `public/images` (same name as the video) |

Add your contact link first: `contactUrl` in `src/lib/site.js`. Every main button uses it.

### Replace a video

1. Save yours with the same name, for example `public/videos/podcast.mp4`.
2. Save a still from it as `public/images/podcast.webp`.
3. If the face is not in the middle, change `face` for that clip in `src/lib/site.js` (0 is left, 1 is right).

Keep each clip short (about 10 to 15 seconds) and under 4 MB so the page stays fast.

`course.mp4` is also the video in "One take, four passes". If you replace it, set its length in
`passVideo.seconds` and replace `shot-1.webp` to `shot-5.webp`, the small pictures on the track.

## Files

```
src/app         layout, page, styles, font, icon
src/components  one file per section, plus small shared parts
src/lib         site.js (text and settings), motion.js (animation helpers)
public          videos and images
```

## Credits

The clips are stock videos from Mixkit (free licence): 28287, 4834, 42323, 52195, 2960, 44048.
The font is Mona Sans (Open Font License, see `src/app/fonts/LICENSE.txt`).
