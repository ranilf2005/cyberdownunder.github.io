# Cyber Down Under website

The site at https://web.cyberdownunder.com. Plain HTML, CSS and JavaScript, hosted on GitHub Pages.

## Add a video when it goes live
1. On the laptop, open `Website/videos.js` in Notepad.
2. Paste the video's 11-character YouTube code between the quotes after `youtube`.
3. Save it, then double-click `Save to GitHub.cmd` in the main channel folder. The site updates a few minutes later.

The laptop copy is the master. Don't edit files on GitHub, because the next upload from the laptop replaces them.

The social media links and email are in the same file, under `LINKS`.

For a new video, copy a whole `{ ... }` line, change the words, and put its picture in `images/` as a `.webp` file (960 x 540, or 480 x 853 for a Short).

## Add or change an article
1. Write it in `articles/source/`, one `.md` file each. The file name becomes the web address. Copy the block between the `---` lines from another article and change it. `first_published` is only for articles that appeared somewhere else first, so leave that line out of new ones.
2. Run `python build_articles.py` in this folder (it needs [pandoc](https://pandoc.org)), or ask Claude to. It rebuilds every article page, the article list, the latest three on the home page, and `sitemap.xml`.
3. Double-click `Save to GitHub.cmd`.

Never edit `articles/<name>/index.html` by hand, because the next build replaces it. Keep articles free of vendor and product names. Use made-up names, addresses and IDs in place of real tenant, customer or Cisco-internal details.

## Files
| File | What it is |
|---|---|
| `videos.js` | Video list, social media links and email |
| `index.html` | The words on the page |
| `articles/` | The article pages, with the text in `source/` and their own style and Copy button |
| `build_articles.py` | Turns `articles/source/` into pages |
| `styles.css` | Colours and layout |
| `main.js` | The video player and the "Follow an attack" map |
| `CNAME` | Added by GitHub when you set the domain. Don't delete it |

This repository is public. Never put passwords, private files or full videos here.
