/* ====== EDIT YOUR PERSONAL CONTENT HERE ====== */
const CONFIG = {
  recipient: "Rakkshana",
  sender: "Shrriyas",
  welcomeTitle: "Hello, Rakkshana!",
  welcomeSub: "There are a few small reasons I hope this makes you smile...",
  giftMessage: "You deserve little moments that make you smile and remind you how appreciated you are. So here’s one, wrapped up just for you.",
  letter: `Dear Rakkshana,\n\nI wanted to leave you a small note to say that I genuinely like you, and I enjoy having you in my thoughts. There’s something lovely about simply appreciating who you are, without needing to turn that feeling into anything more.\n\nI hope life brings you plenty of happiness, peaceful days, room to grow, and the chance to chase every dream that matters to you. You deserve good things, not just on special days, but in all the ordinary ones too.\n\nThere’s nothing you need to say or give back. I just wanted you to know that someone is quietly cheering for you and hopes this note brings a little warmth to your day.\n\nTake good care of yourself,\n~Shrriyas`,
  flowerTitle: "You deserve all the love and happiness in this world. I hope this little gesture makes you feel as special as your presence makes me feel.",
  reasons: [
    "I love the confidence you carry.",
    "The way you stand up for yourself.",
    "Your ability to stay strong, even on difficult days.",
    "The kindness you show to the people around you.",
    "The way you make ordinary moments feel special.",
    "Simply being yourself, without trying to be anyone else."
  ],
  song: {
    title: "her",
    artist: "JVKE",
    file: "./song.mp3",        // put your mp3 here
    cover: "./cd.svg",
    note: "I don\u2019t know why, but every time I hear this song, it somehow reminds me of you."
  },
  /* Paste the lyrics below, one line per row.
     Plain lines scroll evenly across the song. For exact sync add a time to a line, e.g. [0:23] your line
     (give EVERY line a time to use exact sync). */
  lyrics: `
[0:06.63] Hold me close
[0:08.77] Look me dead in my eyes
[0:10.07] Dead in my eyes
[0:12.03] Till the day that I die
[0:13.34] Dead inside
[0:15.42] I just wanna feel alive
[0:16.67] With you, I'm alive
[0:18.68] With you, I'm alive
[0:20.00] Fell in love, but it left me lonely
[0:23.36] Tried to trust, but it burned me slowly
[0:27.28] I didn't know what I was looking for
[0:30.84] Till I found her
[0:38.33] I found her
[0:44.98] Without her
[0:47.20] I'm a mess, there was nothing 'bout that love that made sense, I was stressed
[0:51.28] Till I found her
[0:59.94] I've run for many miles, trying to find love
[1:02.95] From a woman that could love me and never leave my side
[1:06.52] And I've run for many miles, trying to get away from
[1:09.86] The things I'm afraid of and everything inside
[1:13.98] You say that we're already done
[1:15.67] But what does that even mean?
[1:17.27] You tell me to open my eyes
[1:19.00] Thank God, it was just a dream
[1:20.57] I guess that's how you know that it's love
[1:22.22] When you're scared to death they'll leave
[1:23.98] Just say that you'll never leave, never leave, baby
[1:26.72] Hold me close
[1:28.78] Look me dead in my eyes
[1:30.07] Dead in my
[1:32.04] Till the day that I die
[1:33.33] Dead inside
[1:35.36] I just wanna feel alive
[1:36.69] With you, I'm alive
[1:38.82] With you, I'm a—
[1:39.96] Fell in love, but it left me lonely
[1:43.35] Tried to trust, but it burned me slowly
[1:47.31] I didn't know what I was looking for
[1:50.79] Till I found her
[1:58.34] I found her
[2:05.02] Without her
[2:07.16] I'm a mess, there was nothing 'bout that love that made sense, I was stressed
[2:11.29] Till I found her
[2:17.55] And without her
[2:20.52] I'm a mess, there was nothing 'bout that love that made sense, I was stressed
[2:24.60] Till I found her
[2:30.82] Till I found her
[2:38.32] Ooh`,
  finalMessage: "For as long as I exist, you will be loved. No matter how much life changes, how far apart we go, or how many things change between us, a part of me will always care for you. I\u2019ll always wish the best for you, support you, and quietly root for your happiness.",
  finalButton: "One last little note",
  confession: "And one honest little thing: I like you a lot, more than I probably say. I respect how you feel, and I don’t expect anything in return. I simply wanted you to know you’re special to me—and I’ll always be wishing good things for you."
};
/* ====== END OF EDITABLE CONTENT ====== */

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const seen = new Set();
let petalTimer = null;

