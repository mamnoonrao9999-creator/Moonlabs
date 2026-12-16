// Everything you are likely to change lives in this file.

const name = "Vidfolio";

export const site = {
  name,
  // WhatsApp, booking page or form link. Every main button uses it.
  contactUrl: "",
  title: `${name}, editing for talking-head videos`,
  description:
    "Video editing for people who talk to camera. Send us the recording and get back a video people finish watching.",
};

export const links = [
  { href: "#edit", label: "The edit" },
  { href: "#work", label: "What we edit" },
  { href: "#how", label: "How it works" },
];

// The clips. To replace one, put a new .mp4 in public/videos and a still from it in public/images.
export const video = (name) => `/videos/${name}.mp4`;
export const image = (name) => `/images/${name}.webp`;

// Hero timeline. shape = width / height when the clip is open, face = where the face is (0 left, 1 right)
export const heroClips = [
  { file: "podcast", label: "Podcast", shape: 16 / 9, face: 0.52 },
  { file: "reel", label: "Reel", shape: 0.86, face: 0.5 },
  { file: "course", label: "Course", shape: 16 / 9, face: 0.49 },
  { file: "interview", label: "Interview", shape: 16 / 9, face: 0.42 },
  { file: "youtube", label: "YouTube", shape: 16 / 9, face: 0.52 },
];
export const heroPauses = [2.4, 1.8, 2.2, 1.6, 2.1, 1.9]; // seconds, one more than there are clips
export const heroKeep = 15; // seconds left when every pause is cut

// "One take, four passes"
export const passes = [
  { title: "What you send", text: "One long take, with every pause and restart left in." },
  { title: "The cut", text: "We keep the good sentences and move in when it counts." },
  { title: "The colour", text: "Clean light and natural skin.", hint: " Move over the video to compare." },
  { title: "Sound and words", text: "A clear voice, music, and captions for people on mute." },
];
export const passVideo = { file: "course", seconds: 15 };
// One caption per fifth of the video, and how close the camera is for it
export const captions = [
  { line: "Say the point first.", zoom: 1 },
  { line: "Then say why.", zoom: 1.28 },
  { line: "Keep it short.", zoom: 1.1 },
  { line: "Skip the long intro.", zoom: 1.36 },
  { line: "And stop there.", zoom: 1.16 },
];

export const screens = [
  { title: "Wide", text: "YouTube and websites", frame: "aspect-video", cell: "col-span-full desk:col-span-1" },
  { title: "Tall", text: "Reels, TikTok, Shorts", frame: "aspect-9/16", cell: "" },
  { title: "Square", text: "Feed posts and ads", frame: "aspect-square", cell: "" },
];

export const work = [
  { file: "reel", title: "Reels and Shorts", text: "One clear point, tight cuts and captions." },
  { file: "interview", title: "Podcasts", text: "The full episode, plus the short clips that bring people to it." },
  { file: "youtube", title: "YouTube", text: "Long talking videos that keep moving." },
  { file: "ad", title: "Ads", text: "You explain the offer. We test several openings." },
  { file: "course", title: "Courses", text: "Lessons that stay easy to follow." },
];

export const steps = [
  { title: "Send it", text: "Upload the whole recording, mistakes included." },
  { title: "Watch it", text: "You get a first version and tell us what to change." },
  { title: "Post it", text: "You get the final video in every size, ready to upload." },
];

export const questions = [
  {
    q: "I’m not good on camera. Does that matter?",
    a: "Less than you think. We cut the pauses, the restarts and the filler, and keep the parts where you sound like yourself.",
  },
  { q: "Can I film on my phone?", a: "Yes. Good light and clear sound matter more than the camera." },
  { q: "Can you match a style I like?", a: "Send us a link to a video you like. We use its pace and captions as a guide." },
  { q: "What if I don’t like the first version?", a: "Tell us what feels wrong, in your own words. We change it and send it again." },
];

export const crowd = ["interview", "course", "reel", "podcast", "youtube"];
