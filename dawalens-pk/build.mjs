// Builds the help pages of dawalens.pk into site/ from the same text as the Next.js site.
// Run:  node dawalens-pk/build.mjs     (from the repository root, after npm install)
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "..");
const site = path.join(here, "site");
const ts = createRequire(import.meta.url)("typescript");

function load(file, deps = {}) {
  const { outputText } = ts.transpileModule(fs.readFileSync(path.join(root, file), "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const mod = { exports: {} };
  new Function("exports", "module", "require", outputText)(mod.exports, mod, (name) => deps[name]);
  return mod.exports;
}

const contact = load("lib/contact.ts");
const docs = load("lib/policies.ts", { "./contact": contact });
const EMAIL = contact.CONTACT_EMAIL;

/* ---------- wording that differs on dawalens.pk ---------- */

function section(doc, heading) {
  const found = doc.sections.find((s) => s.heading === heading);
  if (!found) throw new Error(`Missing section: ${heading}`);
  return found;
}

const privacy = structuredClone(docs.EN_PRIVACY);
section(privacy, "Companies that help us run DawaLens").bullets = [
  "Google Gemini reads scanned packs, answers symptom questions and writes down Urdu voice clips.",
  "Vercel hosts our server and Netlify hosts this website. Like any host they keep technical records, such as the internet address a request came from.",
  "A MongoDB database holds the records listed above.",
  "Web3Forms passes waiting list signups on to our email.",
  "Google Fonts supplies the lettering on this website, so Google receives your internet address when a page loads.",
];
section(privacy, "This website").body = [
  "This website does not use advertising or tracking services.",
  "If you join the waiting list we receive your name, your WhatsApp number and your email address. Web3Forms sends them to our email, and we use them to tell you about DawaLens. Write to us if you want to be taken off the list.",
  "If you use the delete account form, your email and password are sent to our server to check that the account is yours. This website does not save them.",
];

/* ---------- pieces borrowed from the home page ---------- */

const homeFile = path.join(site, "index.html");
let home = fs.readFileSync(homeFile, "utf8");

const between = (start, end) => {
  const a = home.indexOf(start);
  const b = home.indexOf(end, a);
  if (a < 0 || b < 0) throw new Error(`Not found on the home page: ${start}`);
  return home.slice(a, b + end.length);
};

/** Points the home page footer at the new pages. Safe to run again. */
function linkFooter() {
  const before = between("<footer", "</footer>");
  const after = before
    .replace('<a href="#">Contact</a>', '<a href="/support/">Contact</a>')
    .replace('<a href="#">Privacy</a>', '<a href="/privacy/">Privacy</a>')
    .replace('<a href="#">Terms</a>', '<a href="/terms/">Terms</a>\n        <a href="/delete-account/">Delete account</a>');
  home = home.replace(before, () => after);
  fs.writeFileSync(homeFile, home);
}
linkFooter();

const fromHome = (html) => html.replaceAll('href="#top"', 'href="/"').replace(/href="#([a-z])/g, 'href="/#$1');

const header = fromHome(between('<header class="nav"', "</header>"));
const drawer = fromHome(between('<div class="drawer"', "</div>"));
const footer = fromHome(between("<footer", "</footer>"));
const baseCss = between("<style>", "</style>").slice(7, -8);
const fonts = home.match(/<link[^>]+fonts\.(googleapis|gstatic)\.com[^>]*>/g).join("\n");
const icon = home.match(/<link rel="icon"[^>]*>/)[0];

/* ---------- page template ---------- */

const esc = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const text = (s) => esc(s).replaceAll(EMAIL, `<a class="mail" href="mailto:${EMAIL}">${EMAIL}</a>`);
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const paras = (list = []) => list.map((p) => `<p>${text(p)}</p>`).join("\n");

const ICONS = {
  privacy: '<path d="M12 3l7 3v5c0 4.6-3 8.3-7 10-4-1.700-7-5.400-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
  terms: '<path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  "delete-account": '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  support: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.500"/><path d="M5.600 5.600l3.900 3.900M14.500 14.500l3.900 3.900M18.400 5.600l-3.900 3.900M9.500 14.500l-3.900 3.900"/>',
};

const TABS = [
  ["privacy", "Privacy", "What we collect"],
  ["terms", "Terms", "Using the app"],
  ["delete-account", "Delete account", "Remove your data"],
  ["support", "Support", "Talk to us"],
];

const tabs = (current) => `<nav class="tabs" aria-label="Help pages">
<span class="pill pill-hover" aria-hidden="true"></span><span class="pill pill-on" aria-hidden="true"></span>
${TABS.map(([id, label, hint]) => `<a href="/${id}/"${id === current ? ' aria-current="page"' : ""}><i><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[id]}</svg></i><span><b>${label}</b><small>${hint}</small></span></a>`).join("\n")}
</nav>`;

const deleteForm = `<div class="card danger" id="delete-form">
<form id="del" novalidate>
<h2>Delete my account now</h2>
<p>Enter the email and password you use in the DawaLens app.</p>
<label for="del-email">Email</label>
<input id="del-email" type="email" autocomplete="email" required>
<label for="del-pass">Password</label>
<input id="del-pass" type="password" autocomplete="current-password" required>
<label class="agree"><input id="del-ok" type="checkbox"> I understand that my account and saved records will be deleted for good.</label>
<p class="error" id="del-error" role="alert" hidden></p>
<button class="btn btn-danger" id="del-go" type="submit" disabled>Delete my account</button>
<p class="small">Forgotten your password? Write to <a class="mail" href="mailto:${EMAIL}">${EMAIL}</a> from the email address on your account.</p>
<noscript><p class="error">This form needs JavaScript. You can write to us instead.</p></noscript>
</form>
<div id="del-done" role="status" hidden>
<h2>Your account has been deleted</h2>
<p>Your account and the records saved with it have been removed. If DawaLens is still on your phone, you will be asked to sign in again. You can remove the app whenever you like.</p>
</div>
</div>`;

function page(id, doc, extra = "") {
  const chaptered = doc.sections.some((s) => s.chapter);
  const h = chaptered ? "h3" : "h2";
  const toc = `<ol>${doc.sections.map((s) => `<li><a href="#${slug(s.heading)}">${esc(s.heading)}</a></li>`).join("")}</ol>`;
  const sections = doc.sections.map((s, i) => `${s.chapter ? `<h2 class="chapter">${esc(s.chapter)}</h2>` : ""}
<section class="part" id="${slug(s.heading)}">
<div class="part-head"><span aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><${h} class="part-title">${esc(s.heading)}</${h}></div>
<div class="part-body">
${paras(s.body)}
${(s.parts ?? []).map((p) => `<h4>${esc(p.title)}</h4>\n${paras(p.body)}`).join("\n")}
${s.bullets ? `<ul class="dots">${s.bullets.map((b) => `<li>${text(b)}</li>`).join("")}</ul>` : ""}
${s.steps ? `<ol class="steps">${s.steps.map((x) => `<li>${text(x)}</li>`).join("")}</ol>` : ""}
</div>
</section>`).join("\n");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(doc.title)} | DawaLens</title>
<meta name="description" content="${esc(doc.intro)}">
<link rel="canonical" href="https://dawalens.pk/${id}/">
<meta name="theme-color" content="#0B58A8">
${icon}
${fonts}
<link rel="stylesheet" href="/pages.css">
</head>
<body>
${header}
${drawer}
<main>
<div class="top">
<div class="grid-lines" aria-hidden="true"></div>
<div class="shell narrow">
${tabs(id)}
<div class="rise">
<h1>${esc(doc.title)}</h1>
<p class="updated">${esc(doc.updated)}</p>
<p class="lede">${text(doc.intro)}</p>
</div>
</div>
</div>
<div class="shell narrow cols rise late">
<aside><nav aria-label="On this page"><p>On this page</p>${toc}</nav></aside>
<article>
${extra}
<div class="card"><h2>${esc(doc.summary.title)}</h2><ul class="dots">${doc.summary.points.map((p) => `<li>${text(p)}</li>`).join("")}</ul></div>
<details class="card toc-small"><summary>On this page</summary>${toc}</details>
${sections}
<div class="card ask"><h2>${esc(doc.contactHeading)}</h2><p>${esc(doc.contactBody)}</p><a class="btn btn-white" href="mailto:${EMAIL}">Send an email</a></div>
</article>
</div>
</main>
${footer}
<script src="/pages.js" defer></script>
</body>
</html>
`;
  fs.mkdirSync(path.join(site, id), { recursive: true });
  fs.writeFileSync(path.join(site, id, "index.html"), html);
}

page("privacy", privacy);
page("terms", docs.EN_TERMS);
page("delete-account", docs.EN_DELETE, deleteForm);
page("support", docs.EN_CONTACT);

/* ---------- other addresses people type or stores ask for ---------- */

// Netlify reads site/_redirects. Status 200 shows the page and keeps the address as typed.
const ALIASES = {
  privacy: ["privacy-policy"],
  terms: ["terms-of-service", "terms-and-conditions"],
  "delete-account": ["account-deletion", "delete-my-account"],
  support: ["contact"],
};
const rules = Object.entries(ALIASES).flatMap(([id, names]) => names.map((n) => `/${n}  /${id}/index.html  200`));
fs.writeFileSync(path.join(site, "_redirects"), rules.join("\n") + "\n");

fs.writeFileSync(path.join(site, "pages.css"), baseCss + fs.readFileSync(path.join(here, "src", "pages.css"), "utf8"));
fs.copyFileSync(path.join(here, "src", "pages.js"), path.join(site, "pages.js"));
console.log(`Built four pages into ${path.relative(root, site)}/ with contact ${EMAIL}`);
