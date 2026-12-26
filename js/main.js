/* ==========================================================
   Shared layout, page rendering, illustrations, interactions
   ========================================================== */

const $ = (sel, root = document) => root.querySelector(sel);
/* Inline formatting for sheet text: **bold** and [text](https://link). Everything else is escaped. */
const rich = (s) => esc(s)
  .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
  .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- Blueprint-style SVG illustrations ---------- */
const PALETTES = {
  arm:      ["#eef6ff", "#dcecff"],
  pcb:      ["#eefaf3", "#d9f2e4"],
  rover:    ["#f4f1ff", "#e6e0ff"],
  robot:    ["#fff6ec", "#ffe9d2"],
  wave:     ["#ecf8ff", "#d6efff"],
  spectrum: ["#f7f0ff", "#ecdfff"],
  circuit:  ["#f1f7ef", "#e1efdb"],
  analog:   ["#fff3f1", "#ffe2dd"],
  chip:     ["#f3f4f6", "#e5e7eb"],
  portrait: ["#eef6ff", "#e6e0ff"],
  packet:   ["#eef6ff", "#e3f0ff"],
  pulse:    ["#fff3f1", "#ffe4e6"],
  wifi:     ["#eefaf3", "#dff5ea"],
};

let artCounter = 0;
function art(kind, label = "") {
  const id = "a" + (artCounter++);
  const [c1, c2] = PALETTES[kind] || PALETTES.chip;
  const ink = "#262626";
  const blue = "#0099ff";
  const s = `stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  const sb = `stroke="${blue}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  let g = "";

  switch (kind) {
    case "arm":
      g = `
        <rect x="300" y="470" width="200" height="40" rx="8" ${s} fill="#fff"/>
        <rect x="350" y="430" width="100" height="40" rx="6" ${s} fill="#fff"/>
        <path d="M400 430 L330 280" ${s} stroke-width="26" stroke="${ink}"/>
        <path d="M400 430 L330 280" stroke="#fff" stroke-width="18" stroke-linecap="round"/>
        <path d="M330 280 L500 210" ${s} stroke-width="22"/>
        <path d="M330 280 L500 210" stroke="#fff" stroke-width="14" stroke-linecap="round"/>
        <circle cx="400" cy="430" r="20" ${s} fill="#fff"/><circle cx="400" cy="430" r="6" fill="${blue}"/>
        <circle cx="330" cy="280" r="20" ${s} fill="#fff"/><circle cx="330" cy="280" r="6" fill="${blue}"/>
        <circle cx="500" cy="210" r="16" ${s} fill="#fff"/><circle cx="500" cy="210" r="5" fill="${blue}"/>
        <path d="M512 200 L560 180 L580 200 M512 222 L560 240 L580 222" ${s}/>
        <rect x="575" y="196" width="30" height="30" rx="4" ${sb} fill="${blue}" fill-opacity=".15"/>
        <path d="M330 280 m-60 0 a60 60 0 0 1 30 -52" ${sb} stroke-dasharray="6 8"/>
        <path d="M400 430 m-70 -10 a70 70 0 0 1 20 -50" ${sb} stroke-dasharray="6 8"/>
        <text x="236" y="250" font-family="monospace" font-size="18" fill="${blue}">θ₂</text>
        <text x="300" y="380" font-family="monospace" font-size="18" fill="${blue}">θ₁</text>`;
      break;

    case "pcb":
      g = `
        <rect x="170" y="130" width="460" height="340" rx="22" ${s} fill="#1f6f4a" fill-opacity=".92"/>
        ${[[200,160],[600,160],[200,440],[600,440]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10" fill="#fff" stroke="${ink}" stroke-width="3"/>`).join("")}
        <rect x="340" y="230" width="120" height="120" rx="8" fill="#1b1b1b" stroke="#d4af37" stroke-width="2"/>
        ${Array.from({length:8},(_,i)=>`
          <rect x="${348+i*14}" y="218" width="6" height="12" fill="#d4af37"/>
          <rect x="${348+i*14}" y="350" width="6" height="12" fill="#d4af37"/>
          <rect x="328" y="${238+i*14}" width="12" height="6" fill="#d4af37"/>
          <rect x="460" y="${238+i*14}" width="12" height="6" fill="#d4af37"/>`).join("")}
        <circle cx="356" cy="246" r="5" fill="#555"/>
        <path d="M328 255 H260 V190 H230 M328 283 H240 V330 H210 M472 255 H540 V200 H580 M472 297 H560 V400 M400 362 V420 H300 M428 362 V410 H520" stroke="#d4af37" stroke-width="4" fill="none" stroke-linejoin="round"/>
        ${[[230,190],[210,330],[580,200],[560,400],[300,420],[520,410]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8" fill="#d4af37" stroke="#1b1b1b" stroke-width="2"/>`).join("")}
        <rect x="230" y="380" width="40" height="22" rx="3" fill="#ddd" stroke="${ink}" stroke-width="2"/>
        <rect x="530" y="250" width="22" height="40" rx="3" fill="#ddd" stroke="${ink}" stroke-width="2"/>
        <text x="350" y="296" font-family="monospace" font-size="15" fill="#d4af37">STM32</text>`;
      break;

    case "rover":
      g = `
        ${[0,1,2].map(i=>`<path d="M400 230 m-${90+i*60} 0 a${90+i*60} ${90+i*60} 0 0 1 ${2*(90+i*60)} 0" ${sb} stroke-dasharray="4 10" opacity="${1-i*0.25}"/>`).join("")}
        <rect x="270" y="280" width="260" height="110" rx="18" ${s} fill="#fff"/>
        <rect x="370" y="236" width="60" height="44" rx="8" ${s} fill="#fff"/>
        <circle cx="400" cy="230" r="14" fill="${blue}"/>
        <circle cx="315" cy="400" r="42" ${s} fill="#fff"/><circle cx="315" cy="400" r="14" ${s}/>
        <circle cx="485" cy="400" r="42" ${s} fill="#fff"/><circle cx="485" cy="400" r="14" ${s}/>
        <rect x="300" y="305" width="80" height="40" rx="6" ${sb} fill="${blue}" fill-opacity=".1"/>
        <path d="M410 320 H500 M410 340 H470" ${s} stroke-width="2"/>
        <path d="M120 470 H680" ${s} stroke-dasharray="2 12"/>`;
      break;

    case "robot":
      g = `
        <path d="M80 480 C 200 480, 220 300, 360 300 S 560 150, 720 180" stroke="${ink}" stroke-width="22" fill="none" stroke-linecap="round"/>
        <g transform="translate(360 300) rotate(-22)">
          <rect x="-70" y="-50" width="140" height="100" rx="20" stroke="${ink}" stroke-width="3" fill="#fff"/>
          <rect x="-80" y="-62" width="34" height="20" rx="5" fill="${ink}"/>
          <rect x="-80" y="42" width="34" height="20" rx="5" fill="${ink}"/>
          <path d="M70 -40 L110 -40 L110 40 L70 40" stroke="${ink}" stroke-width="3" fill="#fff"/>
          ${Array.from({length:8},(_,i)=>`<circle cx="104" cy="${-32+i*9.2}" r="3.2" fill="${i===3||i===4? blue : "#bbb"}"/>`).join("")}
          <rect x="-30" y="-25" width="60" height="50" rx="6" stroke="${blue}" stroke-width="3" fill="${blue}" fill-opacity=".12"/>
        </g>
        <text x="440" y="440" font-family="monospace" font-size="20" fill="${blue}">u(t) = Kp·e + Ki∫e + Kd·ė</text>`;
      break;

    case "wave":
      g = `
        <path d="M250 480 L290 250 L330 480 M265 400 H315 M275 340 H305" ${s}/>
        <circle cx="290" cy="240" r="10" fill="${blue}"/>
        ${[1,2,3].map(i=>`<path d="M${290+i*34} ${240-i*34} a${i*48} ${i*48} 0 0 1 0 ${i*68}" ${sb} opacity="${1.15-i*0.25}"/>`).join("")}
        ${[1,2,3].map(i=>`<path d="M${290-i*34} ${240-i*34} a${i*48} ${i*48} 0 0 0 0 ${i*68}" ${sb} opacity="${1.15-i*0.25}"/>`).join("")}
        ${[[540,200],[600,330],[500,400]].map(([x,y])=>`
          <rect x="${x-34}" y="${y-24}" width="68" height="48" rx="10" ${s} fill="#fff"/>
          <circle cx="${x}" cy="${y}" r="7" fill="${blue}"/>
          <path d="M${x+12} ${y-24} v-18" ${s} stroke-width="2"/>`).join("")}
        <path d="M400 240 L506 200 M400 300 L566 330 M400 360 L466 400" ${sb} stroke-width="2" stroke-dasharray="6 8"/>`;
      break;

    case "spectrum":
      g = `
        <rect x="150" y="130" width="500" height="340" rx="16" ${s} fill="#fff"/>
        <path d="M150 400 H650 M190 130 V470" stroke="#e5e5e5" stroke-width="2"/>
        ${Array.from({length:44},(_,i)=>{const x=200+i*10;const d=Math.abs(i-22);const h=d<3?220-d*30:30+((i*37)%25)+(d<8?60-d*6:0);return `<rect x="${x}" y="${400-h}" width="6" height="${h}" rx="2" fill="${d<3?blue:"#c4c4c4"}"/>`}).join("")}
        <path d="M200 200 ${Array.from({length:45},(_,i)=>`L${200+i*10} ${200+Math.sin(i/2.2)*28}`).join(" ")}" ${s} stroke-width="2.5"/>
        <text x="380" y="445" font-family="monospace" font-size="16" fill="${ink}">98.1 MHz</text>`;
      break;

    case "circuit":
      g = `
        <path d="M400 130 L220 260 V470 H580 V260 Z" ${s} fill="#fff"/>
        <path d="M260 330 H300 l10 -18 l20 36 l20 -36 l20 36 l20 -36 l10 18 H440" ${s}/>
        <path d="M440 300 V360 M460 300 V360 M460 330 H540" ${s}/>
        <circle cx="260" cy="330" r="6" fill="${ink}"/>
        <path d="M540 330 v40" ${s}/>
        <circle cx="540" cy="395" r="22" ${sb}/><path d="M525 395 h30 M540 380 v-6" ${sb} stroke-width="2"/>
        <path d="M528 383 L552 407 M552 383 L528 407" ${sb} stroke-width="2"/>
        <rect x="270" y="400" width="80" height="50" rx="6" ${sb} fill="${blue}" fill-opacity=".12"/>
        <text x="282" y="432" font-family="monospace" font-size="16" fill="${blue}">ESP32</text>
        ${[1,2].map(i=>`<path d="M${400-i*22} ${190-i*20} a${i*30} ${i*30} 0 0 1 ${i*44} 0" ${sb} opacity="${1.1-i*0.3}"/>`).join("")}`;
      break;

    case "analog":
      g = `
        <rect x="130" y="140" width="380" height="290" rx="14" ${s} fill="#1d1d1f"/>
        ${Array.from({length:9},(_,i)=>`<path d="M${150+i*42} 160 V410" stroke="#333" stroke-width="1"/>`).join("")}
        ${Array.from({length:6},(_,i)=>`<path d="M150 ${160+i*50} H490" stroke="#333" stroke-width="1"/>`).join("")}
        <path d="M150 285 ${Array.from({length:68},(_,i)=>`L${150+i*5} ${285-Math.sin(i/5.4)*90}`).join(" ")}" stroke="#3ee07a" stroke-width="3" fill="none"/>
        <circle cx="610" cy="285" r="62" ${s} fill="#fff"/>
        <path d="M585 245 V325 M585 285 H545 M585 262 L635 232 M585 308 L635 338" ${s}/>
        <path d="M622 330 L635 338 L626 324" ${sb}/>
        <path d="M635 232 V200 M635 338 V370" ${s}/>`;
      break;

    case "chip":
      g = `
        <rect x="240" y="170" width="260" height="260" rx="14" fill="#262626"/>
        ${Array.from({length:10},(_,i)=>`
          <rect x="${258+i*24}" y="148" width="10" height="22" rx="2" fill="#9ca3af"/>
          <rect x="${258+i*24}" y="430" width="10" height="22" rx="2" fill="#9ca3af"/>
          <rect x="218" y="${188+i*24}" width="22" height="10" rx="2" fill="#9ca3af"/>
          <rect x="500" y="${188+i*24}" width="22" height="10" rx="2" fill="#9ca3af"/>`).join("")}
        <circle cx="270" cy="200" r="7" fill="#444"/>
        <text x="300" y="295" font-family="monospace" font-size="26" fill="#fff">FPGA</text>
        <text x="300" y="325" font-family="monospace" font-size="14" fill="#9ca3af">ARTIX-7</text>
        <rect x="580" y="190" width="70" height="200" rx="16" ${s} fill="#fff"/>
        <circle cx="615" cy="235" r="20" fill="#ef4444"/>
        <circle cx="615" cy="290" r="20" fill="#e5e7eb"/>
        <circle cx="615" cy="345" r="20" fill="#e5e7eb"/>
        <path d="M522 290 H580" ${sb} stroke-dasharray="6 6"/>`;
      break;

    case "packet": {
      const fields = [["TYPE",60],["FLG",50],["SRC",56],["DST",56],["ID",44],["LEN",50],["PAYLOAD · AES",170],["CRC",64]];
      let x = 105;
      const boxes = fields.map(([t, w], i) => {
        const r = `<rect x="${x}" y="130" width="${w}" height="56" ${i === 6 ? sb : s} fill="${i === 6 ? blue : "#fff"}" fill-opacity="${i === 6 ? ".12" : "1"}"/>
          <text x="${x + w / 2}" y="164" text-anchor="middle" font-family="monospace" font-size="${i === 6 ? 14 : 13}" fill="${i === 6 ? blue : ink}">${t}</text>`;
        x += w; return r;
      }).join("");
      const steps = ["RTS", "CTS", "DATA", "ACK"];
      g = `${boxes}
        <path d="M230 250 V500 M570 250 V500" ${s} stroke-width="2" stroke-dasharray="4 8"/>
        <rect x="180" y="218" width="100" height="34" rx="8" ${s} fill="#fff"/><text x="230" y="241" text-anchor="middle" font-family="monospace" font-size="15" fill="${ink}">NODE A</text>
        <rect x="520" y="218" width="100" height="34" rx="8" ${s} fill="#fff"/><text x="570" y="241" text-anchor="middle" font-family="monospace" font-size="15" fill="${ink}">NODE B</text>
        ${steps.map((t, i) => {
          const y = 290 + i * 52, ltr = i % 2 === 0;
          const [x1, x2] = ltr ? [236, 562] : [564, 238];
          return `<path d="M${x1} ${y} L${x2} ${y + 22}" ${i === 2 ? sb : s} stroke-width="2.5"/>
            <path d="M${x2} ${y + 22} l${ltr ? -14 : 14} -2 M${x2} ${y + 22} l${ltr ? -10 : 10} -11" ${i === 2 ? sb : s} stroke-width="2.5"/>
            <text x="400" y="${y + 4}" text-anchor="middle" font-family="monospace" font-size="15" fill="${i === 2 ? blue : ink}">${t}</text>`;
        }).join("")}`;
      break;
    }

    case "pulse":
      g = `
        <rect x="300" y="140" width="200" height="250" rx="48" ${s} fill="#fff"/>
        <path d="M340 140 V90 H460 V140 M340 390 V440 H460 V390" ${s} fill="#fff"/>
        <path d="M325 270 H360 L378 225 L398 315 L418 245 L430 270 H475" stroke="#ef4444" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="400" y="200" text-anchor="middle" font-family="monospace" font-size="22" fill="${ink}">98 BPM</text>
        <text x="400" y="350" text-anchor="middle" font-family="monospace" font-size="15" fill="${blue}">SpO₂ 97%</text>
        <rect x="560" y="190" width="150" height="160" rx="14" ${s} fill="#fff"/>
        <path d="M580 330 V290 M610 330 V260 M640 330 V280 M670 330 V230" ${sb} stroke-width="12" stroke-linecap="butt"/>
        <path d="M500 265 H560" ${sb} stroke-dasharray="6 8"/>
        <path d="M120 300 L180 300 L200 240 L250 240" ${s}/>
        <circle cx="160" cy="210" r="26" fill="#ef4444"/><text x="160" y="216" text-anchor="middle" font-family="DM Sans, sans-serif" font-weight="700" font-size="16" fill="#fff">SOS</text>`;
      break;

    case "wifi":
      g = `
        <rect x="110" y="200" width="220" height="140" rx="10" ${s} fill="#fff"/>
        <path d="M80 360 H360 L340 340 H100 Z" ${s} fill="#fff"/>
        <text x="220" y="262" text-anchor="middle" font-family="monospace" font-size="18" fill="${ink}">ROS 2</text>
        <text x="220" y="292" text-anchor="middle" font-family="monospace" font-size="14" fill="${blue}">/cmd_vel</text>
        <rect x="520" y="220" width="160" height="110" rx="10" ${s} fill="#fff"/>
        <rect x="560" y="245" width="80" height="60" rx="6" fill="${ink}"/>
        <text x="600" y="281" text-anchor="middle" font-family="monospace" font-size="15" fill="#fff">ESP32</text>
        ${[1,2,3].map(i=>`<path d="M${600 - i*26} ${200 - i*8} a${i*36} ${i*36} 0 0 1 ${i*52} 0" ${sb} opacity="${1.15-i*0.25}"/>`).join("")}
        <path d="M340 275 H510" ${sb} stroke-width="3" stroke-dasharray="10 10"/>
        <path d="M510 275 l-14 -8 M510 275 l-14 8" ${sb}/>
        <rect x="345" y="380" width="200" height="46" rx="8" ${sb} fill="${blue}" fill-opacity=".1"/>
        <text x="445" y="409" text-anchor="middle" font-family="monospace" font-size="15" fill="${blue}">{ ω_left, ω_right }</text>
        <text x="425" y="262" text-anchor="middle" font-family="monospace" font-size="14" fill="${ink}">UDP</text>
        <circle cx="560" cy="380" r="32" ${s} fill="#fff"/><circle cx="560" cy="380" r="10" ${s}/>
        <circle cx="660" cy="380" r="32" ${s} fill="#fff"/><circle cx="660" cy="380" r="10" ${s}/>`;
      break;

    case "portrait":
      g = `
        <circle cx="400" cy="250" r="90" ${s} fill="#fff"/>
        <path d="M230 520 C 240 400, 560 400, 570 520" ${s} fill="#fff"/>
        <text x="400" y="272" text-anchor="middle" font-family="DM Sans, sans-serif" font-weight="500" font-size="64" fill="${blue}">${esc(label)}</text>`;
      break;
  }

  return `<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(label || kind)} illustration">
    <defs>
      <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
      <pattern id="${id}p" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0 H0 V40" fill="none" stroke="#000" stroke-opacity=".05" stroke-width="1"/></pattern>
    </defs>
    <rect width="800" height="600" fill="url(#${id}g)"/>
    <rect width="800" height="600" fill="url(#${id}p)"/>
    ${g}
  </svg>`;
}

/* Turn a Google Drive share link into a direct image URL; other URLs pass through.
   Accepts .../file/d/ID/view, ...open?id=ID, ...uc?id=ID */
function resolveImg(src) {
  if (!src || !/drive\.google\.com/.test(src)) return src;
  const m = src.match(/\/d\/([\w-]{10,})/) || src.match(/[?&]id=([\w-]{10,})/);
  return m ? `https://drive.google.com/thumbnail?id=${m[1]}&sz=w2000` : src;
}

