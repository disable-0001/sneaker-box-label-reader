// node build.mjs: writes docs/**/index.html, docs/sitemap.xml, docs/img/label.svg and README.{de,fr,es,id}.md from texts.mjs and formats.csv.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import T from "./texts.mjs";
const SITE = "https://disable-0001.github.io/sneaker-box-label-reader/", REPO = "https://github.com/disable-0001/sneaker-box-label-reader";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const html = (s) => esc(s).replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const alts = Object.entries(T).map(([l, t]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${t.dir}">`).join("\n") + `\n<link rel="alternate" hreflang="x-default" href="${SITE}">`;
// brand, example, (quoted) regex, codes tested, percent
const formats = readFileSync("formats.csv", "utf8").trim().split(/\r?\n/).slice(1).map((l) => { const [, brand, example, n, p] = l.match(/^([^,]+),([^,]+),(?:"[^"]*"|[^,]*),(\d+),([\d.]+),/); return [brand, example, +n, +p]; });

const n = (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="#111"/><text x="${x}" y="${y + 5}" fill="#fff" text-anchor="middle" font-size="15" font-weight="700">`;
const digits = [..."412345001015"].map(Number), L = ["0001101", "0011001", "0010011", "0111101", "0100011", "0110001", "0101111", "0111011", "0110111", "0001011"];
const inv = (s) => [...s].map((c) => 1 - c).join("");
const bars = "101" + digits.slice(0, 6).map((d) => L[d]).join("") + "01010" + digits.slice(6).map((d) => inv(L[d])).join("") + "101"; // UPC-A
mkdirSync("docs/img", { recursive: true });
writeFileSync("docs/img/label.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 330" font-family="Arial,sans-serif" fill="#111"><rect x="1" y="1" width="638" height="328" fill="#fff" stroke="#111" stroke-width="2"/>
<text x="50" y="48" font-size="26" font-weight="700">BRAND MODEL LOW</text>
<text x="50" y="92" font-size="24">ZZ9001-100</text><text x="50" y="118" font-size="15">WHITE/BLACK</text>
<text x="380" y="70" font-size="17">US</text><text x="450" y="70" font-size="17">UK</text><text x="520" y="70" font-size="17">EUR</text>
<text x="380" y="106" font-size="30" font-weight="700">9</text><text x="450" y="106" font-size="30" font-weight="700">8</text><text x="520" y="106" font-size="30" font-weight="700">42.5</text>
${[...bars].map((b, i) => b === "1" ? `<rect x="${60 + i * 3}" y="145" width="3" height="110"/>` : "").join("")}
<text x="60" y="282" font-size="22" letter-spacing="5">4 12345 00101 5</text><text x="430" y="240" font-size="18">MADE IN VIETNAM</text>
${n(25, 200)}1</text>${n(25, 84)}2</text>${n(352, 94)}3</text>${n(405, 234)}4</text></svg>\n`);

for (const [l, t] of Object.entries(T)) {
  const up = t.dir ? "../" : "", num = new Intl.NumberFormat(l, { useGrouping: "always" }), pct = (v) => num.format(v) + (l === "en" || l === "id" ? "%" : "\u00a0%");
  const ld = [{ "@context": "https://schema.org", "@type": "WebApplication", name: t.title, url: SITE + t.dir, description: t.description, inLanguage: l, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" }, creator: { "@type": "Organization", name: "Barcodes.gg", url: "https://barcodes.gg/" } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: t.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }];
  mkdirSync("docs/" + t.dir, { recursive: true });
  writeFileSync(`docs/${t.dir}index.html`, `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${SITE}${t.dir}">
${alts}
<link rel="stylesheet" href="${up}style.css">
<script type="application/ld+json">${json(ld)}</script>
</head>
<body>
<nav>${Object.entries(T).map(([k, o]) => k === l ? `<b>${o.name}</b>` : `<a href="${up}${o.dir || "./"}" lang="${k}" hreflang="${k}">${o.name}</a>`).join(" ")}</nav>
<main>
<h1>${esc(t.h1)}</h1>
<p>${esc(t.short)}</p>
<form id="f" onsubmit="return false">
<label class="wide">${esc(t.input)}<textarea name="text" rows="3" required placeholder="NEW BALANCE 530 MR530SG US 5.5 UK 5 EU 38 194182854817 MADE IN VIETNAM"></textarea></label>
<button>${esc(t.go)}</button>
</form>
<div id="out" role="status"></div>
<p class="note">${esc(t.priv)}</p>
<h2>${esc(t.fieldsT)}</h2>
<figure><img src="${up}img/label.svg" width="640" height="330" alt="${esc(t.alt)}"><figcaption class="note">${esc(t.cap)}</figcaption></figure>
<div class="scroll"><table><tr><td></td>${t.head.map((x) => `<th>${esc(x)}</th>`).join("")}</tr>${t.fields.map((r, i) => `<tr><td>${i + 1}</td>${r.map((x) => `<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</table></div>
<p><a href="${t.guide}">${esc(t.guideT)}</a></p>
<h2>${esc(t.faqT)}</h2>
${t.faq.map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${esc(a)}</p>`).join("\n")}
<h2>${esc(t.codesT)}</h2>
<p>${esc(t.codes)}</p>
<div class="scroll"><table><tr>${t.codeHead.map((x, i) => `<th${i > 1 ? ' class="n"' : ""}>${esc(x)}</th>`).join("")}</tr>${formats.map(([b, e, c, p]) => `<tr><td>${b}</td><td>${e}</td><td class="n">${num.format(c)}</td><td class="n">${pct(p)}</td></tr>`).join("")}</table></div>
<p class="note">${esc(t.codesNote)} <a href="${REPO}/blob/main/formats.csv">formats.csv</a></p>
</main>
<footer><p>${html(t.who)} <a href="${REPO}${t.dir ? "/blob/main/" + t.readme : ""}">GitHub</a></p></footer>
<script type="module">
import { parse } from "${up || "./"}label.js";
const R = ${json(t.r)}, TYPE = ${json(t.type)}, f = document.getElementById("f"), out = document.getElementById("out");
const add = (tag, text, to = out) => { const e = document.createElement(tag); e.textContent = text; to.append(e); return e; };
const link = (href, text) => { add("a", text, add("p", "")).href = href; };
f.addEventListener("submit", (e) => {
  e.preventDefault(); out.replaceChildren();
  const r = parse(f.text.value);
  if (r.wrong) add("p", ${json(t.wrong)}.replace("{n}", r.wrong)).className = "verdict";
  const rows = [[R.barcode, r.barcode && r.barcode + " (" + TYPE[r.barcode.length] + ")"], [R.style, r.style_code], [R.brand, r.brands.join(", ")], ...["US", "UK", "EU", "CM"].map((k) => [R[k], r.sizes[k]]), [R.country, r.country]].filter((x) => x[1]);
  if (!rows.length && !r.wrong) { add("p", ${json(t.none)}).className = "verdict"; return; }
  if (rows.length) { const dl = add("dl", ""); for (const [k, v] of rows) { add("dt", k, dl); add("dd", v, dl); } }
  if (r.barcode) link("https://barcodes.gg/barcode/" + r.barcode, ${json(t.look)});
  else if (r.style_code) link("https://barcodes.gg/style-code-lookup", ${json(t.lookStyle)});
});
</script>
</body>
</html>
`);
  if (l === "en") continue; // README.md is written by hand
  const row = (r) => `| ${r.join(" | ")} |`;
  writeFileSync(t.readme, `# ${t.h1}

${t.short}

**[${t.open}](${SITE}${t.dir})** · [${t.guideT}](${t.guide})

## ${t.fieldsT}

![${t.alt}](docs/img/label.svg)

${row(["", ...t.head])}
|---|---|---|---|
${t.fields.map((r, i) => row([i + 1, ...r])).join("\n")}

${t.cap}

## ${t.faqT}

${t.faq.map(([q, a]) => `### ${q}\n\n${a}`).join("\n\n")}

## ${t.codesT}

${t.codes}

${row(t.codeHead)}
|---|---|---:|---:|
${formats.map(([b, e, c, p]) => row([b, "`" + e + "`", num.format(c), pct(p)])).join("\n")}

${t.codesNote} [formats.csv](formats.csv)

## Python

\`\`\`bash
python sneaker_label.py "NEW BALANCE 530 MR530SG US 5.5 UK 5 EU 38 194182854817 MADE IN VIETNAM"
\`\`\`

## ${t.other}

${Object.entries(T).filter(([k]) => k !== l).map(([, o]) => `[${o.name}](${o.readme})`).join(" · ")}

${t.who}

MIT · formats.csv: CC BY 4.0
`);
}
writeFileSync("docs/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.values(T).map((t) => `<url><loc>${SITE}${t.dir}</loc></url>`).join("\n")}\n</urlset>\n`);
