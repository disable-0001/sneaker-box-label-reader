# Co oznacza kod kreskowy na pudełku butów?

Kod kreskowy na pudełku butów to numer produktu, czyli GTIN. Oznacza jeden model w jednym kolorze i jednym rozmiarze. Pudełka rozmiaru 42 i 43 tych samych butów mają więc różne kody. W kodzie nie ma ceny, daty produkcji ani kraju produkcji.

**[Otwórz czytnik etykiet](https://disable-0001.github.io/sneaker-box-label-reader/pl/)** · [Poradnik ze schematem dla Nike, Jordan, adidas i New Balance (po angielsku)](https://barcodes.gg/blog/how-to-read-a-sneaker-box-label)

## Cztery informacje na etykiecie

![Rysunek etykiety z pudełka butów z czterema ponumerowanymi informacjami: kod kreskowy, kod modelu, rozmiar i kraj](docs/img/label.svg)

|  | Informacja | Co oznacza | Przykład |
|---|---|---|---|
| 1 | Kod kreskowy | Jeden rozmiar w jednym kolorze. UPC-A z 12 cyframi albo EAN-13 z 13 cyframi | 194182854817 |
| 2 | Kod modelu (style code) | Model i kolor. Taki sam dla wszystkich rozmiarów | MR530SG |
| 3 | Rozmiar | US, UK i EU, u niektórych marek także centymetry. New Balance dodaje szerokość | US 5.5 UK 5 EU 38 |
| 4 | Kraj | Kraj produkcji, po słowach „Made in” | Made in Vietnam |

To rysunek, a nie istniejąca etykieta. Kod kreskowy jest numerem testowym.

## Pytania

### Co to jest GTIN na butach?

GTIN to Global Trade Item Number. Na pudełkach butów występuje najczęściej jako UPC-A z 12 cyframi albo EAN-13 z 13 cyframi. UPC z zerem na początku to ten sam numer produktu w formacie EAN.

### Czy kod kreskowy pokazuje, gdzie wyprodukowano buty?

Nie. Pierwsze cyfry pokazują, która organizacja GS1 nadała numer. Kraj produkcji jest w wierszu „Made in”.

### Czy w kodzie kreskowym jest cena?

Nie. Kasa wyszukuje cenę w systemie sklepu.

### Czym różni się kod kreskowy od kodu modelu?

Kod modelu oznacza model i kolor i jest taki sam dla wszystkich rozmiarów. Kod kreskowy jest inny dla każdego rozmiaru. Buty w 14 rozmiarach mają jeden kod modelu i 14 kodów kreskowych.

### Jak rozpoznać sneakersy bez pudełka?

Odczytaj metkę wewnątrz języka albo na wewnętrznej stronie buta. Znajdziesz tam kod modelu, rozmiar i kraj. Potem wyszukaj ten kod modelu.

### Czego nie mówi etykieta?

Etykieta wskazuje produkt. Nie mówi nic o samej parze: etykietę można skopiować, a w pudełku może być inna para.

## Kody modeli 15 marek

Kod modelu jest wydrukowany zwykłym tekstem, a każda marka ma własny format:

| Marka | Przykład | Sprawdzone kody | Zgodne |
|---|---|---:|---:|
| Nike | `DD1391-100` | 4 853 | 100% |
| Jordan | `FQ8138-600` | 1 469 | 100% |
| adidas | `IF7087` | 2 294 | 99,9% |
| New Balance | `MR530SG` | 1 300 | 91,2% |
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

Sprawdziliśmy jeden wzorzec na markę na 13 048 kodach modeli z otwartego katalogu Barcodes.gg. Nike i Jordan używają tego samego formatu. [formats.csv](formats.csv)

## Python

```bash
python sneaker_label.py "NEW BALANCE 530 MR530SG US 5.5 UK 5 EU 38 194182854817 MADE IN VIETNAM"
```

## Inne języki

[English](README.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Español](README.es.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md)

Przygotowane przez [Barcodes.gg](https://barcodes.gg/), bazę kodów kreskowych sneakersów i streetwearu.

MIT · formats.csv: CC BY 4.0