const isVideo = (src) => /\.(mp4|webm|mov)(\?|$)/i.test(src || "");

/* <img> for pictures; muted looping <video> for clips (poster = same name .jpg).
   Videos autoplay only while on screen (see initVideos). */
function mediaTag(src, alt) {
  if (isVideo(src)) {
    const poster = src.replace(/\.(mp4|webm|mov)$/i, ".jpg");
    return `<video src="${esc(src)}" poster="${esc(poster)}" muted loop playsinline preload="none" aria-label="${esc(alt)}"></video>`;
  }
  return `<img src="${esc(resolveImg(src))}" alt="${esc(alt)}" loading="lazy" decoding="async" referrerpolicy="no-referrer">`;
}

/* Projects come from js/projects-data.js (generated from the Google Sheet). */
const allProjects = typeof PROJECTS !== "undefined" && Array.isArray(PROJECTS) ? PROJECTS : [];

/* A section is either { h, blocks: [{p}|{list}] } (from the sheet) or the older { h, p, list }. */
const sectionBlocks = (s) => s.blocks || [
  ...(s.p ? [{ p: s.p }] : []),
  ...(s.list ? [{ list: s.list }] : []),
];

function media(project) {
  return project.image ? mediaTag(project.image, project.title) : art(project.art, project.title);
}

