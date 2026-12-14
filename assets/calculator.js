const calculator = document.querySelector('#savings-calculator');
const usage = calculator.elements.usage;
const current = calculator.elements.current_rate;
const proposed = calculator.elements.proposed_rate;
const result = document.querySelector('#savings-result');
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

function updateEstimate() {
  if (!calculator.checkValidity()) {
    result.textContent = 'Enter a positive monthly usage and two valid rates.';
    return;
  }

  const monthly = usage.valueAsNumber * (current.valueAsNumber - proposed.valueAsNumber) / 100;
  const difference = Math.abs(monthly);
  if (currency.format(difference) === '$0.00' && currency.format(difference * 12) === '$0.00') {
    result.textContent = 'The rates produce no estimated cost difference.';
    return;
  }

  const direction = monthly < 0 ? 'higher cost' : 'savings';
  result.textContent = `${currency.format(difference)} monthly / ${currency.format(difference * 12)} annually in estimated ${direction}.`;
}

calculator.addEventListener('input', updateEstimate);
calculator.addEventListener('submit', (event) => event.preventDefault());
updateEstimate();
