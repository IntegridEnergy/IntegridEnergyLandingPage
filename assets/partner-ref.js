// Referral IDs are attribution hints, not authentication or payment approval.
(() => {
  const raw = new URLSearchParams(window.location.search).get('ref');
  if (!raw || !/^[A-Za-z0-9_-]{1,64}$/.test(raw)) return;
  const code = raw;
  for (const field of document.querySelectorAll('input[name="referral_partner_id"]')) {
    if (!field.value) field.value = code;
  }
  for (const link of document.querySelectorAll('a[hreflang]')) {
    const target = new URL(link.href, window.location.origin);
    if (target.origin !== window.location.origin) continue;
    target.searchParams.set('ref', code);
    link.href = target.pathname + target.search + target.hash;
  }
})();
