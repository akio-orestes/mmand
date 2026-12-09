# Design system — mmand.

Valores lidos do CSS real (`style.css`, seções 1 e 2 no topo). Tipografia: Figtree e Outfit. Contraste conforme WCAG 2.2 (texto 4,5:1, texto grande 3:1, ícones e contornos de interface 3:1).

## Dark mode (único)

Fundo **#121118** · Texto **#FFFFFF**

O site tem um só tema, escuro (`color-scheme: dark`).

### Base

| Token | Cor | Uso |
|---|---|---|
| `--page-bg-color` | #121118 | Fundo da página e da barra do navegador (`theme-color`) |
| `--text` | #FFFFFF | Texto principal, nome do site, texto dos links |
| `--muted` | #A3A1B2 | Texto secundário: bio |
| `--lilac` | #D1C4E9 | Linha PT / SPA / ENG e foco do teclado |
| `--accent` | #B486BE | Ícones das redes, setas e estrela ✦ do título |

### Superfícies e linhas

| Token | Cor | Uso |
|---|---|---|
| `--card` | #1F1E27 | Cartão, painel e capa (cor de apoio enquanto a imagem não carrega) |
| `--surface` | #26252E | Fundo dos links de redes sociais |
| `--line` | #2C2A3A | Borda dos links e do painel (tablet/desktop) e filete no topo do painel |
| `--cover-color` | #1F1E27 | Cor de apoio da capa no mobile |
| `--cover-color-wide` | #1F1E27 | Cor de apoio da capa no tablet e no desktop |

### Fundo da página

| Token | Valor | Uso |
|---|---|---|
| `--page-gradient` | `linear-gradient(160deg, rgba(198,26,109,0) → rgba(198,26,109,.07))` | Gradiente quase imperceptível, do roxo escuro do fundo ao rosa do botão |
| `--page-bg-image` | `none` | Espaço livre para uma imagem de fundo |
| `--page-overlay-color` / `-opacity` | #121118 / 0 | Camada opcional sobre o fundo |
| `--cover-overlay-color` / `-opacity` | #121118 / 0 | Camada opcional sobre a capa |

### Botão "Get in Touch"

| Token | Cor | Uso |
|---|---|---|
| `--g1` | #CB327B | Início do gradiente (esquerda) |
| `--g2` | #C2025E | Fim do gradiente (direita) |
| `--cta-text` | #FFFFFF | Texto e ícones do botão |

### Derivadas

| Cor | Uso |
|---|---|
| rgba(180,134,190,.45) | Borda do link em hover (`--accent` a 45%) |
| rgba(180,134,190,.14) | Brilho que segue o ponteiro nos links |
| rgba(255,255,255,.28) | Brilho que segue o ponteiro no botão |
| rgba(198,25,108,.30) · hover .40 | Sombra rosa do botão |
| rgba(0,0,0,.60) | Sombra do cartão (mobile) e dos dois cartões (tablet/desktop) |
| rgba(255,255,255,.04) | Contorno de 1px do cartão no mobile |

### Contraste

| Par | Cores | Razão | Nível |
|---|---|---|---|
| Texto principal sobre o cartão | #FFFFFF / #1F1E27 | 16.5:1 | AAA |
| Texto dos links sobre a superfície | #FFFFFF / #26252E | 15.1:1 | AAA |
| Texto secundário (muted) sobre o cartão | #A3A1B2 / #1F1E27 | 6.5:1 | AA |
| Texto secundário (muted) sobre a superfície | #A3A1B2 / #26252E | 6.0:1 | AA |
| PT / SPA / ENG sobre o cartão | #D1C4E9 / #1F1E27 | 10.0:1 | AAA |
| Texto do botão, lado esquerdo | #FFFFFF / #CB327B | 4.9:1 | AA |
| Texto do botão, lado direito | #FFFFFF / #C2025E | 6.1:1 | AA |
| Ícones e setas sobre a superfície (UI ≥ 3:1) | #B486BE / #26252E | 5.1:1 | AA |
| Foco do teclado sobre o cartão (UI ≥ 3:1) | #D1C4E9 / #1F1E27 | 10.0:1 | AAA |
| Foco do teclado sobre o fundo (UI ≥ 3:1) | #D1C4E9 / #121118 | 11.4:1 | AAA |

As bordas (`--line`) são decorativas e não carregam informação, então ficam fora da regra de 3:1.

## Tipografia

| Elemento | Fonte | Peso | Tamanho (mobile · tablet · desktop) |
|---|---|---|---|
| Título "mmand." | Outfit | 700 | 2.75rem · 3.5rem · 3.5 a 4.5rem (`clamp`) |
| PT / SPA / ENG | Figtree | 500 | .75rem · .8125rem · .8125rem |
| Bio | Figtree | 400 (trecho em destaque 700) | .9375rem · 1rem · .9375rem |
| Links de redes | Figtree | 500 | 1rem |
| Botão "Get in Touch" | Figtree | 600 | 1rem |

## Forma e espaço

| Item | Valor |
|---|---|
| Cartão (mobile) | largura máx. 24rem, raio 2.25rem |
| Painel | raio 1.75rem, padding 2rem 1.5rem (mobile) · 2.5rem (tablet) · 3rem 2.5rem (desktop) |
| Links | altura mín. 3.5rem, raio 1rem, espaço entre links .75rem |
| Botão | altura mín. 3.5rem, formato de pílula (raio 999px) |
| Ícones | 1.375rem, traço 1.75, pontas arredondadas, grade 24×24 |
| Capa (tablet) | proporção 16:9 |

### Pontos de quebra

| Dispositivo | Largura | Layout |
|---|---|---|
| Mobile | até 639px | Um cartão só: capa atrás, painel sobreposto (largura máx. 24rem) |
| Tablet | 640px a 1023px | Capa e painel empilhados, links lado a lado (largura máx. 44rem) |
| Desktop | a partir de 1024px | Capa e painel lado a lado, um link por linha (largura máx. 72rem) |

## Movimento

| Animação | Duração | Uso |
|---|---|---|
| `rise` | .7s (cartão .8s) | Entrada escalonada: 70ms entre itens, começando em 250ms |
| `settle` | 1.6s | Capa assentando ao carregar |
| `twinkle` | .9s | Estrela ✦ girando ao carregar e ao passar o ponteiro no título |

Curva: `cubic-bezier(.2, .7, .2, 1)`. Com `prefers-reduced-motion: reduce`, todas as animações e transições são desligadas.

## Outras cores e arquivos

| Uso | Cor | Onde |
|---|---|---|
| Favicon | #C2025E + #E4E2DD | `favicon.png` (com fundo) |
| Imagem de compartilhamento | tons de rosa + branco | `og-image.png` (1200×630) |
| Cor do navegador (`theme-color`) | #121118 | Barra do navegador em celulares |

Capas por dispositivo: `images/cover-mobile.png`, `images/cover-tablet.png` e `images/cover-desktop.png`.
