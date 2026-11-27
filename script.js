/* mmand. — animações simples. Não lê nem grava nenhum dado do visitante. */
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  // 1. Entrada escalonada: cada item .reveal recebe seu índice (--i) usado no atraso do CSS.
  document.querySelectorAll('.reveal').forEach((el, i) => el.style.setProperty('--i', i));

  // 2. A estrela ✦ do título gira ao carregar e quando o ponteiro passa pelo título.
  const title = document.querySelector('.title');
  const star = title && title.querySelector('.spark');
  const twinkle = () => {
    if (!star || reduce.matches) return;
    star.classList.remove('twinkle');
    void star.getBoundingClientRect(); // reinicia a animação
    star.classList.add('twinkle');
  };
  setTimeout(twinkle, 800);
  if (title) title.addEventListener('pointerenter', twinkle);

  // 3. Brilho suave que acompanha o ponteiro nos links e no botão (só em telas com mouse).
  if (matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.link, .cta').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        if (reduce.matches) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
  }
})();
