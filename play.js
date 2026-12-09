// "Jogar agora" opens a dialog with every place the game runs. Without JavaScript the
// button is a plain link to the game's own site.
const PLACES = [
  {
    href: 'https://rageroom.conatus-studio.com.br/',
    name: 'Site oficial',
    note: 'Em português, direto no navegador. O progresso fica no seu aparelho.',
    badge: '<img src="assets/sala-da-raiva-icone.svg" width="42" height="42" alt="" />',
    main: true,
  },
  {
    href: 'https://www.crazygames.com/br/game/rage-room-krl',
    name: 'CrazyGames',
    note: 'Como Rage Room, no portal de jogos. Salva na sua conta CrazyGames.',
    badge: '<span class="play-badge" style="background:#6842ff;color:#fff">CG</span>',
  },
  {
    href: 'https://playgama.com/game/nv6a6jw6w5kpnf',
    name: 'Playgama',
    note: 'Como Rage Room, no portal Playgama. Salva no próprio portal.',
    badge: '<span class="play-badge" style="background:#9747ff;color:#fff">PG</span>',
  },
];

const triggers = document.querySelectorAll('[data-play]');
if (triggers.length && typeof HTMLDialogElement === 'function') {
  const dialog = document.createElement('dialog');
  dialog.className = 'play-dialog';
  dialog.setAttribute('aria-labelledby', 'play-title');
  dialog.innerHTML = `
    <div class="play-head">
      <div>
        <h2 id="play-title">Onde você quer jogar?</h2>
        <p>A Sala da Raiva é grátis nos três. Escolha um.</p>
      </div>
      <button type="button" class="play-close" aria-label="Fechar">&times;</button>
    </div>
    <ul class="play-options">
      ${PLACES.map(
        (p) => `
        <li>
          <a class="play-option${p.main ? ' main' : ''}" href="${p.href}">
            ${p.badge}
            <div><strong>${p.name}</strong><span>${p.note}</span></div>
            <b class="go" aria-hidden="true">&rarr;</b>
          </a>
        </li>`
      ).join('')}
    </ul>`;
  document.body.appendChild(dialog);

  dialog.querySelector('.play-close').addEventListener('click', () => dialog.close());
  // A click on the dimmed area outside the box closes it.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  triggers.forEach((trigger) =>
    trigger.addEventListener('click', (event) => {
      // Ctrl/Cmd/middle click keeps opening the site in a new tab.
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      dialog.showModal();
    })
  );
}
