import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { FORMATS, brands, parse, validGtin } from "./docs/label.js";
// The browser module and the Python script must use the same patterns.
const py = readFileSync(new URL("sneaker_label.py", import.meta.url), "utf8");
for (const [b, r] of Object.entries(FORMATS)) assert.ok(py.includes(`"${b}": r"${r.source.replaceAll("\\/", "/")}"`), b);
assert.equal(Object.keys(FORMATS).length, (py.match(/^    "[^"]+": r"/gm) ?? []).length);
assert.deepEqual(brands("DD1391-100"), ["Nike", "Jordan"]);
assert.deepEqual(brands("nope"), []);
assert.ok(validGtin("194182854817") && !validGtin("194182854818"));
assert.deepEqual(parse("NIKE DUNK LOW RETRO  DD1391 100  US 9 UK 8 EUR 42.5 CM 27  4 12345 00101 5  MADE IN VIETNAM"),
  { barcode: "412345001015", wrong: null, style_code: "DD1391-100", brands: ["Nike"], sizes: { US: "9", UK: "8", EU: "42.5", CM: "27" }, country: "Vietnam" });
const a = parse("adidas ART IF7087 US 6 1/2 UK 6 EUR 39 1/3 2012345003033");
assert.deepEqual([a.barcode, a.style_code, a.sizes.EU], ["2012345003033", "IF7087", "39 1/3"]);
assert.deepEqual([parse("194182854818").barcode, parse("194182854818").wrong], [null, "194182854818"]);
assert.equal(parse("").style_code, null);
console.log("ok");
