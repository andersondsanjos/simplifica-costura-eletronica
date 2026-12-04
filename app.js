document.addEventListener('DOMContentLoaded', () => {
  const today = document.querySelector('#today');
  if (today) today.textContent = new Intl.DateTimeFormat('pt-BR').format(new Date());

  const config = window.OFFER_TRACKING || {};
  if (config.metaPixelId && typeof window.fbq === 'function') {
    const viewContent = {
      content_name: config.offerName || 'Facilita Lava e Seca Inverter',
      content_category: 'Produto digital'
    };
    trackEvent('ViewContent', viewContent);
  }

  document.querySelectorAll('[data-plan]').forEach((link) => {
    const checkoutUrl = config.checkouts && config.checkouts[link.dataset.plan];
    const url = withCampaignParameters(checkoutUrl);
    if (url) link.href = url;
    link.addEventListener('click', (event) => {
      if (url && typeof window.fbq === 'function') {
        event.preventDefault();
        const checkoutEvent = {
          content_name: `${config.offerName || 'Facilita Lava e Seca Inverter'} — Plano ${link.dataset.plan}`,
          content_type: 'product',
          value: Number(link.dataset.value),
          currency: 'BRL'
        };
        trackEvent('InitiateCheckout', checkoutEvent);
        window.setTimeout(() => { window.location.assign(url); }, 180);
      }
    });
  });
});

function withCampaignParameters(checkoutUrl) {
  if (!checkoutUrl) return '';
  const current = new URLSearchParams(window.location.search);
  const allowed = ['utm_source', 'utm_campaign', 'utm_medium', 'utm_content', 'utm_term'];
  const destination = new URL(checkoutUrl);
  allowed.forEach((key) => {
    const value = current.get(key);
    if (value) destination.searchParams.set(key, value);
  });
  return destination.toString();
}

function trackingId(eventName) {
  return `${eventName.toLowerCase()}_${crypto.randomUUID?.() || `${Date.now()}_${Math.random().toString(36).slice(2)}`}`;
}

function cookie(name) {
  return document.cookie.split('; ').find((item) => item.startsWith(`${name}=`))?.split('=')[1];
}

function trackEvent(eventName, data) {
  const eventId = trackingId(eventName);
  if (typeof window.fbq === 'function') window.fbq('track', eventName, data, { eventID: eventId });

  const endpoint = window.OFFER_TRACKING?.serverEventsEndpoint;
  if (!endpoint) return;
  fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      event_name: eventName,
      event_id: eventId,
      event_source_url: window.location.href,
      custom_data: data,
      fbp: cookie('_fbp'),
      fbc: cookie('_fbc')
    }),
    keepalive: true
  }).catch(() => {});
}
