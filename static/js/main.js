const C = CONFIG,
  S = window.S,
  u = (p) => S + p,
  $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const sec = (id, h, x = "", a = "") =>
    `<section id="${id}" class="s ${x}" ${a}>${h}</section>`,
  bgl = (k) =>
    `<div class="bgl"><img class="bgf" src="${u(C.bgs[k])}" alt=""><img class="bgc" src="${u(C.bgs[k])}" alt=""></div>`;
const H = C.hero,
  B = C.binary,
  band = (c, sp) =>
    `<div class="band ${c}" aria-hidden="true"><div data-sp="${sp}">${(C.band + " ✿ ").repeat(16)}</div></div>`;
$("#gSub").textContent = C.gate.sub;
$("#gName").textContent = C.nick;
$("#open").textContent = C.gate.button;
var PR = [
    [146, 52],
    [124, 56],
    [101, 60],
    [78, 68],
    [55, 80],
    [33, 100],
  ],
  PET = PR.flatMap(([r, w], i) => {
    const m = [11, 10, 9, 8, 6, 5][i];
    return Array.from({ length: m }, (_, j) => [
      r,
      w,
      (j * 360) / m + i * 19,
      i,
    ]);
  });
$("#app").innerHTML = [
  `<header class="hero" id="hero"><h1>${H.title[0]}<br>${H.title[1]}</h1><div class="arch"><img src="${u(H.photo)}" alt=""></div><div class="b18">${H.badge}</div><div><div class="name">${C.nick}</div><p class="hint">${H.hint}</p></div></header>`,
  band("", -0.35),
  sec(
    "msg",
    `<p>${C.message
      .split(" ")
      .map((w) => `<span>${w}</span>`)
      .join(" ")}</p>`,
    "msg",
  ),
  band("alt", 0.35),
  sec(
    "sorry",
    `<h2>${C.sorry.title}</h2><div class="card pl">${C.sorry.text}</div><div id="gift">🎁</div><p>${C.sorry.tap}</p><div id="gt" class="card pl hid">${C.sorry.surprise}</div>`,
  ),
  sec(
    "together",
    `<h2>${C.together.title}</h2><div class="cd">${C.together.labels.map((l, i) => `<div><b id="c${i}">0</b>${l}</div>`).join("")}</div><p>${C.together.sub}</p>`,
  ),
  `<section class="track" id="track"><div class="pin"><h2>${C.memTitle}</h2><div class="row" id="row">${C.memories.map((m, i) => `<figure class="mc" style="--r:${[-2.5, 2, -1.5, 3][i % 4]}deg"><img src="${u(m.src)}" alt=""><h3>${m.title}</h3><p>${m.text}</p></figure>`).join("")}</div></div></section>`,
  sec(
    "vid",
    `<h2>${C.video.title}</h2><div class="vf"><video id="fv" src="${u(C.video.src)}#t=0.5" controls playsinline preload="metadata"></video></div><p class="sub">${C.video.text}</p>`,
  ),
  sec(
    "wall",
    `<h2>${C.wallTitle}</h2><div class="wall">${C.wall.map((w) => `<figure><img loading="lazy" src="${u(w.src)}" alt=""><figcaption>${w.text}</figcaption></figure>`).join("")}</div>`,
  ),
  sec(
    "bin",
    `<h2>${B.title}</h2><p class="sub">${B.note}</p><div class="lab"><div class="stage"><img id="bout" alt=""><div id="bst" class="bst"></div></div><div class="ctl"><div class="th">${B.presets.map((p, i) => `<button class="tb ${i ? "" : "on"}" data-i="${i}" aria-label="photo ${i + 1}"><img src="${u(p)}" alt=""></button>`).join("")}<label class="btn up">${B.upload}<input id="bf" type="file" accept="image/*" hidden></label></div><label>${B.detail}<br><input id="det" type="range" min="50" max="150" value="100"></label><div>${B.styles.map(([k, l], i) => `<button class="mini ${i ? "" : "on"}" data-m="${k}">${l}</button>`).join("")}</div><a id="bdl" class="btn" download="amu-binary.png">${B.download}</a></div></div>`,
  ),
  sec(
    "why",
    `<h2>${C.reasonsTitle}</h2><ol>${C.reasons.map((r) => `<li>${r}</li>`).join("")}</ol>`,
  ),
  `<section class="track tk2" id="meter"><div class="pin pin2"><h2>${C.meter.title}</h2><svg id="fw" viewBox="0 0 400 480" aria-hidden="true">${flowerSVG()}</svg><div id="mv">0%</div><p id="mm">${C.meter.msgs[0]}</p><small>${C.meter.tap}</small></div></section>`,
  sec(
    "ow",
    `<h2>${C.openWhen.title}</h2><div class="cps">${C.openWhen.items.map((o) => `<div class="ow"><b>${o.t}</b><span>${o.text}</span></div>`).join("")}</div>`,
  ),
  sec(
    "sc",
    `<div class="st st1"><h2>${C.scratch.title}</h2><div class="sw"><div class="rv" style="background-image:url('${u(C.scratch.photo)}')"><span>${C.scratch.reveal}</span></div><canvas id="scv"></canvas></div><p class="sub">${C.scratch.hint}</p></div><div class="st st2"><h2>${C.couponTitle}</h2><div class="cps">${C.coupons.map((c) => `<div class="cp"><span class="t">${c}</span></div>`).join("")}</div></div>`,
    "stg",
  ),
  sec(
    "let",
    `${bgl("letter")}<h2>${C.letterTitle}</h2><div id="env">💌</div><p>${C.letterTap}</p><div id="lt"><i class="rod"></i><div class="paper"><img src="${u(C.bgs.letter)}" alt=""><div id="ltx"></div></div><i class="rod"></i></div><button id="skip" class="mini hid">Show the whole letter</button>`,
    "bgp",
  ),
  sec(
    "cake",
    `${bgl("cake")}<h2>${C.cake.title}</h2><svg id="ck" viewBox="0 0 340 260"><ellipse cx="170" cy="240" rx="150" ry="14" fill="#c27c92"/><rect x="40" y="150" width="260" height="85" rx="14" fill="#e7a9ba"/><rect x="70" y="95" width="200" height="60" rx="12" fill="#f7e4e9"/><path d="M70 110q15 22 30 0t30 0 30 0 30 0 30 0 20 0" fill="#fff" stroke="#fff" stroke-width="8" stroke-linejoin="round"/>${Array.from(
      { length: 18 },
      (_, i) => {
        const x = 82 + i * 10.5;
        return `<rect x="${x - 2}" y="68" width="4" height="27" fill="${i % 2 ? "#fff" : "#c27c92"}"/><ellipse class="fl" cx="${x}" cy="60" rx="3.5" ry="7" fill="#ffb02e" style="animation-delay:${i * 0.07}s"/>`;
      },
    ).join(
      "",
    )}</svg><div><button id="mic">${C.cake.mic}</button><button id="blow">${C.cake.tap}</button></div><p id="ms"></p>`,
    "bgp",
  ),
  sec(
    "ask",
    `${bgl("ask")}<div class="card" id="aq"><h2>${C.ask.title}</h2><div class="arena"><button id="yes">${C.ask.yes}</button><button id="no">${C.ask.no[0]}</button></div><p id="tn"></p></div><div class="card hid" id="ad"><h2>${C.ask.done}</h2><p>${C.ask.doneText}</p></div><div class="ft"><button id="ks">${C.kiss.text}</button><p id="kc"></p><p>${C.footer}</p><button id="top" class="mini">${C.top}</button></div>`,
    "bgp",
  ),
  `<div id="pg"></div><div id="lb"><img alt=""></div>`,
].join("");
/* hearts + confetti + sparkle trail */
const E = ["💗", "💖", "💕", "🌸", "✨", "🎀"];
function heart() {
  const h = document.createElement("div");
  h.className = "h";
  h.textContent = E[(Math.random() * 6) | 0];
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = 16 + Math.random() * 24 + "px";
  h.style.animationDuration = 5 + Math.random() * 4 + "s";
  document.body.append(h);
  setTimeout(() => h.remove(), 9500);
}
setInterval(heart, 1100);
const fx = $("#fx"),
  fc = fx.getContext("2d");
let bits = [];
function party(n = 200) {
  fx.width = innerWidth;
  fx.height = innerHeight;
  for (let i = 0; i < n; i++)
    bits.push({
      x: innerWidth / 2,
      y: innerHeight * 0.6,
      vx: (Math.random() - 0.5) * 18,
      vy: -Math.random() * 18 - 4,
      a: Math.random() * 6,
      c: ["#e7a9ba", "#c27c92", "#f7e4e9", "#ffd166", "#c9a4e0"][i % 5],
    });
  for (let i = 0; i < 30; i++) setTimeout(heart, i * 80);
}
(function tick() {
  fc.clearRect(0, 0, fx.width, fx.height);
  bits.forEach((b) => {
    b.vy += 0.4;
    b.vx *= 0.98;
    b.x += b.vx;
    b.y += b.vy;
    b.a += 0.2;
    fc.save();
    fc.translate(b.x, b.y);
    fc.rotate(b.a);
    fc.fillStyle = b.c;
    fc.fillRect(-5, -3, 10, 6);
    fc.restore();
  });
  bits = bits.filter((b) => b.y < innerHeight + 20);
  requestAnimationFrame(tick);
})();
let lt0 = 0;
addEventListener("pointermove", (e) => {
  if (e.target.closest("input,canvas,video") || performance.now() - lt0 < 70)
    return;
  lt0 = performance.now();
  const t = document.createElement("div");
  t.className = "sp";
  t.textContent = "✨";
  t.style.cssText = `left:${e.clientX}px;top:${e.clientY}px`;
  document.body.append(t);
  setTimeout(() => t.remove(), 700);
});
/* music + gate */
const bgm = $("#bgm"),
  mus = $("#mus");
bgm.volume = 0.5;
const sync = () =>
  (mus.textContent = bgm.paused ? "♪ Play Music" : "♪ Music On");
$("#open").onclick = () => {
  bgm.play().then(sync).catch(sync);
  $("#gate").classList.add("hide");
  party(120);
};
mus.onclick = () => {
  bgm.paused ? bgm.play() : bgm.pause();
  setTimeout(sync, 50);
};
sync();
/* scroll-grown flower (love-o-meter) */
/* carnation seen from above: rings of frilly petals, outer to inner */
function petal(r, w, k) {
  let d = "M0 0";
  const n = 14;
  for (let i = 0; i <= n; i++) {
    const a = ((-w / 2 + (w * i) / n) * Math.PI) / 180,
      q =
        r *
        (1 -
          0.13 * Math.pow((2 * i) / n - 1, 4) +
          (i % 2 ? -0.055 : 0.025) +
          0.035 * Math.sin(i * 1.7 + k));
    d += ` L${(q * Math.sin(a)).toFixed(1)} ${(-q * Math.cos(a)).toFixed(1)}`;
  }
  return d + "Z";
}
function flowerSVG() {
  const g = "#7fae93";
  let o =
    '<defs><radialGradient id="gl"><stop offset="0" stop-color="#e7a9ba" stop-opacity=".5"/><stop offset="1" stop-color="#e7a9ba" stop-opacity="0"/></radialGradient>';
  const col = [
    ["#b8446b", "#e57f9f"],
    ["#c24d74", "#ec8fac"],
    ["#cc5a80", "#f19fb9"],
    ["#d66a8e", "#f5b0c6"],
    ["#df7c9d", "#f8c1d3"],
    ["#e78fac", "#fbd5e1"],
  ];
  col.forEach(
    ([a, b], i) =>
      (o += `<radialGradient id="p${i}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="${PR[i][0]}"><stop offset=".25" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`),
  );
  o +=
    '</defs><circle id="fg" cx="200" cy="165" r="195" fill="url(#gl)" opacity="0"/>';
  o += `<path id="fs" d="M145 512 C285 450 120 370 200 270" fill="none" stroke="${g}" stroke-width="9" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>`;
  o += `<path id="lfL" d="M194 414 C140 420 95 390 80 345 C130 362 180 370 194 414Z" fill="${g}"/><path id="lfR" d="M188 385 C235 392 290 370 318 322 C262 328 200 340 188 385Z" fill="#6c9c82"/>`;
  PET.forEach(
    ([r, w, a, i], k) =>
      (o += `<g transform="translate(200 165)"><path class="cn" d="${petal(r, w, k)}" fill="url(#p${i})" stroke="#ffdbe6" stroke-width="1.6" stroke-linejoin="round"/></g>`),
  );
  return o;
}
const cl = (v) => Math.max(0, Math.min(1, v)),
  ez = (t) => 1 - Math.pow(1 - t, 3);