/* fill text */
$("#wTitle").textContent = CONFIG.welcomeTitle;
$("#wSub").textContent = CONFIG.welcomeSub;
$("#giftMsg").textContent = CONFIG.giftMessage;
$("#letter").textContent = CONFIG.letter;
$("#flTitle").textContent = CONFIG.flowerTitle;
$("#flMsg").textContent = CONFIG.flowerMessage;
$("#sTitle").textContent = CONFIG.song.title;
$("#sArtist").textContent = CONFIG.song.artist;
$("#sNote").textContent = CONFIG.song.note;
$("#cover").src = CONFIG.song.cover;
$("#fMsg").textContent = CONFIG.finalMessage;
$("#fBtn").textContent = CONFIG.finalButton;
$("#fConf").textContent = CONFIG.confession;
CONFIG.reasons.forEach((r, i) => {
  const s = document.createElement("span");
  s.textContent = r; s.style.animationDelay = (i * 0.15) + "s";
  $("#pills").appendChild(s);
});
/* navigation */
function go(id) {
  $$(".screen").forEach(s => s.classList.remove("active"));
  $("#" + id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
  clearInterval(petalTimer); $("#petals").innerHTML = "";
  if (id !== "g4") stopSong();
  if (/^g[1-4]$/.test(id)) seen.add(id);
  if (id === "g4") requestAnimationFrame(() => showLyric(lyrIdx));
  if (id === "g3") petalTimer = setInterval(petal, 350);
  if (id === "gifts") refresh();
}
function refresh() {
  const n = seen.size;
  $("#finalBtn").disabled = n < 4;
  $("#progress").textContent = n < 4 ? `open all 4 gifts to unlock the last surprise (${n}/4)` : "you opened everything!";
}
$$("[data-go]").forEach(b => b.addEventListener("click", () => go(b.dataset.go)));

/* effects */
function confetti() {
  const colors = ["#f9c9d9", "#d9ccf2", "#bfd9f2", "#fff6e5", "#1f2f6b"];
  for (let i = 0; i < 45; i++) {
    const c = document.createElement("span");
    c.className = "conf";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = colors[i % colors.length];
    c.style.animationDuration = 2 + Math.random() * 2 + "s";
    c.style.setProperty("--dx", (Math.random() * 120 - 60) + "px");
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 4200);
  }
}
function petal() {
  const p = document.createElement("span");
  p.className = "petal";
  p.style.left = Math.random() * 100 + "vw";
  p.style.animationDuration = 4 + Math.random() * 3 + "s";
  p.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
  $("#petals").appendChild(p);
  setTimeout(() => p.remove(), 7500);
}
setInterval(() => {
  const h = document.createElement("span");
  h.className = "heart"; h.textContent = "\u2665";
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = 14 + Math.random() * 18 + "px";
  h.style.color = ["#f9a8c4", "#c9b6f0", "#9dbfe8"][Math.floor(Math.random() * 3)];
  h.style.animationDuration = 6 + Math.random() * 4 + "s";
  $("#hearts").appendChild(h);
  setTimeout(() => h.remove(), 10500);
}, 1100);

