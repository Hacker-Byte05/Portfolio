const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    navLinks.classList.toggle('open', !isOpen);
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
      navLinks.classList.remove('open');
    });
  });
}

// Reveal sections as they enter the viewport.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// Keep the active navigation link in sync with the visible section.
const sections = document.querySelectorAll('main section[id]');
const navAnchors = document.querySelectorAll('.nav-link');
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navAnchors.forEach((anchor) => {
          anchor.classList.toggle('active', anchor.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach((section) => sectionObserver.observe(section));
}


// Copy the portfolio email address from either contact area.
const copyEmailButtons = document.querySelectorAll('[data-copy-email]');
copyEmailButtons.forEach((button) => {
  button.addEventListener('click', async () => {
    const email = button.dataset.copyEmail;
    const status = button.parentElement.querySelector('.copy-status');
    const originalLabel = button.innerHTML;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const temporaryInput = document.createElement('textarea');
        temporaryInput.value = email;
        temporaryInput.setAttribute('readonly', '');
        temporaryInput.style.position = 'absolute';
        temporaryInput.style.left = '-9999px';
        document.body.appendChild(temporaryInput);
        temporaryInput.select();
        const copied = document.execCommand('copy');
        temporaryInput.remove();
        if (!copied) throw new Error('Copy command was not successful');
      }

      button.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> Copied';
      if (status) status.textContent = 'Email copied to clipboard.';
      window.setTimeout(() => {
        button.innerHTML = originalLabel;
        if (status) status.textContent = '';
      }, 2200);
    } catch (error) {
      if (status) status.textContent = 'Copy unavailable — select the email address above.';
    }
  });
});


/* Send the message to my inbox through a Google Apps Script.
   The script only emails it to me; nothing is saved in a sheet or database. */
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbykUzVOhe39QMKIsqv_1vCRmmdaMzuL_t4f6TWWQ_JDHu5ozhSCerpsDdeNFWJrCX2ZgA/exec';

const messageForm = document.getElementById('message-form');
if (messageForm) {
  const formNote = document.getElementById('form-note');
  const submitButton = messageForm.querySelector('.message-submit');

  const showNote = (text, state) => {
    formNote.textContent = text;
    formNote.classList.toggle('is-error', state === 'error');
    formNote.classList.toggle('is-ready', state === 'ready');
  };

  messageForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!messageForm.reportValidity()) return;

    const formData = new FormData(messageForm);
    const hasEmptyField = ['name', 'email', 'message']
      .some((field) => !String(formData.get(field) || '').trim());

    if (hasEmptyField) {
      showNote('Please complete all fields before sending.', 'error');
      return;
    }

    submitButton.disabled = true;
    showNote('Sending your message…', 'ready');

    try {
      const response = await fetch(SCRIPT_URL, {
        method: 'POST',
        body: new URLSearchParams(formData)
      });
      const result = await response.json();
      if (!result.ok) throw new Error('Message was not sent');

      messageForm.reset();
      showNote('Message sent. I will reply to you by email.', 'ready');
    } catch (error) {
      showNote('Could not send. Please email me at manaspathak1977@gmail.com.', 'error');
    } finally {
      submitButton.disabled = false;
    }
  });
}
