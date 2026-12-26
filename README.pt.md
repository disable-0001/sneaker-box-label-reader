# O que significa o código de barras da caixa dos ténis?

O código de barras da caixa dos ténis é um número de produto, o GTIN. Identifica um modelo, numa cor e num só tamanho. As caixas do 42 e do 43 dos mesmos ténis têm, por isso, códigos diferentes. O código não contém o preço, a data de produção nem o país de fabrico.

**[Abrir o leitor de etiquetas](https://disable-0001.github.io/sneaker-box-label-reader/pt/)** · [Guia com esquema para Nike, Jordan, adidas e New Balance (em inglês)](https://barcodes.gg/blog/how-to-read-a-sneaker-box-label)

## Os quatro dados da etiqueta

![Desenho da etiqueta de uma caixa de ténis com quatro dados numerados: código de barras, referência, tamanho e país](docs/img/label.svg)

|  | Dado | O que indica | Exemplo |
|---|---|---|---|
| 1 | Código de barras | Um só tamanho de uma cor. UPC-A com 12 algarismos ou EAN-13 com 13 algarismos | 194182854817 |
| 2 | Referência (style code) | O modelo e a cor. É igual em todos os tamanhos | MR530SG |
| 3 | Tamanho | US, UK e EU, e em algumas marcas também centímetros. A New Balance acrescenta a largura | US 5.5 UK 5 EU 38 |
| 4 | País | O país de fabrico, depois de «Made in» | Made in Vietnam |

É um desenho, não uma etiqueta existente. O código de barras é um número de teste.

## Perguntas

### O que é o GTIN de uns ténis?

GTIN significa Global Trade Item Number. Nas caixas de calçado aparece quase sempre como UPC-A com 12 algarismos ou EAN-13 com 13 algarismos. Um UPC com um zero à frente é o mesmo número de produto em formato EAN.

### O código de barras mostra onde os ténis foram feitos?

Não. Os primeiros algarismos mostram que organização GS1 atribuiu o número. O país de fabrico está na linha «Made in».

### O código de barras contém o preço?

Não. A caixa registadora procura o preço no sistema da loja.

### Qual é a diferença entre o código de barras e a referência?

A referência indica o modelo e a cor e é igual em todos os tamanhos. O código de barras muda em cada tamanho. Uns ténis com 14 tamanhos têm uma referência e 14 códigos de barras.

### Como identifico uns ténis sem a caixa?

Leia a etiqueta no interior da lingueta ou no lado de dentro do ténis. Repete a referência, o tamanho e o país. Depois procure essa referência.

### O que é que uma etiqueta não diz?

Uma etiqueta indica um produto. Não diz nada sobre o par: uma etiqueta pode ser copiada e uma caixa pode ter outro par.

## As referências de 15 marcas

A referência está impressa em texto normal, e cada marca tem o seu formato:

| Marca | Exemplo | Códigos testados | Conformes |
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

Testámos um padrão por marca em 13 048 referências do catálogo aberto do Barcodes.gg. A Nike e a Jordan usam o mesmo formato. [formats.csv](formats.csv)

## Python

```bash
python sneaker_label.py "NEW BALANCE 530 MR530SG US 5.5 UK 5 EU 38 194182854817 MADE IN VIETNAM"
```

## Outras línguas

[English](README.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Español](README.es.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md)

Feito pelo [Barcodes.gg](https://barcodes.gg/), uma base de dados de códigos de barras de ténis e streetwear.

MIT · formats.csv: CC BY 4.0
