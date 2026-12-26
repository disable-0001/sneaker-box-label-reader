"""Read a sneaker box label: find the barcode, the style code, the sizes and the country in its text.

    python sneaker_label.py "NIKE DUNK LOW DD1391-100 US 9 UK 8 EUR 42.5 CM 27 194500874985 MADE IN VIETNAM"
    python sneaker_label.py --brand 1203A537-110      which brands use this format
    python sneaker_label.py --test

Python 3.8 or later, no packages, no web request. The text can come from OCR, a scanner or your keyboard.
"""
import json
import re
import sys

# One pattern per brand. formats.csv shows how many of 13,048 catalogue codes each pattern covers.
FORMATS = {
    "Nike": r"[A-Z]{2}\d{4}-\d{3}|\d{6}-\d{3}",
    "Jordan": r"[A-Z]{2}\d{4}-\d{3}|\d{6}-\d{3}",
    "adidas": r"[A-Z]{2}\d{4}|[A-Z]\d{5}",
    "New Balance": r"(?:BBW?|GSB?|PSB|IV|PC|NM|UN|G[CKR]|M[LRS]|W[LRS]|[UMWG])\d{3,5}(?=\d*[A-Z])[A-Z0-9]{1,4}",
    "ASICS": r"\d{4}[A-Z]\d{3}[-.]\d{3}",
    "PUMA": r"\d{6}-\d{2}",
    "Converse": r"A\d{5}[CF]|\d{6}[CF]|M\d{4}C?|\d[A-Z]\d{3}C?",
    "Vans": r"VN0[A-Z0-9]{8,9}",
    "On": r"3[KMUW][A-Z]\d{8}|\d{2}-\d{5}",
    "Salomon": r"L\d{8}|LD\d{7}",
    "HOKA": r"\d{7}-[A-Z]{3,5}",
    "UGG": r"\d{7}[A-Z]?-[A-Z]{3,5}|\d{4}-[A-Z]{3,4}",
    "Crocs": r"\d{5,6}-(?=[A-Z0-9]{3}\b)[A-Z0-9]{3}",
    "Saucony": r"S\d{5}-\d{1,3}|S\d{6}-\d{4}|\d{4}-\d{3}",
    "Mizuno": r"[DJ]1G[A-Z]\d{3}[A-Z0-9]\d{2}|[DJ]1G[A-Z]\d{4}-\d{2}",
}
SIZE = re.compile(r"\b(US|UK|EUR?|CM|JP)\s*[:.]?\s*([MW]\s*)?(\d{1,2}(?:[.,]\d)?(?:\s*[12]/[23])?)(?![\d.,]*\d)")
COUNTRY = re.compile(r"\bMADE IN ([A-Z]+(?: (?:RICO|SALVADOR|LANKA|KOREA|REPUBLIC|KINGDOM|STATES))?)")


def brands(code):
    """The brands that use the format of this code, for example ['Nike', 'Jordan']."""
    code = code.strip().upper()
    return [b for b, p in FORMATS.items() if re.fullmatch(p, code)]


def valid_gtin(digits):
    """Check digit of a UPC-A, EAN-13 or GTIN-14."""
    if not re.fullmatch(r"\d{12,14}", digits):
        return False
    total = sum(int(d) * (3 if i % 2 else 1) for i, d in enumerate(reversed(digits)))
    return total % 10 == 0


def parse(text):
    text = " ".join(text.upper().split())
    out = {"barcode": None, "style_code": None, "brands": [], "sizes": {}, "country": None}
    # Take the sizes out first, so that "CM 27" does not join the digits of the barcode.
    for system, _, size in SIZE.findall(text):
        out["sizes"].setdefault({"EUR": "EU", "JP": "CM"}.get(system, system), size.replace(",", "."))
    rest = SIZE.sub(" | ", text)
    # A barcode is often printed in groups: 1 94500 87498 5.
    for run in re.findall(r"(?<!\S)\d(?: ?\d){11,13}(?!\S)", rest):
        if valid_gtin(run.replace(" ", "")):
            out["barcode"], rest = run.replace(" ", ""), rest.replace(run, " | ")
            break
    m = COUNTRY.search(text)
    out["country"] = m.group(1).title() if m else None
    rest = COUNTRY.sub(" | ", rest)
    rest = re.sub(r"\b([A-Z]{2}\d{4}) (\d{3})\b", r"\1-\2", rest)  # Nike labels print a space or a dash
    found = [(t, brands(t)) for t in re.findall(r"[A-Z0-9][A-Z0-9.\-]{3,}", rest)]
    found = [(t, b) for t, b in found if b]
    if found:
        named = [(t, [x for x in b if x.upper() in text]) for t, b in found]
        out["style_code"], out["brands"] = next(((t, b) for t, b in named if b), found[0])
    return out


def test():
    assert brands("DD1391-100") == ["Nike", "Jordan"]
    assert brands("IF7087") == ["adidas"] and brands("MR530SG") == ["New Balance"] and brands("nope") == []
    label = parse("NIKE DUNK LOW RETRO  DD1391 100  US 9 UK 8 EUR 42.5 CM 27  4 12345 00101 5  MADE IN VIETNAM")
    assert label == {"barcode": "412345001015", "style_code": "DD1391-100", "brands": ["Nike"],
                     "sizes": {"US": "9", "UK": "8", "EU": "42.5", "CM": "27"}, "country": "Vietnam"}, label
    label = parse("adidas ART IF7087 US 6 1/2 UK 6 EUR 39 1/3 2012345003033")
    assert (label["barcode"], label["style_code"], label["sizes"]["EU"]) == ("2012345003033", "IF7087", "39 1/3"), label
    assert parse("194182854818")["barcode"] is None  # wrong check digit
    print("ok")


if __name__ == "__main__":
    if sys.argv[1:] == ["--test"]:
        test()
    elif len(sys.argv) == 3 and sys.argv[1] == "--brand":
        print(", ".join(brands(sys.argv[2])) or "no known format")
    elif len(sys.argv) > 1:
        print(json.dumps(parse(" ".join(sys.argv[1:])), indent=2))
    else:
        sys.exit(__doc__)
