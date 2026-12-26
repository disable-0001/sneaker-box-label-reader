// Read a sneaker box label in the browser: the same rules as sneaker_label.py. No web request.
export const FORMATS = {
  Nike: /[A-Z]{2}\d{4}-\d{3}|\d{6}-\d{3}/,
  Jordan: /[A-Z]{2}\d{4}-\d{3}|\d{6}-\d{3}/,
  adidas: /[A-Z]{2}\d{4}|[A-Z]\d{5}/,
  "New Balance": /(?:BBW?|GSB?|PSB|IV|PC|NM|UN|G[CKR]|M[LRS]|W[LRS]|[UMWG])\d{3,5}(?=\d*[A-Z])[A-Z0-9]{1,4}/,
  ASICS: /\d{4}[A-Z]\d{3}[-.]\d{3}/,
  PUMA: /\d{6}-\d{2}/,
  Converse: /A\d{5}[CF]|\d{6}[CF]|M\d{4}C?|\d[A-Z]\d{3}C?/,
  Vans: /VN0[A-Z0-9]{8,9}/,
  On: /3[KMUW][A-Z]\d{8}|\d{2}-\d{5}/,
  Salomon: /L\d{8}|LD\d{7}/,
  HOKA: /\d{7}-[A-Z]{3,5}/,
  UGG: /\d{7}[A-Z]?-[A-Z]{3,5}|\d{4}-[A-Z]{3,4}/,
  Crocs: /\d{5,6}-(?=[A-Z0-9]{3}\b)[A-Z0-9]{3}/,
  Saucony: /S\d{5}-\d{1,3}|S\d{6}-\d{4}|\d{4}-\d{3}/,
  Mizuno: /[DJ]1G[A-Z]\d{3}[A-Z0-9]\d{2}|[DJ]1G[A-Z]\d{4}-\d{2}/,
};
const FULL = Object.entries(FORMATS).map(([b, r]) => [b, new RegExp(`^(?:${r.source})$`)]);
const SIZE = /\b(US|UK|EUR?|CM|JP)\s*[:.]?\s*(?:[MW]\s*)?(\d{1,2}(?:[.,]\d)?(?:\s*[12]\/[23])?)(?![\d.,]*\d)/g;
const COUNTRY = /\bMADE IN ([A-Z]+(?: (?:RICO|SALVADOR|LANKA|KOREA|REPUBLIC|KINGDOM|STATES))?)/;

export const brands = (code) => FULL.filter(([, r]) => r.test(code.trim().toUpperCase())).map(([b]) => b);
export const validGtin = (d) => /^\d{12,14}$/.test(d) && [...d].reverse().reduce((s, c, i) => s + c * (i % 2 ? 3 : 1), 0) % 10 === 0;

export function parse(input) {
  const text = input.toUpperCase().split(/\s+/).filter(Boolean).join(" ");
  const out = { barcode: null, wrong: null, style_code: null, brands: [], sizes: {}, country: null };
  for (const [, system, size] of text.matchAll(SIZE)) out.sizes[{ EUR: "EU", JP: "CM" }[system] ?? system] ??= size.replace(",", ".");
  let rest = text.replace(SIZE, " | ");
  for (const [run] of rest.matchAll(/(?<!\S)\d(?: ?\d){11,13}(?!\S)/g)) {
    const digits = run.replaceAll(" ", "");
    if (validGtin(digits)) { out.barcode = digits; rest = rest.replace(run, " | "); break; }
    out.wrong ??= digits;
  }
  if (out.barcode) out.wrong = null;
  const m = text.match(COUNTRY);
  if (m) out.country = m[1].toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase());
  rest = rest.replace(COUNTRY, " | ").replace(/\b([A-Z]{2}\d{4}) (\d{3})\b/g, "$1-$2");
  const found = (rest.match(/[A-Z0-9][A-Z0-9.\-]{3,}/g) ?? []).map((t) => [t, brands(t)]).filter(([, b]) => b.length);
  if (found.length) {
    const named = found.map(([t, b]) => [t, b.filter((x) => text.includes(x.toUpperCase()))]);
    [out.style_code, out.brands] = named.find(([, b]) => b.length) ?? found[0];
  }
  return out;
}
