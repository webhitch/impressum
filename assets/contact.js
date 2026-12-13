(() => {
  const form = document.querySelector('.contact-form form');
  const email = form.elements.Email;
  const message = form.elements.Nachricht;
  const send = form.querySelector('button');
  let resetTimer;

  email.addEventListener('invalid', () => {
    email.setCustomValidity(email.validity.valueMissing
      ? 'Bitte gib deine E-Mail-Adresse ein.'
      : 'Bitte gib eine gültige E-Mail-Adresse ein.');
  });
  email.addEventListener('input', () => email.setCustomValidity(''));

  function checkMessage() {
    message.setCustomValidity(message.value.trim() ? '' : 'Bitte gib eine Nachricht ein.');
  }
  message.addEventListener('input', checkMessage);
  message.addEventListener('invalid', checkMessage);

  function unlock() {
    clearTimeout(resetTimer);
    send.disabled = false;
  }

  form.addEventListener('submit', event => {
    if (send.disabled) {
      event.preventDefault();
      return;
    }
    checkMessage();
    if (!message.reportValidity()) {
      event.preventDefault();
      return;
    }
    // Der Browser sendet das Formular und zeigt die Antwort von Apps Script an.
    send.disabled = true;
    resetTimer = setTimeout(unlock, 30000);
  });
  window.addEventListener('pageshow', unlock);
})();
