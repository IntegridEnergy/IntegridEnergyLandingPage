function recordEvent(event, details = {}) {
  (window.dataLayer ||= []).push({ event, ...details });
}

document.addEventListener('click', (click) => {
  const link = click.target.closest('a[data-event]');
  if (link) recordEvent(link.dataset.event, { page_path: location.pathname });
});
