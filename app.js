const form = document.querySelector('#signup');
const emailInput = document.querySelector('#email');
const message = document.querySelector('#form-status');
const testButton = document.querySelector('#fill');
const acceptedEmails = new Set();
const isTestDomain = (domain) => domain === 'example.com' || domain.endsWith('.test');

function showMessage(text, kind) {
  message.hidden = false;
  message.textContent = text;
  message.dataset.kind = kind;
  emailInput.setAttribute('aria-invalid', String(kind === 'error'));
}

testButton.addEventListener('click', () => {
  emailInput.value = 'coffee@example.com';
  emailInput.removeAttribute('aria-invalid');
  message.hidden = true;
  emailInput.focus();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = emailInput.value.trim().toLowerCase();
  const domain = email.split('@').at(-1);
  if (!email || !emailInput.validity.valid || !email.includes('@')) {
    showMessage('Enter a valid example email address.', 'error');
    emailInput.focus();
    return;
  }
  if (!isTestDomain(domain)) {
    showMessage('This demo accepts only example.com or .test addresses.', 'error');
    emailInput.focus();
    return;
  }
  if (acceptedEmails.has(email)) {
    showMessage('That test address is already on the demo list.', 'ok');
  } else {
    acceptedEmails.add(email);
    form.dispatchEvent(new CustomEvent('waitlist_signup', { detail: { mode: 'demo' }, bubbles: true }));
    showMessage('Test signup accepted. No email was sent.', 'ok');
  }
  message.focus();
});
