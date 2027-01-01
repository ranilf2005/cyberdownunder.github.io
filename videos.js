/* THE ONLY FILE YOU NEED TO CHANGE WHEN A VIDEO GOES LIVE.

   1. Open the video on YouTube and copy its code.
      youtube.com/watch?v=ABC123xyz00   the code is ABC123xyz00
      youtube.com/shorts/ABC123xyz00    the code is ABC123xyz00
   2. Paste it between the quotes after "youtube" and save.
   A video with no code shows "Coming soon".

   The social media links and email are below. An empty one stays hidden. */

const LINKS = {
  youtube: "https://www.youtube.com/@cyberdownundertech",
  facebook: "https://www.facebook.com/CyberDownUnder/",
  tiktok: "https://www.tiktok.com/@cyber.down.under",
  instagram: "https://www.instagram.com/cyberdownunder.yt/",
  email: "cyberdownunder.yt@gmail.com"
};

const TRAILER = { title: "Welcome to Cyber Down Under", image: "trailer", youtube: "" };

const VIDEOS = [
  { title: "Every Stage of a Cyber Attack, Explained", text: "One ordinary email. Three days later, a whole company is locked. Follow the attack, and see what can stop each stage.", topic: "Cybersecurity", length: "8:52", image: "video-01", youtube: "" },
  { title: "AI Cyber Attacks Explained: 6 Ways to Protect Yourself", text: "AI can copy a voice and write a phishing email just for you. See how it is changing attacks, and what still protects you.", topic: "AI", length: "8:10", image: "video-02", youtube: "" },
  { title: "Post-Quantum Cryptography Explained Simply", text: "Data copied today could be opened years from now. Here is why, and what the new locks look like.", topic: "Cybersecurity", length: "7:50", image: "video-03", youtube: "" }
];

const SHORTS = [
  { title: "One click. Whole network gone.", image: "short-01", youtube: "" },
  { title: "Switch vs router vs firewall", image: "short-02", youtube: "" },
  { title: "What happens when you press call?", image: "short-03", youtube: "" },
  { title: "A fake website can't steal this", image: "short-04", youtube: "" },
  { title: "4 things before a page loads", image: "short-05", youtube: "" },
  { title: "Your internet is under the ocean", image: "short-06", youtube: "" },
  { title: "An AI read this email and got tricked", image: "short-07", youtube: "" }
];