let fFired = false;
const tf = (el, cx, cy, a, s) =>
  el.setAttribute(
    "transform",
    `translate(${cx} ${cy}) rotate(${a}) scale(${s}) translate(${-cx} ${-cy})`,
  );
function flower() {
  const tk = document.getElementById("meter");
  if (!tk) return;
  const r = tk.getBoundingClientRect(),
    p = cl(-r.top / Math.max(1, tk.offsetHeight - innerHeight));
  document
    .getElementById("fs")
    .setAttribute("stroke-dashoffset", 1 - ez(cl(p / 0.3)));
  tf(document.getElementById("lfL"), 194, 414, 0, ez(cl((p - 0.2) / 0.18)));
  tf(document.getElementById("lfR"), 188, 385, 0, ez(cl((p - 0.26) / 0.18)));
  document.querySelectorAll(".cn").forEach((el, k) => {
    const t = ez(cl((p - (0.34 + k * 0.0095)) / 0.17));
    el.setAttribute(
      "transform",
      `rotate(${PET[k][2] - (1 - t) * 45}) scale(${t})`,
    );
  });
  document.getElementById("fg").setAttribute("opacity", cl((p - 0.8) / 0.2));
  const full = p >= 0.98;
  document.getElementById("mv").textContent = full
    ? "∞"
    : Math.floor(p * 100) + "%";
  document.getElementById("mm").textContent =
    C.meter.msgs[full ? 4 : Math.min((p * 5) | 0, 3)];
  if (full && !fFired) {
    fFired = true;
    party(120);
  } else if (p < 0.9) fFired = false;
}
/* scroll: progress bar, bands, pinned memories, word reveal */
const io = new IntersectionObserver(
  (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
  { threshold: 0.12 },
);
$$(".s").forEach((s) => io.observe(s));
const tr = $("#track"),
  row = $("#row"),
  ws = $$(".msg span");
function size() {
  tr.style.height =
    Math.max(innerHeight * 1.3, row.scrollWidth - innerWidth + innerHeight) +
    "px";
}
function upd() {
  const y = scrollY;
  $("#pg").style.width =
    (y / Math.max(1, document.documentElement.scrollHeight - innerHeight)) *
      100 +
    "%";
  $$(".band div").forEach((b) => {
    const sp = +b.dataset.sp,
      h = b.scrollWidth / 2,
      x = (y * sp) % h;
    b.style.transform = `translateX(${sp < 0 ? x : x - h}px)`;
  });
  const r = tr.getBoundingClientRect(),
    p = Math.min(
      1,
      Math.max(0, -r.top / Math.max(1, tr.offsetHeight - innerHeight)),
    );
  row.style.transform = `translateX(${-p * Math.max(0, row.scrollWidth - innerWidth)}px)`;
  flower();
  const m = $(".msg p").getBoundingClientRect(),
    k = Math.max(
      0,
      Math.min(
        1,
        (innerHeight * 0.85 - m.top) / (m.height + innerHeight * 0.3),
      ),
    );
  ws.forEach((w, i) => w.classList.toggle("on", i < k * ws.length));
}
let tk = 0;
const sch = () =>
  tk ||
  (tk = requestAnimationFrame(() => {
    tk = 0;
    upd();
  }));
addEventListener("scroll", sch, { passive: true });
addEventListener("resize", () => {
  size();
  sch();
});
addEventListener("load", () => {
  size();
  sch();
});
$$(".mc img").forEach((m) =>
  m.addEventListener("load", () => {
    size();
    sch();
  }),
);
size();
upd();
/* gift, us counter, video, lightbox */
$("#gift").onclick = () => {
  $("#gift").textContent = "🎉";
  $("#gt").classList.remove("hid");
  party();
};
const sn = new Date(C.since);
(function t() {
  const s = Math.max(0, ((Date.now() - sn) / 1e3) | 0);
  [(s / 86400) | 0, ((s / 3600) % 24) | 0, ((s / 60) % 60) | 0, s % 60].forEach(
    (v, i) => ($("#c" + i).textContent = v),
  );
  setTimeout(t, 1000);
})();
const fv = $("#fv");
let was = false;
fv.onplay = () => {
  was = !bgm.paused;
  bgm.pause();
  sync();
};
fv.onpause = fv.onended = () => {
  if (was) {
    bgm.play();
    was = false;
    sync();
  }
};
$$(".wall figure").forEach(
  (f) =>
    (f.onclick = () => {
      $("#lb img").src = f.querySelector("img").src;
      $("#lb").classList.add("on");
    }),
);
$("#lb").onclick = () => $("#lb").classList.remove("on");
/* 0s & 1s lab: drawn by the Python server (/api/binary) */
let bI = 0,
  bM = B.styles[0][0],
  bF = null,
  bU = null,
  bC = 0,
  bTm;
async function bin() {
  const my = ++bC;
  $("#bst").textContent = B.rendering;
  const fd = new FormData();
  fd.append("cols", $("#det").value);
  fd.append("mode", bM);
  bF ? fd.append("file", bF) : fd.append("preset", bI);
  try {
    const r = await fetch("/api/binary", { method: "POST", body: fd });
    if (!r.ok) throw 0;
    const b = await r.blob();
    if (my != bC) return;
    bU && URL.revokeObjectURL(bU);
    bU = URL.createObjectURL(b);
    $("#bout").src = bU;
    $("#bdl").href = bU;
    $("#bst").textContent = "";
  } catch (e) {
    if (my == bC) $("#bst").textContent = B.error;
  }
}
const bio = new IntersectionObserver(
  (es) => es.some((e) => e.isIntersecting) && (bio.disconnect(), bin()),
  { rootMargin: "300px" },
);
bio.observe($("#bin"));
$$(".tb").forEach(
  (b) =>
    (b.onclick = () => {
      bF = null;
      bI = +b.dataset.i;
      $$(".tb").forEach((x) => x.classList.toggle("on", x == b));
      bin();
    }),
);
$("#bf").onchange = (e) => {
  if (e.target.files[0]) {
    bF = e.target.files[0];
    $$(".tb").forEach((x) => x.classList.remove("on"));
    bin();
  }
};
$$("[data-m]").forEach(
  (b) =>
    (b.onclick = () => {
      bM = b.dataset.m;
      $$("[data-m]").forEach((x) => x.classList.toggle("on", x == b));
      bin();
    }),
);
$("#det").oninput = () => {
  clearTimeout(bTm);
  bTm = setTimeout(bin, 350);
};
/* quiz, meter, balloons, open-when */
$$(".ow").forEach((o) => (o.onclick = () => o.classList.toggle("f")));
/* scratch card */
const sv = $("#scv"),
  sc = sv.getContext("2d"),
  SW = 640,
  SH = 400;
sv.width = SW;
sv.height = SH;
{
  const g = sc.createLinearGradient(0, 0, SW, SH);
  g.addColorStop(0, "#e7a9ba");
  g.addColorStop(1, "#98546d");
  sc.fillStyle = g;
  sc.fillRect(0, 0, SW, SH);
  sc.fillStyle = "#fff";
  sc.font = "700 44px Jost,sans-serif";
  sc.textAlign = "center";
  sc.fillText(C.scratch.cover + " ✨", SW / 2, SH / 2 + 14);
}
let sMv = 0,
  sDone = false;
const sPct = () => {
  const d = sc.getImageData(0, 0, SW, SH).data;
  let c = 0,
    n = 0;
  for (let i = 3; i < d.length; i += 64) {
    n++;
    if (d[i] < 40) c++;
  }
  return c / n;
};
const scr = (e) => {
  if (sDone || !(e.buttons || e.pointerType == "touch")) return;
  const r = sv.getBoundingClientRect();
  sc.globalCompositeOperation = "destination-out";
  sc.beginPath();
  sc.arc(
    ((e.clientX - r.left) * SW) / r.width,
    ((e.clientY - r.top) * SH) / r.height,
    36,
    0,
    7,
  );
  sc.fill();
  if (++sMv % 10 == 0 && sPct() > 0.5) {
    sDone = true;
    sv.style.transition = "opacity .7s";
    sv.style.opacity = 0;
    sv.style.pointerEvents = "none";
    party(120);
    setTimeout(() => $("#sc").classList.add("done"), 2800);
  }
};
sv.onpointermove = scr;
sv.onpointerdown = scr;
/* coupons, letter */
$$(".cp").forEach(
  (c) =>
    (c.onclick = () => {
      c.classList.toggle("used");
      c.classList.contains("used") && party(40);
    }),
);
let ltDone = false,
  ltI = 0,
  ltT = 0;
const full = C.letter + "\n— " + C.from,
  chars = [...full],
  ltx = $("#ltx"),
  pp = $(".paper");
function typeL() {
  ltx.textContent = chars.slice(0, ++ltI).join("");
  pp.scrollTop = pp.scrollHeight;
  if (ltI < chars.length)
    ltT = setTimeout(typeL, /[.!?]/.test(chars[ltI - 1]) ? 220 : 28);
  else endL();
}
function endL() {
  clearTimeout(ltT);
  ltDone = true;
  ltx.textContent = full;
  $("#skip").classList.add("hid");
}
$("#env").onclick = () => {
  if ($("#lt").classList.contains("open")) return;
  $("#lt").classList.add("open");
  $("#env").textContent = "💖";
  $("#skip").classList.remove("hid");
  setTimeout(typeL, 900);
};
$("#skip").onclick = endL;
/* cake: tap or mic */
let out = false;
const ck = $("#ck");
function blow() {
  out = !out;
  ck.classList.toggle("out", out);
  $("#blow").textContent = out ? C.cake.relight : C.cake.tap;
  $("#ms").textContent = out ? C.cake.done : "";
  out && party();
}
$("#blow").onclick = blow;
$("#mic").onclick = async () => {
  try {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true }),
      ac = new AudioContext(),
      an = ac.createAnalyser(),
      w = new Float32Array(an.fftSize);
    ac.createMediaStreamSource(st).connect(an);
    if (out) blow();
    $("#ms").textContent = "Now blow into your mic! 💨";
    let t = 0,
      s = performance.now();
    (function h() {
      an.getFloatTimeDomainData(w);
      const l = Math.sqrt(w.reduce((a, v) => a + v * v, 0) / w.length);
      t = l > 0.12 ? t + 1 : Math.max(0, t - 1);
      if (t > 25) {
        st.getTracks().forEach((k) => k.stop());
        return blow();
      }
      if (performance.now() - s > 15000) {
        st.getTracks().forEach((k) => k.stop());
        $("#ms").textContent = "Try again, or tap to blow";
        return;
      }
      requestAnimationFrame(h);
    })();
  } catch (e) {
    $("#ms").textContent = "Mic isn't available, tap the other button 💗";
  }
};
/* ask: dodging No */
let nt = 0;
const no = $("#no"),
  yes = $("#yes");
