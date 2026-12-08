<div align="center">

<br>

<h1> mmand. ✦ linktree! </h1>

</div>

---

### ✦ sobre

Uma página de links única, escura e responsiva: capa, bio, redes sociais e um botão rosa de contato.
Sem frameworks, sem build, sem rastreadores. Só HTML, CSS e um pouquinho de JS para as animações.

Funciona em **mobile**, **tablet** e **desktop**, respeita `prefers-reduced-motion` e tem foco visível para quem navega pelo teclado.

### ✦ visual

| | cor | hex | onde |
|---|---|---|---|
| ![](https://img.shields.io/badge/%20%20%20-121118?style=flat-square) | fundo | `#121118` | página |
| ![](https://img.shields.io/badge/%20%20%20-1f1e27?style=flat-square) | cartão | `#1f1e27` | cartão, painel, capa |
| ![](https://img.shields.io/badge/%20%20%20-26252e?style=flat-square) | superfície | `#26252e` | links |
| ![](https://img.shields.io/badge/%20%20%20-d1c4e9?style=flat-square) | lilás | `#d1c4e9` | meta e foco |
| ![](https://img.shields.io/badge/%20%20%20-b486be?style=flat-square) | acento | `#b486be` | ícones, setas e ✦ |
| ![](https://img.shields.io/badge/%20%20%20-cb327b?style=flat-square) | rosa | `#cb327b` → `#c2025e` | botão |

Títulos em **Outfit**, textos em **Figtree**. O fundo tem um gradiente quase imperceptível, do roxo escuro ao rosa do botão.

### ✦ estrutura

```
.
├── index.html      estrutura e sprite de ícones
├── style.css       cores, capas por dispositivo, responsivo
├── script.js       entrada escalonada e brilho nos links
├── favicon.png
├── CNAME           mmand.cc
└── images/
    ├── cover-mobile.png
    ├── cover-tablet.png
    └── cover-desktop.png
```

### ✦ rodando local

O favicon usa caminho absoluto (`/favicon.png`), então é melhor abrir com um servidor local em vez de clicar no arquivo:

```bash
python3 -m http.server 8000
```

Depois é só abrir `http://localhost:8000`.

### ✦ personalizar

Tudo que muda com frequência está na seção **PERSONALIZAÇÃO** do topo do `style.css`.

| variável | o que faz |
|---|---|
| `--page-bg-color` | cor de fundo da página |
| `--page-gradient` | gradiente sutil do fundo (mude o `.07` para mais ou menos intensidade) |
| `--page-bg-image` | imagem de fundo opcional |
| `--cover-image-mobile` `-tablet` `-desktop` | uma capa para cada tamanho de tela |
| `--cover-position-*` | enquadramento de cada capa |
| `--cta-text` | cor do texto do botão *Get in Touch* |

Pontos de quebra: **mobile** até 639px, **tablet** de 640px a 1023px, **desktop** a partir de 1024px.

<details>
<summary><b>adicionar um novo link</b></summary>

<br>

Copie um `<li>` da lista no `index.html` e troque três coisas: o `href`, o id do ícone (`i-…`) e o texto.

```html
<li class="reveal">
  <a class="link" href="https://exemplo.com" target="_blank" rel="noopener noreferrer">
    <svg class="icon" aria-hidden="true"><use href="#i-instagram"/></svg>
    <span class="label">Nome<span class="sr"> (abre em nova aba)</span></span>
    <svg class="icon go" aria-hidden="true"><use href="#i-arrow"/></svg>
  </a>
</li>
```

Ícones disponíveis: `i-instagram` `i-threads` `i-twitter` `i-x` `i-tumblr` `i-tiktok` `i-mail`

</details>

### ✦ no ar

O arquivo `CNAME` aponta o domínio **mmand.cc**. Qualquer hospedagem estática serve, como o GitHub Pages: basta publicar a raiz do projeto.

<br>

<div align="center">

✦

<sub>feito com carinho por <b>Akio Orestes.</b></sub>

</div>
