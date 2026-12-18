/**
 * Expedite Informatics - Zero-Telemetry Regional Data Privacy Notice Engine
 * Stores privacy choice strictly client-side with zero external beacons or tracking calls.
 */

(function () {
  'use strict';

  const PRIVACY_KEY = 'expedite_privacy_consent';

  function getRegionalPrivacyCopy() {
    try {
      const cat = (typeof window !== 'undefined' && window.EXPEDITE_CATALOG) ? window.EXPEDITE_CATALOG : {};
      const policies = (cat.site && cat.site.regional_policies) || {};
      const geoReg = ((typeof window !== 'undefined' && window.EXPEDITE_GEO && window.EXPEDITE_GEO.region) ||
        document.documentElement.getAttribute('data-geo-region') || 'IN').toUpperCase();
      const key = policies[geoReg] ? geoReg : (geoReg === 'GLOBAL' ? 'US' : 'IN');
      const policy = policies[key] || policies.IN || {};
      return {
        title: policy.privacy_title || 'Privacy & Zero-Telemetry Work-Culture Notice',
        body: policy.privacy_body || 'Expedite Informatics respects your privacy. Preferences stay strictly in your browser with zero third-party ad trackers or external telemetry calls.'
      };
    } catch (e) {
      return {
        title: 'Privacy & Zero-Telemetry Notice',
        body: 'Preferences stay strictly in your browser with zero third-party tracking or external telemetry calls.'
      };
    }
  }

  function renderConsentModal() {
    try {
      const consent = localStorage.getItem(PRIVACY_KEY);
      if (consent) return;
    } catch (e) {}

    const copy = getRegionalPrivacyCopy();
    const banner = document.createElement('div');
    banner.className = 'privacy-consent-bar';
    banner.id = 'privacy-consent-modal';
    banner.innerHTML = `
      <div class="privacy-consent-inner">
        <h4 class="m-0 mb-xs text-lg text-heading">${copy.title}</h4>
        <p class="text-sm text-muted m-0 mb-md line-normal">${copy.body}</p>
        <div class="d-flex gap-sm justify-end">
          <button type="button" id="privacy-decline-btn" class="btn btn-pill-outline p-xs font-bold text-xs">Essential Only</button>
          <button type="button" id="privacy-accept-btn" class="btn btn-pill-solid p-xs font-bold text-xs">Acknowledge</button>
        </div>
      </div>
    `;

    document.body.appendChild(banner);

    const acceptBtn = document.getElementById('privacy-accept-btn');
    const declineBtn = document.getElementById('privacy-decline-btn');
    if (acceptBtn) {
      acceptBtn.addEventListener('click', function () {
        try { localStorage.setItem(PRIVACY_KEY, 'accepted'); } catch (e) {}
        banner.remove();
      });
    }
    if (declineBtn) {
      declineBtn.addEventListener('click', function () {
        try { localStorage.setItem(PRIVACY_KEY, 'essential'); } catch (e) {}
        banner.remove();
      });
    }
  }

  if (typeof window !== 'undefined' && window.requestIdleCallback) {
    window.requestIdleCallback(renderConsentModal);
  } else {
    setTimeout(renderConsentModal, 2000);
  }
})();