function dodge(e) {
  e.preventDefault();
  nt++;
  const a = $(".arena"),
    mx = a.clientWidth / 2 - no.offsetWidth / 2 - 8;
  no.style.transform = `translate(${(Math.random() * 2 - 1) * mx}px,${(Math.random() * 2 - 1) * 46}px)`;
  no.textContent = C.ask.no[Math.min(nt, C.ask.no.length - 1)];
  $("#tn").textContent =
    C.ask.taunts[Math.min(nt - 1, C.ask.taunts.length - 1)];
  yes.style.transform = `scale(${Math.min(1 + nt * 0.08, 1.45)})`;
}
["mouseenter", "touchstart", "click"].forEach((v) =>
  no.addEventListener(v, dodge, { passive: false }),
);
yes.onclick = () => {
  $("#aq").classList.add("hid");
  $("#ad").classList.remove("hid");
  party(300);
};
let kn = 0;
$("#ks").onclick = () => {
  kn++;
  $("#kc").textContent = kn + " " + C.kiss.count;
  for (let i = 0; i < 4; i++)
    setTimeout(() => {
      const h = document.createElement("div");
      h.className = "h";
      h.textContent = "😘";
      h.style.left = 30 + Math.random() * 40 + "vw";
      h.style.fontSize = "34px";
      h.style.animationDuration = "3s";
      document.body.append(h);
      setTimeout(() => h.remove(), 3100);
    }, i * 90);
};
$("#top").onclick = () => scrollTo({ top: 0, behavior: "smooth" });
