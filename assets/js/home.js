/* Home page: the brain image with its color sweep, and the short intro. */
(() => {
  'use strict';

  const { addStrings, mountArt } = window.Rika;

  addStrings({
    'home.docTitle': 'Rika cheat sheets · frontend cheat sheets, snippets, roadmap',
    'home.desc': 'Hand-drawn frontend cheat sheets, reusable JavaScript snippets and a learning roadmap you can tick off.',
    'home.kicker': 'Left brain: logic. Right brain: creativity. Frontend: both.',
    'home.lead': 'Hand-drawn frontend cheat sheets, reusable JavaScript snippets and a roadmap you can tick off.',
    'home.origin': 'Started as a noob’s survival kit. The noob leveled up, the kit kept growing.',
  });

  // after the load-time sweep you can also "color" the image with the mouse
  mountArt(document.getElementById('hero-art'), { peek: true });
})();
