# Cosa significa il codice a barre sulla scatola delle scarpe?

Il codice a barre sulla scatola delle scarpe è un numero di prodotto, il GTIN. Indica un modello, in un colore e in una sola taglia. Le scatole del 42 e del 43 della stessa scarpa hanno quindi codici diversi. Il codice non contiene il prezzo, la data di produzione né il Paese di fabbricazione.

**[Apri il lettore di etichette](https://disable-0001.github.io/sneaker-box-label-reader/it/)** · [Guida con schema per Nike, Jordan, adidas e New Balance (in inglese)](https://barcodes.gg/blog/how-to-read-a-sneaker-box-label)

## I quattro dati dell'etichetta

![Disegno dell'etichetta di una scatola di scarpe con quattro dati numerati: codice a barre, codice modello, taglia e Paese](docs/img/label.svg)

|  | Dato | Che cosa indica | Esempio |
|---|---|---|---|
| 1 | Codice a barre | Una sola taglia di un colore. UPC-A con 12 cifre o EAN-13 con 13 cifre | 194182854817 |
| 2 | Codice modello (style code) | Il modello e il colore. È uguale per tutte le taglie | MR530SG |
| 3 | Taglia | US, UK ed EU, per alcune marche anche i centimetri. New Balance aggiunge la larghezza | US 5.5 UK 5 EU 38 |
| 4 | Paese | Il Paese di fabbricazione, dopo “Made in” | Made in Vietnam |

È un disegno, non un'etichetta esistente. Il codice a barre è un numero di prova.

## Domande

### Che cos'è il GTIN di una scarpa?

GTIN significa Global Trade Item Number. Sulle scatole di scarpe si trova di solito come UPC-A con 12 cifre o come EAN-13 con 13 cifre. Un UPC con uno zero davanti è lo stesso numero di prodotto in formato EAN.

### Il codice a barre indica dove è stata prodotta la scarpa?

No. Le prime cifre indicano quale organizzazione GS1 ha assegnato il numero. Il Paese di fabbricazione è nella riga “Made in”.

### Il codice a barre contiene il prezzo?

No. La cassa cerca il prezzo nel sistema del negozio.

### Che differenza c'è tra codice a barre e codice modello?

Il codice modello indica il modello e il colore ed è uguale per tutte le taglie. Il codice a barre cambia con ogni taglia. Una scarpa in 14 taglie ha un codice modello e 14 codici a barre.

### Come riconosco una sneaker senza la scatola?

Leggi l'etichetta all'interno della linguetta o sul lato interno della scarpa. Riporta il codice modello, la taglia e il Paese. Poi cerca quel codice modello.

### Che cosa non dice un'etichetta?

Un'etichetta indica un prodotto. Non dice nulla sul paio: un'etichetta si può copiare e una scatola può contenere un altro paio.

## I codici modello di 15 marche

Il codice modello è stampato in chiaro e ogni marca ha il proprio formato:

| Marca | Esempio | Codici verificati | Conformi |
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

Abbiamo provato uno schema per marca su 13.048 codici modello del catalogo aperto di Barcodes.gg. Nike e Jordan usano lo stesso formato. [formats.csv](formats.csv)

## Python

```bash
python sneaker_label.py "NEW BALANCE 530 MR530SG US 5.5 UK 5 EU 38 194182854817 MADE IN VIETNAM"
```

## Altre lingue

[English](README.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Español](README.es.md) · [Bahasa Indonesia](README.id.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md)

Creato da [Barcodes.gg](https://barcodes.gg/), un database di codici a barre per sneaker e streetwear.

MIT · formats.csv: CC BY 4.0