function initVideos() {
  const vids = document.querySelectorAll("main video");
  if (!vids.length) return;
  if (!("IntersectionObserver" in window)) { vids.forEach((v) => { v.preload = "auto"; v.play().catch(() => {}); }); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) { v.preload = "auto"; v.play().catch(() => {}); }
      else v.pause();
    });
  }, { threshold: 0.25 });
  vids.forEach((v) => io.observe(v));
}

/* ---------- Per-page SEO tags (project and event pages) ---------- */
const SITE_URL = "https://ritushwarneupane.com.np";
function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.append(el); }
  el.setAttribute("content", value);
}
function setPageMeta(p) {
  const url = `${SITE_URL}/project.html?id=${encodeURIComponent(p.id)}`;
  const desc = (p.summary || "").slice(0, 300);
  let img = p.image && !/^https?:/.test(p.image) ? p.image.replace(/\.(mp4|webm|mov)$/i, ".jpg") : "images/og-image.jpg";
  img = `${SITE_URL}/${img}`;
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) { link = document.createElement("link"); link.rel = "canonical"; document.head.append(link); }
  link.href = url;
  setMeta("name", "description", desc);
  setMeta("property", "og:title", document.title);
  setMeta("property", "og:description", desc);
  setMeta("property", "og:url", url);
  setMeta("property", "og:image", img);
  setMeta("name", "twitter:title", document.title);
  setMeta("name", "twitter:description", desc);
  setMeta("name", "twitter:image", img);
  document.head.querySelectorAll('meta[property="og:image:width"], meta[property="og:image:height"]').forEach((m) => m.remove());
}