/* gift 1 */
$("#giftBox").addEventListener("click", function () {
  if (this.classList.contains("open")) return;
  this.classList.add("open");
  const boxRect = this.getBoundingClientRect();
  for (let i = 0; i < 5; i++) {
    const butterfly = document.createElement("span");
    butterfly.className = "gift-butterfly";
    butterfly.textContent = "\uD83E\uDD8B";
    butterfly.style.left = (boxRect.left + boxRect.width / 2) + "px";
    butterfly.style.top = (boxRect.top + boxRect.height / 2) + "px";
    const flyX = Math.random() * 180 - 90;
    const flyY = -(120 + Math.random() * 100);
    butterfly.style.setProperty("--fly-x", flyX + "px");
    butterfly.style.setProperty("--fly-y", flyY + "px");
    butterfly.style.setProperty("--fly-mid-x", (flyX * 0.55) + "px");
    butterfly.style.setProperty("--fly-mid-y", (flyY * 0.65) + "px");
    butterfly.style.animationDelay = (i * 0.08) + "s";
    document.body.appendChild(butterfly);
    setTimeout(() => butterfly.remove(), 2200);
  }
  setTimeout(() => { $("#giftImage").classList.add("show"); confetti(); }, 450);
  setTimeout(() => $("#giftMsg").classList.add("show"), 1300);
});

/* gift 2 */
$("#env").addEventListener("click", function () {
  if (this.classList.contains("open")) return;
  this.classList.add("open");
  $("#envHint").textContent = "";
  setTimeout(() => $("#letter").classList.add("show"), 700);
});

/* gift 4 */
const audio = new Audio();
audio.preload = "metadata";
audio.src = CONFIG.song.file;
const fmt = t => isFinite(t) ? Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0") : "0:00";
function stopSong() { audio.pause(); $("#playBtn").innerHTML = "&#9654;"; $("#disc").classList.remove("spin"); }
$("#playBtn").addEventListener("click", () => {
  if (audio.paused) {
    audio.play().then(() => {
      $("#playBtn").innerHTML = "&#10074;&#10074;"; $("#disc").classList.add("spin"); $("#audioNote").textContent = "";
    }).catch(() => { $("#audioNote").textContent = "Add your song at ./song.mp3 to play it."; });
  } else stopSong();
});
audio.addEventListener("timeupdate", () => {
  if (audio.duration) $("#bar").value = (audio.currentTime / audio.duration) * 100;
  $("#time").textContent = fmt(audio.currentTime);
});
audio.addEventListener("ended", () => { stopSong(); $("#bar").value = 0; });
$("#bar").addEventListener("input", e => { if (audio.duration) audio.currentTime = (e.target.value / 100) * audio.duration; });

/* lyrics (running / synced) */
let lyr = [], lyrIdx = 0;
(function buildLyrics() {
  const box = $("#lyrInner");
  lyr = CONFIG.lyrics.split("\n").map(l => l.trim()).filter(Boolean).map(l => {
    const m = l.match(/^\[(\d+):(\d{2}(?:\.\d+)?)\]\s*(.*)$/);
    const p = document.createElement("p");
    p.textContent = m ? m[3] : l; box.appendChild(p);
    return { t: m ? +m[1] * 60 + parseFloat(m[2]) : null, el: p };
  });
})();
function lyrTime(i) {
  if (lyr.length && lyr.every(o => o.t !== null)) return lyr[i].t;
  return (i / lyr.length) * (audio.duration || 0) * 0.95;
}
function showLyric(i) {
  if (!lyr.length) return;
  lyrIdx = i;
  lyr.forEach((o, k) => o.el.classList.toggle("on", k === i));
  const el = lyr[i].el, panel = $("#lyrics");
  $("#lyrInner").style.transform = `translateY(${panel.clientHeight / 2 - (el.offsetTop + el.offsetHeight / 2)}px)`;
}
function syncLyrics() {
  if (!lyr.length || !$("#g4").classList.contains("active")) return;
  let idx = 0;
  for (let k = 0; k < lyr.length; k++) if (lyrTime(k) <= audio.currentTime) idx = k;
  if (idx !== lyrIdx || !lyr[idx].el.classList.contains("on")) showLyric(idx);
}
audio.addEventListener("timeupdate", syncLyrics);
window.addEventListener("resize", () => showLyric(lyrIdx));

/* final */
$("#fBtn").addEventListener("click", function () {
  $("#fConf").classList.add("show"); confetti(); this.disabled = true;
});
