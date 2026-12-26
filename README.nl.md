# Wat betekent de barcode op een schoenendoos?

De barcode op een schoenendoos is een productnummer, de GTIN. Hij staat voor één model in één kleur en één maat. De dozen van maat 42 en 43 van dezelfde schoen hebben dus verschillende barcodes. De prijs, de productiedatum en het productieland staan niet in de barcode.

**[Open de labellezer](https://disable-0001.github.io/sneaker-box-label-reader/nl/)** · [Uitleg met schema voor Nike, Jordan, adidas en New Balance (in het Engels)](https://barcodes.gg/blog/how-to-read-a-sneaker-box-label)

## De vier gegevens op het label

![Tekening van het label van een schoenendoos met vier genummerde gegevens: barcode, stijlcode, maat en land](docs/img/label.svg)

|  | Gegeven | Wat het zegt | Voorbeeld |
|---|---|---|---|
| 1 | Barcode | Eén maat in één kleur. UPC-A met 12 cijfers of EAN-13 met 13 cijfers | 194182854817 |
| 2 | Stijlcode (style code) | Het model en de kleur. Bij elke maat hetzelfde | MR530SG |
| 3 | Maat | US, UK en EU, bij sommige merken ook centimeters. New Balance zet de breedte erbij | US 5.5 UK 5 EU 38 |
| 4 | Land | Het productieland, na ‘Made in’ | Made in Vietnam |

Dit is een tekening, geen bestaand label. De barcode is een testnummer.

## Vragen

### Wat is een GTIN bij schoenen?

GTIN betekent Global Trade Item Number. Op schoenendozen staat hij meestal als UPC-A met 12 cijfers of als EAN-13 met 13 cijfers. Een UPC met een nul ervoor is hetzelfde productnummer als EAN.

### Laat de barcode zien waar de schoen is gemaakt?

Nee. De eerste cijfers laten zien welke GS1-organisatie het nummer heeft uitgegeven. Het productieland staat op de regel ‘Made in’.

### Staat de prijs in de barcode?

Nee. De kassa zoekt de prijs op in het systeem van de winkel.

### Wat is het verschil tussen de barcode en de stijlcode?

De stijlcode staat voor het model en de kleur en is voor alle maten hetzelfde. De barcode verschilt per maat. Een schoen in 14 maten heeft één stijlcode en 14 barcodes.

### Hoe herken ik een sneaker zonder de doos?

Lees het label aan de binnenkant van de tong of aan de binnenzijde van de schoen. Daar staan de stijlcode, de maat en het land opnieuw. Zoek daarna op die stijlcode.

### Wat vertelt een label niet?

Een label noemt een product. Over het paar zelf zegt het niets: een label is te kopiëren en in een doos kan een ander paar zitten.

## Stijlcodes van 15 merken

De stijlcode staat leesbaar op het label en elk merk heeft een eigen formaat:

| Merk | Voorbeeld | Geteste codes | Past |
|---|---|---:|---:|
| Nike | `DD1391-100` | 4.853 | 100% |
| Jordan | `FQ8138-600` | 1.469 | 100% |
| adidas | `IF7087` | 2.294 | 99,9% |
| New Balance | `MR530SG` | 1.300 | 91,2% |
| ASICS | `1203A537-110` | 584 | 100% |
| PUMA | `398846-02` | 358 | 100% |
| Converse | `A19080C` | 295 | 100% |
| Vans | `VN000E8VBGK` | 286 | 100% |
| On | `3MG10051043` | 331 | 100% |
| Salomon | `L47450600` | 267 | 100% |
| HOKA | `1162030-BBLC` | 208 | 100% |
| UGG | `1116109-CHE` | 302 | 100% |
| Crocs | `213518-90H` | 262 | 99,6% |
| Saucony | `S70739-9` | 175 | 100% |
| Mizuno | `D1GA210405` | 64 | 100% |

We hebben één patroon per merk getest op 13.048 stijlcodes uit de open catalogus van Barcodes.gg. Nike en Jordan gebruiken hetzelfde formaat. [formats.csv](formats.csv)

## Python

```bash
python sneaker_label.py "NEW BALANCE 530 MR530SG US 5.5 UK 5 EU 38 194182854817 MADE IN VIETNAM"
```

## Andere talen

[English](README.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Español](README.es.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Polski](README.pl.md)

Gemaakt door [Barcodes.gg](https://barcodes.gg/), een barcodedatabase voor sneakers en streetwear.

MIT · formats.csv: CC BY 4.0
