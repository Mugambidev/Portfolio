const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
const button = form.querySelector('button');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  button.disabled = true;
  status.textContent = 'Sending…';

  try {
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.success) throw new Error(result.message);
    form.reset();
    status.textContent = 'Message sent. Thank you, I’ll reply by email.';
  } catch (error) {
    // fetch reports network failures as a TypeError with a browser-specific message
    const reason = error instanceof TypeError || !error.message ? 'Your message could not be sent' : error.message;
    status.textContent = `${reason}. You can email me at kinotimoe@gmail.com instead.`;
  } finally {
    button.disabled = false;
  }
});
