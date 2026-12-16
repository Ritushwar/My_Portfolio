#!/usr/bin/env node
/*
  Build search-engine content for the site. No dependencies; run with:  node tools/build_seo.js

  The pages are drawn by JavaScript, so their raw HTML is almost empty. This script reads the same
  content (js/data.js, js/projects-data.js) and writes:
    • a plain-HTML copy of the important text into index.html, about.html and project.html,
      between <!-- SEO-CONTENT:START --> and <!-- SEO-CONTENT:END --> (search engines and link
      previews read it; visitors with JavaScript never see it, because the page replaces it)
    • sitemap.xml with every page, project and event

  It runs automatically after the Google Drive sync (GitHub Actions / Netlify).
*/
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const SITE = "https://ritushwarneupane.com.np";
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");

// Load the site's own data files.
const ctx = {};
vm.createContext(ctx);
vm.runInContext(
  read("js/data.js") + "\n" + read("js/projects-data.js") +
  "\nthis.PROFILE = PROFILE; this.PROJECTS = PROJECTS; this.EXPERIENCE = EXPERIENCE;" +
  " this.EDUCATION = EDUCATION; this.SKILL_GROUPS = SKILL_GROUPS;" +
  " this.CERTIFICATIONS = typeof CERTIFICATIONS === 'undefined' ? [] : CERTIFICATIONS;",
  ctx
);
const { PROFILE, PROJECTS, EXPERIENCE, EDUCATION, SKILL_GROUPS, CERTIFICATIONS } = ctx;

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const stripTags = (s) => String(s ?? "").replace(/<[^>]+>/g, "");
const projectUrl = (p) => `project.html?id=${encodeURIComponent(p.id)}`;
const when = (p) => (p.type === "event" ? p.date || p.year : p.year);

const nameLine = [PROFILE.honorific, PROFILE.name].filter(Boolean).join(" ");
const roleHtml = PROFILE.role
  ? `${esc(PROFILE.role.text)} ${PROFILE.role.url ? `<a href="${esc(PROFILE.role.url)}">${esc(PROFILE.role.org)}</a>` : esc(PROFILE.role.org)}`
  : "";
const links = `<p><a href="${esc(PROFILE.linkedin)}">LinkedIn</a> · <a href="${esc(PROFILE.github)}">GitHub</a> · <a href="mailto:${esc(PROFILE.email)}">${esc(PROFILE.email)}</a></p>`;

const highlightsList = `
  <h2>Highlights: projects &amp; events</h2>
  <ul>
${PROJECTS.map((p) => `    <li><a href="${projectUrl(p)}"><strong>${esc(p.title)}</strong></a> (${p.type === "event" ? "Event" : "Project"}${when(p) ? ", " + esc(when(p)) : ""}${p.venue ? ", " + esc(p.venue) : ""}). ${esc(p.summary)}</li>`).join("\n")}
  </ul>`;

const nav = `<nav><a href="./">Home</a> · <a href="./#highlights">Highlights</a> · <a href="about.html">About</a></nav>`;

const blocks = {
  "index.html": `
<div class="seo-fallback container">
  ${nav}
  <h1>${esc(nameLine)}</h1>
  <p>${roleHtml}${roleHtml && PROFILE.field ? " · " : ""}${esc(PROFILE.field || "")}</p>
  <p><strong>${esc(stripTags(PROFILE.headline))}</strong></p>
${PROFILE.intro.map((t) => `  <p>${esc(t)}</p>`).join("\n")}
  <p>${esc(PROFILE.heroNote || "")}</p>
  ${links}
${highlightsList}
</div>`,

  "about.html": `
<div class="seo-fallback container">
  ${nav}
  <h1>About ${esc(PROFILE.name)}</h1>
  <p>${esc(PROFILE.title)}${roleHtml ? " · " + roleHtml : ""}</p>
${PROFILE.aboutText.map((t) => `  <p>${esc(t)}</p>`).join("\n")}
  <h2>Education</h2>
  <ul>
${EDUCATION.map((e) => `    <li>${esc(e.org)}: ${esc(e.role)}, ${esc(e.place)}</li>`).join("\n")}
  </ul>
  <h2>Experience</h2>
  <ul>
${EXPERIENCE.map((e) => `    <li>${esc(e.org)}: ${esc(e.role)}${e.desc ? ". " + esc(e.desc) : ""}</li>`).join("\n")}
  </ul>
  <h2>Skills</h2>
  <ul>
${SKILL_GROUPS.map((g) => `    <li>${esc(g.title)}: ${g.items.map(esc).join(", ")}</li>`).join("\n")}
  </ul>
${CERTIFICATIONS.length ? `  <h2>Licenses &amp; Certifications</h2>
  <ul>
${CERTIFICATIONS.map((c) => `    <li>${esc(c.title)}, ${esc(c.issuer)}${c.date ? ", " + esc(c.date) : ""}</li>`).join("\n")}
  </ul>` : ""}
  ${links}
</div>`,

  "project.html": `
<div class="seo-fallback container">
  ${nav}
  <h1>Projects &amp; events by ${esc(PROFILE.name)}</h1>
${highlightsList}
</div>`,
};

let changed = 0;
for (const [file, block] of Object.entries(blocks)) {
  const html = read(file);
  const start = "<!-- SEO-CONTENT:START -->", end = "<!-- SEO-CONTENT:END -->";
  const a = html.indexOf(start), b = html.indexOf(end);
  if (a < 0 || b < 0) { console.error(`ERROR: markers missing in ${file}`); process.exit(1); }
  const next = html.slice(0, a + start.length) + block + "\n" + html.slice(b);
  if (next !== html) { fs.writeFileSync(path.join(ROOT, file), next); changed++; console.log(`  updated ${file}`); }
}

// sitemap.xml: home first, then about, then every project/event page.
const urls = [
  { loc: `${SITE}/`, priority: "1.0" },
  { loc: `${SITE}/about.html`, priority: "0.8" },
  ...PROJECTS.map((p) => ({ loc: `${SITE}/${projectUrl(p)}`, priority: "0.6" })),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${esc(u.loc)}</loc><priority>${u.priority}</priority></url>`).join("\n")}
</urlset>
`;
const smPath = path.join(ROOT, "sitemap.xml");
if (!fs.existsSync(smPath) || fs.readFileSync(smPath, "utf8") !== sitemap) {
  fs.writeFileSync(smPath, sitemap); changed++; console.log("  updated sitemap.xml");
}
console.log(changed ? `SEO content updated (${PROJECTS.length} highlights).` : "SEO content already up to date.");