/* ---------- Shared nav + footer ---------- */
function renderChrome(active) {
  const nav = document.createElement("header");
  nav.className = "nav";
  nav.innerHTML = `
    <div class="nav-inner">
      <a class="nav-logo" href="index.html">${esc(PROFILE.name)}<span>.</span></a>
      <div class="nav-actions">
      <nav class="nav-links">
        <a class="nav-link ${active === "highlights" ? "active" : ""}" href="index.html#highlights">Highlights</a>
        <a class="nav-link" href="index.html#gallery">Gallery</a>
        <a class="nav-link ${active === "about" ? "active" : ""}" href="about.html">About</a>
        <a class="nav-link" href="${esc(PROFILE.resume)}" target="_blank" rel="noopener">Resume</a>
        <a class="nav-link" href="${active === "about" ? "#contact" : "index.html#contact"}">Contact</a>
      </nav>
      <button class="nav-toggle" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button>
      </div>
    </div>`;
  document.body.prepend(nav);

  const toggle = $(".nav-toggle", nav);
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  nav.querySelectorAll(".nav-link").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));

  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const footer = document.createElement("footer");
  footer.className = "footer";
  footer.innerHTML = `
    <div class="footer-inner">
      <span>© ${new Date().getFullYear()} ${esc(PROFILE.name)} · ${esc(PROFILE.location)}</span>
      <div class="footer-links">
        <a href="${esc(PROFILE.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>
        <a href="${esc(PROFILE.github)}" target="_blank" rel="noopener">GitHub</a>
        <a href="mailto:${esc(PROFILE.email)}">Email</a>
      </div>
    </div>`;
  document.body.append(footer);
}

const ICON_ARROW = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12L12 4M5 4h7v7"/></svg>`;

function linkButtons(extraClass = "") {
  return `
    <div class="btn-row ${extraClass}">
      <a class="btn primary" href="${esc(PROFILE.linkedin)}" target="_blank" rel="noopener">LinkedIn ${ICON_ARROW}</a>
      <a class="btn" href="${esc(PROFILE.resume)}" target="_blank" rel="noopener">Resume ${ICON_ARROW}</a>
      <a class="btn" href="${esc(PROFILE.github)}" target="_blank" rel="noopener">GitHub ${ICON_ARROW}</a>
    </div>`;
}

