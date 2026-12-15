const quote = document.querySelector('#quote-form');
const service = quote.elements.service_type;
const source = new URLSearchParams(location.search);
const requestedService = source.get('service');
const partnerCode = source.get('ref');
if (partnerCode && /^[A-Za-z0-9_-]{1,64}$/.test(partnerCode)) {
  quote.elements.referral_partner_id.value = partnerCode;
}
for (const name of ['utm_source', 'utm_medium', 'utm_campaign']) {
  const value = source.get(name);
  if (value && /^[A-Za-z0-9_. -]{1,80}$/.test(value)) quote.elements[name].value = value;
}
const matchingService = [...service.options].find((option) => option.dataset.service === requestedService);
if (matchingService) service.value = matchingService.value;

const renewal = quote.elements.contract_end_month;
const renewalField = document.querySelector('#renewal-field');
function updateRenewalField() {
  const isRenewal = ['Contract renewal', 'Commercial bill review', 'Multiple commercial locations'].includes(service.value);
  renewalField.hidden = !isRenewal;
  renewal.disabled = !isRenewal;
}
service.addEventListener('change', updateRenewalField);
updateRenewalField();

const estimate = document.querySelector('#quote-estimate');
const estimateResult = document.querySelector('#quote-savings');
const { usage, current_rate, proposed_rate } = quote.elements;
const estimateFields = [usage, current_rate, proposed_rate];

if (estimateFields.every((field) => source.has(field.name))) {
  estimate.disabled = false;
  for (const field of estimateFields) field.value = source.get(field.name);
  if (estimateFields.every((field) => field.validity.valid)) {
    estimate.hidden = false;
    const refreshEstimate = () => {
      estimateResult.textContent = estimateSavings(...estimateFields);
    };
    estimate.addEventListener('input', refreshEstimate);
    refreshEstimate();
  } else {
    estimate.disabled = true;
  }
}

const submitButton = quote.querySelector('button');
const status = document.querySelector('#form-status');

quote.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submitButton.disabled) return;

  const fields = new FormData(quote);
  fields.delete('redirect');
  const renewalMonth = renewal.disabled || !renewal.value ? '' : ` · Ends ${renewal.value}`;
  fields.set('subject', `${service.value} · ZIP ${fields.get('service_zip')}${renewalMonth}`);
  if (!estimate.disabled) {
    fields.set('calculator_estimate', estimateResult.textContent);
  }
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
      source: estimate.disabled ? 'direct' : 'calculator',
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
