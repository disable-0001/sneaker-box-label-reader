# ¿Qué significa el código de barras de una caja de zapatillas?

El código de barras de la caja es un número de producto, el GTIN. Identifica un modelo, en un color y en una sola talla. Las cajas de la 42 y la 43 de las mismas zapatillas llevan códigos distintos. El código no contiene el precio, la fecha de producción ni el país de fabricación.

**[Abrir el lector de etiquetas](https://disable-0001.github.io/sneaker-box-label-reader/es/)** · [Guía con buscador de códigos de barras en español](https://barcodes.gg/es/leer-codigo-de-barras-caja-zapatillas)

## Los cuatro datos de la etiqueta

![Dibujo de la etiqueta de una caja de zapatillas con cuatro datos numerados: código de barras, referencia, talla y país](docs/img/label.svg)

|  | Dato | Qué indica | Ejemplo |
|---|---|---|---|
| 1 | Código de barras | Una sola talla de un color. UPC-A de 12 cifras o EAN-13 de 13 cifras | 194182854817 |
| 2 | Referencia (style code) | El modelo y el color. Es la misma en todas las tallas | MR530SG |
| 3 | Talla | US, UK y EU, y en algunas marcas también centímetros. New Balance añade el ancho | US 5.5 UK 5 EU 38 |
| 4 | País | El país de fabricación, después de «Made in» | Made in Vietnam |

Es un dibujo, no una etiqueta real. El código de barras es un número de prueba.

## Preguntas

### ¿Qué es el GTIN de unas zapatillas?

GTIN significa Global Trade Item Number. En las cajas de zapatillas suele aparecer de dos formas: UPC-A de 12 cifras y EAN-13 de 13 cifras. Un UPC con un cero delante es el mismo número de producto en formato EAN.

### ¿El código de barras indica dónde se fabricaron?

No. Las primeras cifras indican qué organización de GS1 asignó el número. El país de fabricación está en la línea «Made in».

### ¿El código de barras contiene el precio?

No. La caja de la tienda busca el precio en su propio sistema.

### ¿Qué diferencia hay entre el código de barras y la referencia?

La referencia identifica el modelo y el color, y es igual en todas las tallas. El código de barras cambia en cada talla. Unas zapatillas con 14 tallas tienen una referencia y 14 códigos de barras.

### ¿Cómo sé qué modelo de zapatillas tengo si no tengo la caja?

Lee la etiqueta del interior de la lengüeta o del lateral interior de la zapatilla. Repite la referencia, la talla y el país. Después busca esa referencia.

### ¿Qué no dice una etiqueta?

Una etiqueta da el nombre de un producto. No dice nada del par: una etiqueta se puede copiar y una caja puede contener otro par.

## Cómo son las referencias de 15 marcas

La referencia está impresa en texto normal y cada marca tiene su propio formato:

| Marca | Ejemplo | Códigos probados | Coinciden |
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

Probamos un patrón por marca con 13.048 referencias del catálogo abierto de Barcodes.gg. Nike y Jordan comparten el mismo formato. [formats.csv](formats.csv)

## Python

```bash
python sneaker_label.py "NEW BALANCE 530 MR530SG US 5.5 UK 5 EU 38 194182854817 MADE IN VIETNAM"
```

## Otros idiomas

[English](README.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md)

Hecho por [Barcodes.gg](https://barcodes.gg/), una base de datos de códigos de barras de zapatillas y streetwear.

MIT · formats.csv: CC BY 4.0
