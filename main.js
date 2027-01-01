const $ = id => document.getElementById(id);
const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const validCode = c => /^[\w-]{11}$/.test(c || "");

/* A picture that plays the video when pressed. YouTube loads only after the press. */
function picture(v, tall) {
  const live = validCode(v.youtube), p = make(live ? "button" : "div", "pic"), img = make("img");
  img.src = `images/${v.image}.webp`; img.alt = ""; img.width = tall ? 480 : 960; img.height = tall ? 853 : 540; if (v !== TRAILER) img.loading = "lazy"; p.append(img);
  if (!live) return p;
  p.type = "button"; p.setAttribute("aria-label", "Play: " + v.title); p.append(make("span", "play"));
  p.onclick = () => {
    const box = make("div", "pic"), f = make("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${v.youtube}?autoplay=1`; f.title = v.title; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; f.referrerPolicy = "strict-origin-when-cross-origin";
    box.append(f); p.replaceWith(box); f.focus();
  };
  return p;
}
function card(v, tall) {
  const c = make("article", "card"), b = make("div", "body"); c.append(picture(v, tall), b);
  if (v.topic) b.append(make("p", "meta", `${v.topic}, ${v.length}`));
  if (!validCode(v.youtube)) b.append(make("span", "soon", "Coming soon"));
  b.append(make("h3", "", v.title)); if (v.text) b.append(make("p", "", v.text));
  return c;
}
$("trailer").append(card(TRAILER));
VIDEOS.forEach(v => $("long").append(card(v)));
SHORTS.forEach(v => $("shorts").append(card(v, true)));
/* Social links and email, shown in the header area, the Contact section and the footer */
const PLACES = [["youtube", "YouTube", "Full videos and Shorts"], ["facebook", "Facebook", "Posts and Reels"], ["tiktok", "TikTok", "One idea at a time"], ["instagram", "Instagram", "Pictures and Reels"], ["email", "Email", "Ask a question or suggest a topic"]];
for (const [k, name, why] of PLACES) {
  const mail = k === "email", url = LINKS[k];
  if (!(mail ? /^[^\s@]+@[^\s@]+$/ : /^https:\/\//).test(url || "")) continue;
  const link = (cls, size, more) => {
    const a = make("a", cls), i = make("img"); a.href = mail ? "mailto:" + url : url; if (!mail) { a.target = "_blank"; a.rel = "noopener"; }
    i.src = `images/icons/go-${k}.svg`; i.alt = ""; i.width = i.height = size; a.append(i);
    if (more) { const t = make("span", "say"); t.append(make("strong", "", name), make("span", "", mail ? "" : why)); if (mail) { const [u, d] = url.split("@"); t.lastChild.append(u, make("wbr"), "@" + d); } a.append(t); } else a.append(make("span", "", name));
    return a;
  };
  if (!mail) { $("social").append(link("chip", 30)); $("social").hidden = false; }
  $("links").append(link("place", 72, true)); $("foot").append(link("", 26));
}

/* Follow an attack */
const NODES = { evil: [14, 20, "villain", "Attacker"], mia: [14, 74, "laptop", "Mia's laptop"], files: [50, 20, "database", "File server"], pay: [50, 74, "pay", "Payroll"], admin: [85, 20, "server", "Admin server"], back: [85, 74, "backup", "Backups"] };
const LINES = [["evil", "mia"], ["mia", "files"], ["mia", "pay"], ["files", "admin"], ["pay", "back"], ["admin", "back"]];
const STAGES = [
  { s: "Look", n: "Reconnaissance", w: "The attacker reads job ads, public profiles and internet records. They learn who Mia is, and which old systems are still online. Most of this never touches the network, so usually no alarm goes off.", f: "List everything you have facing the internet. Turn off what you don't need, and update what's left.", bad: [], hot: [], b: null },
  { s: "Get in", n: "Initial access", w: "Mia gets an email about an unpaid invoice. It looks like it came from her manager. She types her password into a fake sign-in page.", f: "A passkey only works on the real website. On the fake page, there is nothing to type and nothing to steal.", bad: ["mia"], hot: [0], b: 0 },
  { s: "Stay in", n: "Persistence", w: "Mia could change her password tomorrow. So the attacker adds their own phone to her account, to approve sign-ins later.", f: "Mia sees the alert about a new phone and reports it. That one report can end the attack.", bad: ["mia"], hot: [0], b: 0 },
  { s: "Get power", n: "Privilege escalation", w: "Mia can open invoices. She can't switch off the company, but an administrator can. The attacker hunts for an admin password left on her laptop.", f: "Everyone gets only the access they need. Admin rights switch on for an hour, then off again.", bad: ["mia"], hot: [0], b: 0 },
  { s: "Spread", n: "Lateral movement", w: "One laptop can talk to everything, so the attacker moves to the file server, then payroll, then the admin server. They use normal remote tools, so it looks like normal work.", f: "Put walls between parts of the network. This is segmentation. The spread stops at the first wall.", bad: ["mia", "files", "pay", "admin"], hot: [0, 1, 2, 3], b: 1 },
  { s: "Strike", n: "Impact", w: "They copy private files, go after the backups, then lock everything. Staff think the attack has just started. For the attacker, it is the last step.", f: "Keep a backup the attacker can't reach or change. Test it, and the company can recover.", bad: ["mia", "files", "pay", "admin", "back"], hot: [0, 1, 2, 3, 4, 5], b: 4 }
];
let now = 0, on = false;
STAGES.forEach((x, i) => { const b = make("button", "", `${i + 1}. ${x.s}`); b.type = "button"; b.onclick = () => { now = i; draw(); }; $("stages").append(b); });
function draw() {
  const x = STAGES[now], m = $("map"); m.replaceChildren();
  let bad = x.bad, hot = x.hot;
  if (on) { if (now < 2) { bad = []; } else if (now === 4) { bad = ["mia"]; hot = [0, 1, 2]; } else if (now === 5) bad = ["mia", "files", "pay", "admin"]; }
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.setAttribute("viewBox", "0 0 100 100"); svg.setAttribute("preserveAspectRatio", "none");
  LINES.forEach(([a, b], i) => { const l = document.createElementNS(svg.namespaceURI, "line"); [["x1", NODES[a][0]], ["y1", NODES[a][1]], ["x2", NODES[b][0]], ["y2", NODES[b][1]]].forEach(([k, v]) => l.setAttribute(k, v)); if (hot.includes(i)) l.setAttribute("class", "hot"); svg.append(l); });
  m.append(svg);
  for (const k in NODES) { const [nx, ny, ic, name] = NODES[k], d = make("div", "node " + (k === "evil" ? "evil" : bad.includes(k) ? "bad" : on ? "safe" : "")); d.style.left = nx + "%"; d.style.top = ny + "%"; const i = make("img"); i.src = `images/icons/${ic}.svg`; i.alt = ""; d.append(i, name); m.append(d); }
  if (on && x.b !== null) for (const q of now === 4 ? [1, 2] : now === 5 ? [4, 5] : [x.b]) { const [a, b] = LINES[q].map(k => NODES[k]), s = make("img", "block"); s.src = "images/icons/shield.svg"; s.alt = ""; s.style.left = (a[0] + b[0]) / 2 + "%"; s.style.top = (a[1] + b[1]) / 2 + "%"; m.append(s); }
  $("num").textContent = `Stage ${now + 1} of 6`; $("name").textContent = x.n; $("what").textContent = x.w; $("fix").hidden = !on; $("fix").textContent = x.f;
  $("def").setAttribute("aria-pressed", on); $("def").textContent = on ? "Switch defences off" : "Switch defences on"; $("next").textContent = now === 5 ? "Start again" : "Next stage";
  [...$("stages").children].forEach((b, i) => i === now ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current"));
}
$("def").onclick = () => { on = !on; draw(); };
$("next").onclick = () => { now = (now + 1) % 6; draw(); };
draw();