/* ---------- Home ---------- */
function renderHome() {
  const main = $("main");
  const isEvent = (p) => p.type === "event";
  const cats = ["All", ...new Set(allProjects.filter((p) => !isEvent(p)).map((p) => p.category).filter(Boolean))];
  const hasEvents = allProjects.some(isEvent);
  const tickerItems = [...SKILLS_TICKER, ...SKILLS_TICKER].map((t) => `<span class="ticker-item">${esc(t)}</span>`).join("");

  main.innerHTML = `
    <div class="container">
      <section class="hero">
        <div class="profile reveal">
          ${PROFILE.avatar ? `<img class="avatar" src="${esc(resolveImg(PROFILE.avatar))}" alt="${esc(PROFILE.name)}" width="148" height="148" decoding="async" referrerpolicy="no-referrer">` : ""}
          <h1 class="profile-name">${esc([PROFILE.honorific, PROFILE.name].filter(Boolean).join(" "))}</h1>
          ${PROFILE.role ? `<p class="profile-role">${esc(PROFILE.role.text)} ${PROFILE.role.url
            ? `<a href="${esc(PROFILE.role.url)}" target="_blank" rel="noopener">${esc(PROFILE.role.org)}</a>`
            : esc(PROFILE.role.org)}</p>` : ""}
          ${PROFILE.field ? `<p class="profile-field">${esc(PROFILE.field)}</p>` : ""}
        </div>
        <span class="eyebrow reveal"><span class="dot"></span>${esc(PROFILE.status)}</span>
        <h2 class="hero-title reveal">${PROFILE.headline}</h2>
        <div class="hero-text reveal">
          ${PROFILE.intro.map((p) => `<p>${esc(p)}</p>`).join("")}
          <p class="muted">${esc(PROFILE.heroNote)}</p>
        </div>
        <div class="reveal">${linkButtons()}</div>
      </section>
    </div>

    <div class="ticker" aria-hidden="true"><div class="ticker-track">${tickerItems}</div></div>

    ${galleryHTML()}

    <section class="container section" id="highlights">
      <span id="projects" class="anchor-alias" aria-hidden="true"></span>
      <div class="section-head">
        <span class="eyebrow reveal">Highlights</span>
        <h2 class="reveal">Projects &amp; events</h2>
        <p class="reveal">What I've built, and the stages I've taken it to. Click any card to learn more.</p>
      </div>
      ${hasEvents ? `
      <div class="filters type-filters reveal" role="group" aria-label="Show">
        ${["All", "Projects", "Events"].map((t, i) => `<button class="filter ${i === 0 ? "active" : ""}" data-type="${t.toLowerCase()}">${t}</button>`).join("")}
      </div>` : ""}
      <div class="filters cat-filters reveal" role="group" aria-label="Project category">
        ${cats.map((c, i) => `<button class="filter small ${i === 0 ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}
      </div>
      <div class="project-grid">
        ${allProjects.map((p) => `
          <a class="card reveal" href="project.html?id=${encodeURIComponent(p.id)}" data-type="${isEvent(p) ? "events" : "projects"}" data-cat="${esc(p.category)}">
            <div class="card-media">${media(p)}
              <span class="type-badge ${isEvent(p) ? "event" : ""}">${isEvent(p) ? "Event" : "Project"}</span>
              <span class="view">${isEvent(p) ? "View event" : "View project"} →</span>
            </div>
            <div class="card-meta">
              <h2 class="card-title">${esc(p.title)}</h2>
              <span class="card-year">${esc(isEvent(p) ? p.date || p.year : p.year)}</span>
            </div>
            ${isEvent(p) && (p.venue || p.role) ? `<p class="card-sub">${esc([p.role, p.venue].filter(Boolean).join(" · "))}</p>` : ""}
            <div class="card-tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
          </a>`).join("")}
      </div>
    </section>

    <div class="container">${contactBlock()}</div>`;

  // Two filters: type (All / Projects / Events) and, for projects, category.
  let type = "all", cat = "All";
  const catRow = $(".cat-filters", main);
  const apply = () => {
    catRow.hidden = type === "events" || cats.length <= 2;
    main.querySelectorAll(".project-grid .card").forEach((card) => {
      const t = card.dataset.type;
      const typeOk = type === "all" || t === type;
      const catOk = cat === "All" || (t === "projects" && card.dataset.cat === cat);
      card.classList.toggle("hidden", !(typeOk && catOk));
    });
  };
  main.querySelectorAll(".type-filters .filter").forEach((btn) =>
    btn.addEventListener("click", () => {
      main.querySelectorAll(".type-filters .filter").forEach((b) => b.classList.toggle("active", b === btn));
      type = btn.dataset.type;
      if (type === "events") {            // categories are for projects only
        cat = "All";
        main.querySelectorAll(".cat-filters .filter").forEach((b) => b.classList.toggle("active", b.dataset.cat === "All"));
      }
      apply();
    })
  );
  main.querySelectorAll(".cat-filters .filter").forEach((btn) =>
    btn.addEventListener("click", () => {
      main.querySelectorAll(".cat-filters .filter").forEach((b) => b.classList.toggle("active", b === btn));
      cat = btn.dataset.cat;
      if (cat !== "All" && type === "all") {   // picking a category narrows to projects
        type = "projects";
        main.querySelectorAll(".type-filters .filter").forEach((b) => b.classList.toggle("active", b.dataset.type === "projects"));
      }
      apply();
    })
  );
  apply();
}

/* ---------- Photo gallery + lightbox ---------- */
const nameToCaption = (name) => {
  const base = (name || "").replace(/\.[^.]+$/, "").replace(/__(big|wide|tall)$/i, "");
  if (/^[\d_\-\s]+$/.test(base) || /^(img|dsc|pxl|photo|image|whatsapp)[\s_-]?\d/i.test(base)) return "";  // camera-style names
  const t = base.replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
};
const nameToSize = (name) => ((name || "").match(/__(big|wide|tall)\.[^.]+$/i) || [])[1]?.toLowerCase();
const autoSize = (w, h) => (!w || !h ? undefined : w / h < 0.85 ? "tall" : w / h > 1.7 ? "wide" : undefined);

/* Merge Drive photos with the GALLERY list.
   photos: [{ id, name, src, w, h }] from the sync script or the live API.
   Order: new Drive photos first, then GALLERY order. A Drive photo listed in GALLERY
   keeps its caption, size and position. Drive photos removed from the folder are dropped. */
function buildGallery(photos) {
  const list = typeof GALLERY !== "undefined" ? GALLERY : [];
  if (!photos) return list.filter((g) => g.src);              // no Drive data: plain list
  const byId = new Map(photos.map((p) => [p.id, p]));
  const listed = new Set(list.filter((g) => g.driveId).map((g) => g.driveId));
  const fromDrive = (p, o = {}) => ({
    src: p.src,
    caption: o.caption ?? nameToCaption(p.name),
    size: o.size ?? nameToSize(p.name) ?? autoSize(p.w, p.h),
    driveId: p.id,
  });
  const fresh = photos.filter((p) => !listed.has(p.id)).map((p) => fromDrive(p));
  const rest = list.flatMap((g) => {
    if (g.hide) return [];
    if (!g.driveId) return g.src ? [g] : [];
    const p = byId.get(g.driveId);
    return p ? [fromDrive(p, g)] : [];
  });
  return [...fresh, ...rest];
}

let galleryItems = buildGallery(typeof DRIVE_SYNC !== "undefined" ? DRIVE_SYNC.photos : null);

function tilesHTML(items, visible = false) {
  return items.map((g, i) => `
    <button class="g-item reveal ${visible ? "in" : ""} ${g.size ? "g-" + esc(g.size) : ""}" data-index="${i}" aria-label="Open photo: ${esc(g.caption || "photo " + (i + 1))}">
      ${mediaTag(g.src, g.caption || "")}
      ${g.caption ? `<span class="g-cap">${esc(g.caption)}</span>` : ""}
    </button>`).join("");
}

function galleryHTML() {
  if (!galleryItems.length) return "";
  return `
    <section class="container section gallery-section" id="gallery">
      <div class="section-head">
        <span class="eyebrow reveal">Gallery</span>
        <h2 class="reveal">Behind the builds</h2>
        <p class="reveal">Prototypes, competitions and late nights in the lab.</p>
      </div>
      <div class="gallery">${tilesHTML(galleryItems)}</div>
    </section>`;
}

/* Optional instant mode: read the Drive folder live with an API key.
   Photos already synced keep their fast local copy; new ones load from Drive. */
async function syncDriveGallery() {
  const cfg = typeof DRIVE_GALLERY !== "undefined" ? DRIVE_GALLERY : null;
  if (!cfg || !cfg.apiKey || !cfg.folderId) return;
  const q = encodeURIComponent(`'${cfg.folderId}' in parents and mimeType contains 'image/' and trashed = false`);
  const url = `https://www.googleapis.com/drive/v3/files?q=${q}&orderBy=name&pageSize=200` +
    `&fields=files(id,name,imageMediaMetadata(width,height,rotation))&key=${encodeURIComponent(cfg.apiKey)}`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Drive API ${res.status}`);
    const { files = [] } = await res.json();
    const local = new Map((typeof DRIVE_SYNC !== "undefined" ? DRIVE_SYNC.photos : []).map((p) => [p.id, p]));
    const photos = files.map((f) => {
      if (local.has(f.id)) return local.get(f.id);
      const m = f.imageMediaMetadata || {};
      const turned = m.rotation === 1 || m.rotation === 3;
      return { id: f.id, name: f.name, src: `https://drive.google.com/thumbnail?id=${f.id}&sz=w1600`,
               w: turned ? m.height : m.width, h: turned ? m.width : m.height };
    });
    const next = buildGallery(photos);
    if (JSON.stringify(next) !== JSON.stringify(galleryItems)) {
      galleryItems = next;
      const grid = $(".gallery");
      if (grid) { grid.innerHTML = tilesHTML(galleryItems, true); initVideos(); }
    }
  } catch (err) {
    console.warn("Live Drive gallery skipped, using synced photos:", err.message);
  }
}

