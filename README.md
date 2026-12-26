# How to read a sneaker box label: barcode, style code, size and country

A label on a sneaker box has four fields. This repository explains them, lists the style code format of 15 brands, and has a small Python script that reads the text of a label.

| Field | What it says | Example |
|---|---|---|
| Barcode | One size of one colorway. UPC-A with 12 digits or EAN-13 with 13 digits | `194182854817` |
| Style code | The model and the colorway. It is the same for every size | `DD1391-100` |
| Size | US, UK and EU, on some brands also centimetres. New Balance adds the width | `US 9 UK 8 EUR 42.5` |
| Country | The country of manufacture, after "Made in" | `Made in Vietnam` |

[Barcodes.gg](https://barcodes.gg) maintains this repository. The guide with a diagram for Nike, Jordan, adidas and New Balance is here: [How to read a sneaker box label](https://barcodes.gg/blog/how-to-read-a-sneaker-box-label).

## What does the barcode on a shoe box mean?

The barcode on a shoe box is the GTIN of one size of one colorway. It names the model, the colorway and the size together. The boxes of a US 9 and a US 10 of the same shoe have different barcodes.

The barcode holds no price and no production date. Its first digits do not show the country of manufacture. To find the shoe, type the digits into a [sneaker barcode lookup](https://barcodes.gg/sneaker-barcode-lookup).

## Which brand uses which style code format?

We tested one pattern per brand on the 13,048 style codes of the [open catalogue of Barcodes.gg](https://github.com/disable-0001/sneaker-resale-data). The last column shows how many codes of the brand fit the pattern. We made the patterns from the same codes, so a new release can have another format.

| Brand | Example | Usual format | Codes tested | Fit |
|---|---|---|---:|---:|
| Nike | `DD1391-100` | Two letters, four digits, a dash, three digits | 4,853 | 100.0 % |
| Jordan | `FQ8138-600` | The same as Nike | 1,469 | 100.0 % |
| adidas | `IF7087` | Two letters and four digits, no dash | 2,294 | 99.9 % |
| New Balance | `MR530SG` | Letters, the model number, letters for the colorway | 1,300 | 91.2 % |
| ASICS | `1203A537-110` | Four digits, one letter, three digits, a dash, three digits | 584 | 100.0 % |
| PUMA | `398846-02` | Six digits, a dash, two digits | 358 | 100.0 % |
| Converse | `A19080C` | One letter, five digits, the letter C | 295 | 100.0 % |
| Vans | `VN000E8VBGK` | VN0 and eight or nine characters | 286 | 100.0 % |
| On | `3MG10051043` | The digit 3, two letters, eight digits | 331 | 100.0 % |
| Salomon | `L47450600` | The letter L and eight digits | 267 | 100.0 % |
| HOKA | `1162030-BBLC` | Seven digits, a dash, three to five letters | 208 | 100.0 % |
| UGG | `1116109-CHE` | Seven digits, a dash, three to five letters | 302 | 100.0 % |
| Crocs | `213518-90H` | Five or six digits, a dash, three characters | 262 | 99.6 % |
| Saucony | `S70739-9` | The letter S, five digits, a dash, one to three digits | 175 | 100.0 % |
| Mizuno | `D1GA210405` | D1G or J1G, one letter, six characters | 64 | 100.0 % |

The patterns and the overlaps between brands are in [`formats.csv`](formats.csv).

Three limits of a format:

- **Nike and Jordan share one format.** The code alone does not tell them apart.
- **HOKA and UGG overlap.** All 208 HOKA codes also fit the UGG pattern. 240 of the 302 UGG codes also fit the HOKA pattern.
- **New Balance has the least regular codes.** The pattern misses codes that end with digits after the model number.

If Nike and Jordan count as one, 92.7 % of the 13,048 codes fit exactly one brand.

## Read a label with Python

Python 3.8 or later. No packages and no web request. The text can come from OCR, a scanner or your keyboard.

```bash
python sneaker_label.py "NIKE DUNK LOW RETRO DD1391 100 US 9 UK 8 EUR 42.5 CM 27 4 12345 00101 5 MADE IN VIETNAM"
```

```json
{
  "barcode": "412345001015",
  "style_code": "DD1391-100",
  "brands": ["Nike"],
  "sizes": {"US": "9", "UK": "8", "EU": "42.5", "CM": "27"},
  "country": "Vietnam"
}
```

`412345001015` is a test barcode with a valid check digit. It names no product.

```python
from sneaker_label import brands, parse, valid_gtin

brands("1203A537-110")        # ['ASICS']
brands("DD1391-100")          # ['Nike', 'Jordan']
valid_gtin("194182854817")    # True
```

The script accepts a barcode only if its check digit is correct. If the barcode is `null`, read the digits again.

## Find the shoe behind the label

- By barcode: [sneaker barcode lookup](https://barcodes.gg/sneaker-barcode-lookup) (free), or the [API](https://barcodes.gg/sneaker-price-api).
- By style code: [style code lookup](https://barcodes.gg/style-code-lookup).
- In Claude, ChatGPT, Cursor or VS Code: the free [Barcodes.gg MCP server](https://github.com/disable-0001/barcodes-gg-mcp).
- To compare the box with the tongue tag: [sneaker label check](https://barcodes.gg/tools/sneaker-label-check).

## Without the box

The tag inside the tongue, or on the inner side of the shoe, repeats the style code, the size and the country. Read the style code there and use the style code lookup. The tag code and the box code must be identical, character by character.

## What a label cannot tell you

A label names a product. It does not judge the pair: a label can be copied, and a box can hold a different pair.

## In other languages

- **Deutsch:** Was bedeutet der Barcode auf dem Schuhkarton? Er steht für genau eine Größe einer Farbvariante eines Modells. [Barcode auf dem Schuhkarton lesen](https://barcodes.gg/de/schuhkarton-barcode-lesen)
- **Français :** Que signifie le code-barres d'une boîte de chaussures ? Il désigne une seule pointure d'un seul coloris d'un modèle. [Lire le code-barres d'une boîte de chaussures](https://barcodes.gg/fr/lire-code-barres-boite-chaussures)
- **Español:** ¿Qué significa el código de barras de una caja de zapatillas? Identifica una sola talla de un solo color de un modelo. [Leer el código de barras de la caja](https://barcodes.gg/es/leer-codigo-de-barras-caja-zapatillas)
- **Bahasa Indonesia:** Apa arti barcode di kotak sepatu? Barcode itu menunjukkan satu ukuran dari satu warna sebuah model. [Arti barcode di kotak sepatu](https://barcodes.gg/id/arti-barcode-kotak-sepatu)

## In an AI assistant

```bash
npx skills add disable-0001/sneaker-box-label-reader
```

The skill [`read-sneaker-label`](skills/read-sneaker-label/SKILL.md) lets an assistant read a photo or a list of labels with this script.

## Test

```bash
python sneaker_label.py --test
```

Code: MIT license. `formats.csv`: CC BY 4.0, please name Barcodes.gg.
