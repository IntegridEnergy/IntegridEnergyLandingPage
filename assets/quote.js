const quote = document.querySelector('#quote-form');
const service = quote.elements.service_type;
const requestedService = new URLSearchParams(location.search).get('service');
const matchingService = [...service.options].find((option) => option.dataset.service === requestedService);
if (matchingService) service.value = matchingService.value;

const submitButton = quote.querySelector('button');
const status = document.querySelector('#form-status');

quote.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submitButton.disabled) return;

  const fields = new FormData(quote);
  fields.delete('redirect');
  submitButton.disabled = true;
  status.textContent = 'Sending your request…';

  try {
    const response = await fetch(quote.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: fields,
      signal: AbortSignal.timeout(15000),
    });
    const result = await response.json();
    if (!response.ok || result.success !== true) throw new Error('Submission failed');

    recordEvent('generate_lead', {
      method: 'website_form',
      service_type: fields.get('service_type'),
    });
    location.assign('/thank-you');
  } catch {
    status.textContent = 'We couldn’t confirm delivery. Try again or call (956) 884-5953.';
    submitButton.disabled = false;
  }
});

window.addEventListener('pageshow', (event) => {
  if (event.persisted) {
    submitButton.disabled = false;
    status.textContent = '';
  }
});