function initLightbox() {
  const grid = $(".gallery");
  if (!grid) return;
  const box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.innerHTML = `
    <button class="lb-btn lb-close" aria-label="Close">✕</button>
    <button class="lb-btn lb-prev" aria-label="Previous">‹</button>
    <figure><div class="lb-media"></div><figcaption></figcaption></figure>
    <button class="lb-btn lb-next" aria-label="Next">›</button>`;
  document.body.append(box);
  const holder = $(".lb-media", box), cap = $("figcaption", box);
  let idx = 0, lastFocus = null;

  const show = (i) => {
    const n = galleryItems.length;
    idx = (i + n) % n;
    const g = galleryItems[idx];
    holder.innerHTML = isVideo(g.src)
      ? `<video src="${esc(g.src)}" muted loop playsinline autoplay controls></video>`
      : `<img src="${esc(resolveImg(g.src))}" alt="${esc(g.caption || "")}" referrerpolicy="no-referrer">`;
    cap.textContent = `${g.caption ? g.caption + "  ·  " : ""}${idx + 1} / ${n}`;
  };
  const open = (i) => { lastFocus = document.activeElement; show(i); box.classList.add("open"); document.body.style.overflow = "hidden"; $(".lb-close", box).focus(); };
  const close = () => { holder.innerHTML = ""; box.classList.remove("open"); document.body.style.overflow = ""; lastFocus && lastFocus.focus(); };

  // delegated, so it keeps working after the Drive sync re-renders the tiles
  grid.addEventListener("click", (e) => {
    const tile = e.target.closest(".g-item");
    if (tile) open(+tile.dataset.index);
  });
  $(".lb-close", box).addEventListener("click", close);
  $(".lb-prev", box).addEventListener("click", () => show(idx - 1));
  $(".lb-next", box).addEventListener("click", () => show(idx + 1));
  box.addEventListener("click", (e) => { if (e.target === box) close(); });
  // swipe left/right on touch screens, swipe down to close
  let x0 = null, y0 = null;
  box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  box.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(idx + (dx < 0 ? 1 : -1));
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) close();
    x0 = y0 = null;
  }, { passive: true });
  document.addEventListener("keydown", (e) => {
    if (!box.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });
}

