const savingsCurrency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

function estimateSavings(usage, current, proposed) {
  if ([usage, current, proposed].some((field) => !field.validity.valid)) {
    return 'Enter a positive monthly usage and two valid rates.';
  }

  const monthly = usage.valueAsNumber * (current.valueAsNumber - proposed.valueAsNumber) / 100;
  const difference = Math.abs(monthly);
  if (savingsCurrency.format(difference) === '$0.00' && savingsCurrency.format(difference * 12) === '$0.00') {
    return 'The rates produce no estimated cost difference.';
  }

  const direction = monthly < 0 ? 'higher cost' : 'savings';
  return `${savingsCurrency.format(difference)} monthly / ${savingsCurrency.format(difference * 12)} annually in estimated ${direction}.`;
}

const calculator = document.querySelector('#savings-calculator');
if (calculator) {
  const result = document.querySelector('#savings-result');
  const { usage, current_rate, proposed_rate } = calculator.elements;
  const updateEstimate = () => {
    result.textContent = estimateSavings(usage, current_rate, proposed_rate);
  };

  calculator.addEventListener('input', updateEstimate);
  calculator.addEventListener('submit', () => recordEvent('calculator_quote_click'));
  updateEstimate();
}
