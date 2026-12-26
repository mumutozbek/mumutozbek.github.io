(() => {
  'use strict';
  if (location.protocol === 'file:') {
    for (const a of document.querySelectorAll('a.lang, footer a[href$="bio/"]')) {
      a.setAttribute('href', a.getAttribute('href') + 'index.html');
    }
  }
  const light = document.getElementById('light');
  light.hidden = false;
  light.addEventListener('click', () => {
    const on = light.parentNode.classList.toggle('evening');
    light.setAttribute('aria-pressed', String(on));
  });

  const mail = document.getElementById('mail');
  const houses = [...mail.querySelectorAll('[data-answer]')];
  const reply = document.getElementById('reply');
  const again = document.getElementById('again');
  houses.forEach(house => house.addEventListener('click', () => {
    if (!again.hidden) return;
    const delivered = house.dataset.answer === '1';
    reply.textContent = house.dataset.reply;
    houses.forEach(b => {
      b.classList.toggle('hit', delivered && b === house);
      b.classList.toggle('miss', !delivered && b === house);
      b.setAttribute('aria-disabled', String(delivered));
    });
    again.hidden = !delivered;
  }));
  again.addEventListener('click', () => {
    reply.textContent = '';
    again.hidden = true;
    houses.forEach(b => {
      b.classList.remove('hit', 'miss');
      b.removeAttribute('aria-disabled');
    });
    houses[0].focus({preventScroll:true});
  });
  mail.hidden = false;

  const steps = [...document.querySelectorAll('.step button')];
  for (const step of steps) {
    step.disabled = false;
    step.addEventListener('click', () => {
      steps.forEach(b => {
        b.setAttribute('aria-pressed', String(b === step));
        document.getElementById(b.getAttribute('aria-controls')).hidden = b !== step;
      });
    });
  }
})();
