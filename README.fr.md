# Que signifie le code-barres sur une boîte de chaussures ?

Le code-barres d'une boîte de chaussures est un numéro de produit, le GTIN. Il désigne un modèle, dans un coloris et une seule pointure. Les boîtes du 42 et du 43 d'un même modèle portent donc des codes-barres différents. Le code-barres n'indique ni le prix, ni la date de production, ni le pays de fabrication.

**[Ouvrir le lecteur d'étiquettes](https://disable-0001.github.io/sneaker-box-label-reader/fr/)** · [Guide avec recherche de code-barres en français](https://barcodes.gg/fr/lire-code-barres-boite-chaussures)

## Les quatre informations de l'étiquette

![Dessin d'une étiquette de boîte de chaussures avec quatre zones numérotées : code-barres, style code, pointure et pays](docs/img/label.svg)

|  | Information | Ce qu'elle indique | Exemple |
|---|---|---|---|
| 1 | Code-barres | Une seule pointure d'un coloris. UPC-A à 12 chiffres ou EAN-13 à 13 chiffres | 194182854817 |
| 2 | Style code | Le modèle et le coloris. Il est identique pour toutes les pointures | MR530SG |
| 3 | Pointure | US, UK et EU, parfois aussi en centimètres. New Balance ajoute la largeur | US 5.5 UK 5 EU 38 |
| 4 | Pays | Le pays de fabrication, après « Made in » | Made in Vietnam |

Dessin, pas une vraie étiquette. Le code-barres est un numéro de test.

## Questions

### Qu'est-ce qu'un GTIN sur des chaussures ?

GTIN signifie Global Trade Item Number. Sur les boîtes de chaussures, il prend surtout deux formes : l'UPC-A à 12 chiffres et l'EAN-13 à 13 chiffres. Un UPC précédé d'un zéro est le même numéro de produit au format EAN.

### Le code-barres indique-t-il où la chaussure a été fabriquée ?

Non. Les premiers chiffres indiquent quelle organisation GS1 a attribué le numéro. Le pays de fabrication figure sur la ligne « Made in ».

### Le prix est-il dans le code-barres ?

Non. La caisse cherche le prix dans le système du magasin.

### Quelle est la différence entre le code-barres et le style code ?

Le style code désigne le modèle et le coloris ; il est le même pour toutes les pointures. Le code-barres change à chaque pointure. Une chaussure proposée en 14 pointures a un style code et 14 codes-barres.

### Comment identifier une basket sans la boîte ?

Lisez l'étiquette à l'intérieur de la languette ou sur le côté intérieur de la chaussure. Elle reprend le style code, la pointure et le pays. Recherchez ensuite ce style code.

### Que ne dit pas une étiquette ?

Une étiquette nomme un produit. Elle ne dit rien de la paire elle-même : une étiquette se copie, et une boîte peut contenir une autre paire.

## Les style codes de 15 marques

Le style code est imprimé en clair, et chaque marque a son propre format :

| Marque | Exemple | Codes testés | Conformes |
|---|---|---:|---:|
| Nike | `DD1391-100` | 4 853 | 100 % |
| Jordan | `FQ8138-600` | 1 469 | 100 % |
| adidas | `IF7087` | 2 294 | 99,9 % |
| New Balance | `MR530SG` | 1 300 | 91,2 % |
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

Nous avons testé un motif par marque sur 13 048 style codes du catalogue ouvert de Barcodes.gg. Nike et Jordan partagent le même format. [formats.csv](formats.csv)

## Python

```bash
python sneaker_label.py "NEW BALANCE 530 MR530SG US 5.5 UK 5 EU 38 194182854817 MADE IN VIETNAM"
```

## Autres langues

[English](README.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md)

Réalisé par [Barcodes.gg](https://barcodes.gg/), une base de codes-barres de sneakers et de streetwear.

MIT · formats.csv: CC BY 4.0
