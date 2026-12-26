---
name: read-sneaker-label
description: Read a sneaker or shoe box label. Use when the user has a photo, an OCR text or a list of shoe box labels and wants the barcode (UPC or EAN), the style code, the size, the country or the brand, or asks what the barcode or the code on a Nike, Jordan, adidas, New Balance, ASICS or PUMA box means.
---

# Read a sneaker box label

`scripts/sneaker_label.py` finds the fields in the text of a label (Python 3.8 or later, no packages, no web request).

## Steps

1. If the user gives a photo, read all printed text from it. Copy the digits under the barcode exactly. Do not guess a digit that you cannot read.
2. Run the script from the folder of this skill with the text of one label:

   ```sh
   python scripts/sneaker_label.py "TEXT OF THE LABEL"
   ```

3. Read the JSON: `barcode`, `style_code`, `brands`, `sizes`, `country`.
4. If `barcode` is `null`, the check digit failed or a digit is missing. Read the digits again, or ask the user for them.
5. If `brands` lists two names, the format does not decide. Use the brand name on the label. Nike and Jordan share one format, and HOKA and UGG overlap.
6. For the product name, use the tools `lookup_barcode` or `lookup_style_code` of the free Barcodes.gg MCP server (https://barcodes.gg/mcp), if the user has it. Otherwise give the link https://barcodes.gg/sneaker-barcode-lookup.

For a list of labels, run the script once for each line and write one CSV row for each label.

## Rules

- The barcode names one size of one colorway. The style code is the same for every size.
- The first digits of the barcode do not show the country of manufacture. Only the "Made in" line does.
- Do not say that a pair is authentic or fake. A label only names a product.
