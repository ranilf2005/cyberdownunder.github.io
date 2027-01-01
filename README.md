# Cyber Down Under website

The site at https://web.cyberdownunder.com. Plain HTML, CSS and JavaScript, hosted on GitHub Pages. No build step.

## Add a video when it goes live
1. On the laptop, open `Website/videos.js` in Notepad.
2. Paste the video's 11-character YouTube code between the quotes after `youtube`.
3. Save it, then double-click `Save to GitHub.cmd` in the main channel folder. The site updates a few minutes later.

The laptop copy is the master. Don't edit files on GitHub, because the next upload from the laptop replaces them.

The social media links and email are in the same file, under `LINKS`.

For a new video, copy a whole `{ ... }` line, change the words, and put its picture in `images/` as a `.webp` file (960 x 540, or 480 x 853 for a Short).

## Files
| File | What it is |
|---|---|
| `videos.js` | Video list, social media links and email |
| `index.html` | The words on the page |
| `styles.css` | Colours and layout |
| `main.js` | The video player and the "Follow an attack" map |
| `CNAME` | Added by GitHub when you set the domain. Don't delete it |

This repository is public. Never put passwords, private files or full videos here.