const CONTACT_ICONS = {
  email: `<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>`,
  whatsapp: `<path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3.5 20l1.2-4.2a8.5 8.5 0 1 1 15.8-4.3z"/><path d="M9 8.5c.3 2.8 2.7 5.2 5.5 5.5l1-1.4-1.8-.9-.9.7a3.6 3.6 0 0 1-1.7-1.7l.7-.9-.9-1.8z"/>`,
  linkedin: `<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M8 7.2v.1M12 17v-6.5M12 13.5a3 3 0 0 1 6 0V17"/>`,
  facebook: `<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M15.5 7.5H14a2.5 2.5 0 0 0-2.5 2.5v11M8.5 13h6"/>`,
  website: `<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>`,
  github: `<path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.5 2.5 5.5 2.8 5.5 2.8a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.2c0 4.6 2.8 5.7 5.5 6a3 3 0 0 0-.8 2.3V21"/>`,
  save: `<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M19 8v6M16 11h6"/>`,
};
const contactIcon = (k) => `<span class="contact-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CONTACT_ICONS[k]}</svg></span>`;
const waDigits = () => String(PROFILE.whatsapp || "").replace(/\D/g, "");
const prettyUrl = (u) => String(u || "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function contactLinks() {
  const wa = waDigits();
  return [
    PROFILE.email && { key: "email", label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
    wa && { key: "whatsapp", label: "WhatsApp", value: `+${wa}`, href: `https://wa.me/${wa}` },
    PROFILE.linkedin && { key: "linkedin", label: "LinkedIn", value: prettyUrl(PROFILE.linkedin), href: PROFILE.linkedin },
    PROFILE.facebook && { key: "facebook", label: "Facebook", value: prettyUrl(PROFILE.facebook), href: PROFILE.facebook },
    PROFILE.website && { key: "website", label: "Website", value: prettyUrl(PROFILE.website), href: PROFILE.website },
    PROFILE.github && { key: "github", label: "GitHub", value: prettyUrl(PROFILE.github), href: PROFILE.github },
  ].filter(Boolean);
}

/* On phones, open WhatsApp / LinkedIn / Facebook in their apps instead of the browser.
   Android: intent:// links (Chrome falls back to the web page if the app isn't installed).
   iPhone: whatsapp:// scheme with a timed web fallback; LinkedIn and Facebook use their
   https links in the same tab, which iOS hands to the app (universal links).
   Desktop: normal web links in a new tab. */
const IS_ANDROID = /Android/i.test(navigator.userAgent);
const IS_IOS = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const APP_PACKAGES = { linkedin: "com.linkedin.android", facebook: "com.facebook.katana" };

function contactLinkAttrs(l) {
  const fallback = encodeURIComponent(l.href);
  if (IS_ANDROID && l.key === "whatsapp")
    return `href="${esc(`intent://send?phone=${waDigits()}#Intent;scheme=whatsapp;S.browser_fallback_url=${fallback};end`)}"`;
  if (IS_ANDROID && APP_PACKAGES[l.key])
    return `href="${esc(`intent://${l.href.replace(/^https?:\/\//, "")}#Intent;scheme=https;package=${APP_PACKAGES[l.key]};S.browser_fallback_url=${fallback};end`)}"`;
  if (IS_IOS && l.key === "whatsapp")
    return `href="whatsapp://send?phone=${waDigits()}" data-fallback="${esc(l.href)}"`;
  if ((IS_IOS || IS_ANDROID) && (l.key === "linkedin" || l.key === "facebook")) return `href="${esc(l.href)}"`;
  return `href="${esc(l.href)}" ${l.key === "email" ? "" : `target="_blank" rel="noopener"`}`;
}

// iPhone: if the app scheme didn't open anything (app missing), go to the web link instead.
document.addEventListener("click", (e) => {
  const a = e.target.closest && e.target.closest("a[data-fallback]");
  if (!a) return;
  const timer = setTimeout(() => { if (!document.hidden) location.href = a.dataset.fallback; }, 1500);
  document.addEventListener("visibilitychange", () => clearTimeout(timer), { once: true });
});

function contactBlock() {
  const links = contactLinks().map((l) => `
        <a class="contact-link" ${contactLinkAttrs(l)}>
          ${contactIcon(l.key)}
          <span class="contact-text"><span class="contact-label">${esc(l.label)}</span><span class="contact-value">${esc(l.value)}</span></span>
          ${ICON_ARROW}
        </a>`).join("");
  return `
    <section class="contact-block reveal" id="contact">
      <span class="eyebrow">Contact</span>
      <h2>Want to get in touch?</h2>
      <p>If you have any questions or would like to collaborate, feel free to reach out!</p>
      <div class="contact-links">${links}</div>
      <button class="btn primary contact-save" type="button" onclick="downloadVCard()">${contactIcon("save")} Save contact</button>
    </section>`;
}

/* Builds a .vcf so phones can add Ritushwar straight to their contacts. */
function downloadVCard() {
  const v = (s) => String(s).replace(/([\\,;])/g, "\\$1");
  const [first, ...rest] = PROFILE.name.split(" ");
  const wa = waDigits();
  const lines = [
    "BEGIN:VCARD", "VERSION:3.0",
    `N:${v(rest.join(" "))};${v(first)};;;`,
    `FN:${v(PROFILE.name)}`,
    PROFILE.role && `ORG:${v(PROFILE.role.org)}`,
    `TITLE:${v(PROFILE.title)}`,
    PROFILE.email && `EMAIL;TYPE=INTERNET:${PROFILE.email}`,
    wa && `TEL;TYPE=CELL:+${wa}`,
    PROFILE.website && `URL:${PROFILE.website}`,
    PROFILE.linkedin && `X-SOCIALPROFILE;TYPE=linkedin:${PROFILE.linkedin}`,
    PROFILE.facebook && `X-SOCIALPROFILE;TYPE=facebook:${PROFILE.facebook}`,
    "END:VCARD",
  ].filter(Boolean);
  const url = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/vcard" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: `${PROFILE.name.replace(/\s+/g, "-")}.vcf` });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* Content is rendered by JS, so jump to #contact (the NFC card link) once it exists. */
function scrollToHash() {
  if (location.hash !== "#contact") return;
  const go = () => { const el = document.getElementById("contact"); if (el) el.scrollIntoView({ behavior: "auto" }); };
  go();
  window.addEventListener("load", go, { once: true });   // again after images settle the layout
}

/* ---------- About ---------- */
function rowsHTML(items, linkFn) {
  return `<div class="rows">${items.map((x) => {
    const href = linkFn ? linkFn(x) : null;
    const tag = href ? "a" : "div";
    return `<${tag} class="row reveal" ${href ? `href="${esc(href)}"` : ""}>
      <div>
        <div class="row-title">${esc(x.org || x.title)}</div>
        <div class="row-sub">${esc([x.role, x.place].filter(Boolean).join(" · "))}</div>
      </div>
      <div class="row-date">${esc(x.date || "")}</div>
      ${x.desc ? `<div class="row-desc">${esc(x.desc)}</div>` : ""}
    </${tag}>`;
  }).join("")}</div>`;
}

function renderAbout() {
  const main = $("main");
  const portrait = PROFILE.portrait
    ? `<img src="${esc(resolveImg(PROFILE.portrait))}" alt="${esc(PROFILE.name)}" referrerpolicy="no-referrer">`
    : art("portrait", PROFILE.initials);

  main.innerHTML = `
    <div class="container">
      <section class="page-head">
        <span class="eyebrow reveal">${esc(PROFILE.title)}</span>
        <h1 class="reveal">${esc(PROFILE.name)}</h1>
      </section>

      <section class="about-intro section">
        <div class="portrait reveal">${portrait}</div>
        <div class="about-text reveal">
          ${PROFILE.aboutText.map((p) => `<p>${esc(p)}</p>`).join("")}
          ${linkButtons()}
        </div>
      </section>

      <section class="block">
        <h2 class="reveal">Experience</h2>
        ${rowsHTML(EXPERIENCE)}
      </section>

      <section class="block">
        <h2 class="reveal">Education</h2>
        ${rowsHTML(EDUCATION)}
      </section>

      <section class="block">
        <h2 class="reveal">Skills</h2>
        <div class="skills-grid">
          ${SKILL_GROUPS.map((g) => `
            <div class="skill-card reveal">
              <h3><span class="ico">${g.icon}</span>${esc(g.title)}</h3>
              <div class="card-tags">${g.items.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
            </div>`).join("")}
        </div>
      </section>


      ${CERTIFICATIONS.length ? `
      <section class="block">
        <h2 class="reveal">Licenses &amp; Certifications</h2>
        <div class="cert-list">
          ${CERTIFICATIONS.map((c) => `
            <div class="cert reveal">
              <h3>${esc(c.title)}</h3>
              <p>${esc([c.issuer, c.date, c.expires].filter(Boolean).join(" · "))}</p>
              ${c.credentialId ? `<p class="cert-id">Credential ID ${esc(c.credentialId)}</p>` : ""}
              ${c.link ? `<a href="${esc(c.link)}" target="_blank" rel="noopener">Show credential ↗</a>` : ""}
            </div>`).join("")}
        </div>
      </section>` : ""}


      ${contactBlock()}
    </div>`;
}

/* ---------- Project detail ---------- */
function renderProject() {
  const main = $("main");
  const id = new URLSearchParams(location.search).get("id");
  if (!allProjects.length) { main.innerHTML = `<div class="container"><p class="detail-head">No projects yet.</p></div>`; return; }
  const idx = Math.max(0, allProjects.findIndex((p) => p.id === id));
  const p = allProjects[idx];
  const next = allProjects[(idx + 1) % allProjects.length];
  document.title = `${p.title} | ${PROFILE.name}`;
  setPageMeta(p);

  main.innerHTML = `
    <div class="container">
      <section class="detail-head">
        <a class="back reveal" href="index.html#highlights">← All highlights</a>
        <h1 class="reveal">${esc(p.title)}</h1>
        <div class="meta-grid reveal">
          ${(p.type === "event" ? [
            ["Event", p.category],
            ["Date", p.date || p.year],
            ["Venue / Organiser", p.venue],
            ["Role", p.role],
          ] : [
            ["Year", p.year],
            ["Category", p.category],
            ["Role", p.role],
            ["Status", p.status || "Completed"],
          ]).filter(([, v]) => v).map(([k, v]) => `<div><div class="meta-label">${k}</div><div class="meta-value">${esc(v)}</div></div>`).join("")}
        </div>
        <div class="btn-row reveal" style="justify-content:flex-start">
          ${p.repo ? `<a class="btn primary" href="${esc(p.repo)}" target="_blank" rel="noopener">View on GitHub ${ICON_ARROW}</a>` : ""}
          ${p.report ? `<a class="btn" href="${esc(p.report)}" target="_blank" rel="noopener">Open Report ${ICON_ARROW}</a>` : ""}
          ${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
        </div>
      </section>

      <div class="detail-hero reveal">${media(p)}</div>

      <div class="detail-body">
        ${p.summary ? `
        <section class="reveal">
          <h3>Abstract</h3>
          <p>${rich(p.summary)}</p>
        </section>` : ""}
        ${(p.sections || []).map((s) => `
          <section class="reveal">
            ${s.h ? `<h3>${esc(s.h)}</h3>` : ""}
            ${sectionBlocks(s).map((b) => b.list
              ? `<ul>${b.list.map((li) => `<li>${rich(li)}</li>`).join("")}</ul>`
              : `<p>${rich(b.p)}</p>`).join("")}
          </section>`).join("")}
        ${p.specs && p.specs.length ? `
          <section class="reveal">
            <h3>Specifications</h3>
            <table class="spec-table">${p.specs.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join("")}</table>
          </section>` : ""}
      </div>

      <div class="next-project">
        <div><span class="meta-label">Next highlight</span><a href="project.html?id=${encodeURIComponent(next.id)}">${esc(next.title)} →</a></div>
        <a class="btn" href="mailto:${esc(PROFILE.email)}">${p.type === "event" ? "Ask me about this event" : "Ask me about this project"}</a>
      </div>
    </div>`;
}

/* ---------- Scroll reveal ---------- */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  els.forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i % 6, 5) * 60}ms`;
    io.observe(el);
  });
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  renderChrome(page === "about" ? "about" : "highlights");
  if (page === "home") { renderHome(); initLightbox(); syncDriveGallery(); }
  if (page === "about") renderAbout();
  if (page === "project") renderProject();
  initReveal();
  initVideos();
  scrollToHash();
});
