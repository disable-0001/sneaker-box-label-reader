# Apa arti barcode di kotak sepatu?

Barcode di kotak sepatu adalah nomor produk yang disebut GTIN. Nomor ini menunjukkan satu model dalam satu warna dan satu ukuran. Jadi, kotak ukuran 42 dan 43 dari sepatu yang sama punya barcode yang berbeda. Barcode tidak memuat harga, tanggal produksi, atau negara produksi.

**[Buka pembaca label](https://disable-0001.github.io/sneaker-box-label-reader/id/)** · [Panduan dengan pencarian barcode dalam bahasa Indonesia](https://barcodes.gg/id/arti-barcode-kotak-sepatu)

## Empat data di label kotak sepatu

![Gambar label kotak sepatu dengan empat data bernomor: barcode, kode artikel, ukuran, dan negara](docs/img/label.svg)

|  | Data | Artinya | Contoh |
|---|---|---|---|
| 1 | Barcode | Satu ukuran dari satu warna. UPC-A 12 digit atau EAN-13 13 digit | 194182854817 |
| 2 | Kode artikel | Model dan warna. Kodenya sama untuk semua ukuran | MR530SG |
| 3 | Ukuran | US, UK, dan EU, pada beberapa merek juga sentimeter. New Balance menambahkan kode lebar | US 5.5 UK 5 EU 38 |
| 4 | Negara | Negara produksi, setelah tulisan “Made in” | Made in Vietnam |

Ini gambar, bukan label sungguhan. Barcode-nya nomor uji coba.

## Pertanyaan

### Apa itu GTIN pada sepatu?

GTIN adalah singkatan dari Global Trade Item Number. Di kotak sepatu, bentuknya biasanya UPC-A 12 digit atau EAN-13 13 digit. UPC dengan angka nol di depan adalah nomor produk yang sama dalam format EAN.

### Apakah barcode menunjukkan negara produksi sepatu?

Tidak. Angka awal menunjukkan organisasi GS1 yang menerbitkan nomornya. Negara produksi ada di tulisan “Made in”.

### Apakah harga ada di barcode?

Tidak. Mesin kasir mencari harga di sistem toko.

### Apa bedanya barcode dan kode artikel?

Kode artikel menunjukkan model dan warna, dan sama untuk semua ukuran. Barcode berbeda untuk tiap ukuran. Sepatu dengan 14 ukuran punya satu kode artikel dan 14 barcode.

### Bagaimana cara mengetahui model sepatu tanpa kotak?

Baca label di bagian dalam lidah sepatu atau di sisi dalam sepatu. Di sana ada kode artikel, ukuran, dan negara produksi. Lalu cari kode artikel itu.

### Apa yang tidak bisa diketahui dari label?

Label hanya menyebut nama produk. Label tidak menilai sepatunya: label bisa disalin, dan isi kotak bisa berbeda.

## Format kode artikel 15 merek

Kode artikel dicetak sebagai teks biasa, dan tiap merek punya format sendiri:

| Merek | Contoh | Kode yang diuji | Cocok |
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

Kami menguji satu pola per merek pada 13.048 kode artikel dari katalog terbuka Barcodes.gg. Nike dan Jordan memakai format yang sama. [formats.csv](formats.csv)

## Python

```bash
python sneaker_label.py "NEW BALANCE 530 MR530SG US 5.5 UK 5 EU 38 194182854817 MADE IN VIETNAM"
```

## Bahasa lain

[English](README.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md)

Dibuat oleh [Barcodes.gg](https://barcodes.gg/), database barcode untuk sneaker dan streetwear.

MIT · formats.csv: CC BY 4.0
