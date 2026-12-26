# Was bedeutet der Barcode auf dem Schuhkarton?

Der Barcode auf dem Schuhkarton ist eine Artikelnummer, die GTIN. Er steht für ein Modell in einer Farbe und einer Größe. Die Kartons desselben Schuhs in EU 42 und EU 43 tragen also verschiedene Barcodes. Preis, Produktionsdatum und Herstellungsland stecken nicht im Barcode.

**[Etikett online auslesen](https://disable-0001.github.io/sneaker-box-label-reader/de/)** · [Anleitung mit Barcode-Suche auf Deutsch](https://barcodes.gg/de/schuhkarton-barcode-lesen)

## Die vier Angaben auf dem Etikett

![Zeichnung eines Schuhkarton-Etiketts mit vier nummerierten Angaben: Barcode, Style-Code, Größe und Land](docs/img/label.svg)

|  | Angabe | Was sie aussagt | Beispiel |
|---|---|---|---|
| 1 | Barcode | Eine Größe in einer Farbe. UPC-A mit 12 Ziffern oder EAN-13 mit 13 Ziffern | 194182854817 |
| 2 | Style-Code | Modell und Farbe. Bei allen Größen gleich | MR530SG |
| 3 | Größe | US, UK und EU, bei manchen Marken auch Zentimeter. Bei New Balance steht die Weite dabei | US 5.5 UK 5 EU 38 |
| 4 | Land | Das Herstellungsland, nach „Made in“ | Made in Vietnam |

Zeichnung, kein echtes Etikett. Der Barcode ist eine Testnummer.

## Fragen

### Was ist eine GTIN bei Schuhen?

GTIN steht für Global Trade Item Number. Auf Schuhkartons kommt sie meist als UPC-A mit 12 Ziffern oder als EAN-13 mit 13 Ziffern vor. Ein UPC mit einer Null davor ist dieselbe Artikelnummer als EAN.

### Zeigt der Barcode, wo der Schuh hergestellt wurde?

Nein. Die ersten Ziffern zeigen nur, welche GS1-Organisation die Nummer vergeben hat. Das Herstellungsland steht in der Zeile „Made in“.

### Steht der Preis im Barcode?

Nein. Die Kasse holt den Preis aus dem System des Geschäfts.

### Was ist der Unterschied zwischen Barcode und Style-Code?

Der Style-Code steht für Modell und Farbe und ist bei allen Größen gleich. Der Barcode ändert sich mit jeder Größe. Ein Schuh in 14 Größen hat einen Style-Code und 14 Barcodes.

### Wie finde ich das Modell ohne Karton heraus?

Lies das Etikett in der Zunge oder innen an der Seite des Schuhs. Dort stehen Style-Code, Größe und Land noch einmal. Suche dann nach dem Style-Code.

### Was sagt ein Etikett nicht aus?

Ein Etikett benennt ein Produkt. Über das Paar im Karton sagt es nichts: Etiketten lassen sich kopieren, und im Karton kann ein anderes Paar liegen.

## Style-Codes von 15 Marken

Der Style-Code steht im Klartext auf dem Etikett, und jede Marke hat ihr eigenes Format:

| Marke | Beispiel | Geprüfte Codes | Passend |
|---|---|---:|---:|
| Nike | `DD1391-100` | 4.853 | 100 % |
| Jordan | `FQ8138-600` | 1.469 | 100 % |
| adidas | `IF7087` | 2.294 | 99,9 % |
| New Balance | `MR530SG` | 1.300 | 91,2 % |
| ASICS | `1203A537-110` | 584 | 100 % |
| PUMA | `398846-02` | 358 | 100 % |
| Converse | `A19080C` | 295 | 100 % |
| Vans | `VN000E8VBGK` | 286 | 100 % |
| On | `3MG10051043` | 331 | 100 % |
| Salomon | `L47450600` | 267 | 100 % |
| HOKA | `1162030-BBLC` | 208 | 100 % |
| UGG | `1116109-CHE` | 302 | 100 % |
| Crocs | `213518-90H` | 262 | 99,6 % |
| Saucony | `S70739-9` | 175 | 100 % |
| Mizuno | `D1GA210405` | 64 | 100 % |

Wir haben ein Muster pro Marke an 13.048 Style-Codes aus dem offenen Katalog von Barcodes.gg geprüft. Nike und Jordan nutzen dasselbe Format. [formats.csv](formats.csv)

## Python

```bash
python sneaker_label.py "NEW BALANCE 530 MR530SG US 5.5 UK 5 EU 38 194182854817 MADE IN VIETNAM"
```

## Andere Sprachen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md)

Von [Barcodes.gg](https://barcodes.gg/), einer Barcode-Datenbank für Sneaker und Streetwear.

MIT · formats.csv: CC BY 4.0
