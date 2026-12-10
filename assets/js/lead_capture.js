/**
 * Expedite Informatics - Universal Enterprise Lead Capture & Architecture Intake Engine
 * Enables zero-friction, compliance-assured B2B lead generation across all pages,
 * calculators, living reports, and service pillars.
 */

(function () {
  'use strict';

  function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, function (c) {
      switch (c) {
        case '&': return '&amp;';
        case '<': return '&lt;';
        case '>': return '&gt;';
        case '"': return '&quot;';
        case "'": return '&#39;';
        default: return c;
      }
    });
  }

  function generateTicketId() {
    const num = Math.floor(10000 + Math.random() * 90000);
    return 'EXP-ARCH-' + num;
  }

  function getPageContext() {
    const path = window.location.pathname;
    const title = document.title || '';
    return {
      path: path,
      title: title,
      timestamp: new Date().toISOString()
    };
  }

  window.openLeadModal = function (contextParam) {
    // Clean existing modal
    const existing = document.getElementById('lead-modal-overlay');
    if (existing) existing.remove();

    let defaultDomain = 'cloud';
    let contextNotes = '';
    let attachedEstimateLabel = '';
    let explicitRegion = '';
    let explicitUrgency = '';

    const CAT = (typeof window !== 'undefined' && window.EXPEDITE_CATALOG) ? window.EXPEDITE_CATALOG : {};
    const SITE = CAT.site || {};
    const SITE_CONTACT = SITE.contact || {};
    const SITE_SLAS = SITE.slas || {};
    const CATALOG_SERVICES = Array.isArray(CAT.services) && CAT.services.length ? CAT.services : [
      { slug: 'cloud', title: 'Deterministic Cloud & Platform Engineering' },
      { slug: 'security', title: 'Cybersecurity & Zero-Trust Hardening' },
      { slug: 'data-engineering', title: 'Strategic Data Architectures & Lakehouses' },
      { slug: 'ai-agents', title: 'Enterprise AI & Sovereign Agentic Systems' },
      { slug: 'devops-sre', title: 'DevOps & Production SRE (K8s / GitOps)' }
    ];

    const VALID_PRACTICES = CATALOG_SERVICES.map(s => s.slug).concat(['finops', 'other']);

    function mapServiceToDomain(val) {
      if (!val) return '';
      const s = String(val).toLowerCase().trim();
      if (s === 'cybersecurity') return 'security';
      if (VALID_PRACTICES.indexOf(s) !== -1) return s;
      if (s.includes('finops') || s.includes('cost')) return 'finops';
      if (s.includes('sec') || s.includes('cyber') || s.includes('compliance')) return 'security';
      if (s.includes('data') || s.includes('lake')) return 'data-engineering';
      if (s.includes('api') || s.includes('integration')) return 'api-integration';
      if (s.includes('ai') || s.includes('rag') || s.includes('agent')) return 'ai-agents';
      if (s.includes('legacy') || s.includes('migrat')) return 'legacy-modernization';
      if (s.includes('devops') || s.includes('sre')) return 'devops-sre';
      if (s.includes('hosting')) return 'managed-hosting';
      if (s.includes('infra')) return 'managed-infrastructure';
      if (s.includes('platform') || s.includes('idp')) return 'platform-engineering';
      if (s.includes('quality') || s.includes('qa')) return 'quality-engineering';
      if (s.includes('iot') || s.includes('edge')) return 'edge-iot';
      if (s.includes('growth') || s.includes('cwv')) return 'growth-engineering';
      if (s.includes('startup') || s.includes('mvp')) return 'startup-engineering';
      if (s.includes('specialized') || s.includes('app')) return 'specialized-apps';
      if (s.includes('digital')) return 'digital-transformation';
      if (s.includes('cloud')) return 'cloud';
      return 'other';
    }

    function mapOfficeToRegion(val) {
      if (!val) return '';
      const v = String(val).toLowerCase().trim();
      if (v === 'us-et' || v === 'us-pt' || v === 'uk-gmt' || v === 'eu-cet' || v === 'sg-apac' || v === 'in-ist' || v === 'gcc' || v === 'other') return v;
      if (v === 'uk-eu') return 'uk-gmt';
      if (v === 'in-apac') return 'in-ist';
      if (v === 'italy' || v === 'germany-dach' || v === 'eu' || v.includes('dach') || v.includes('europe')) return 'eu-cet';
      if (v === 'uk' || v === 'gb' || v.includes('london') || v.includes('britain')) return 'uk-gmt';
      if (v === 'singapore-apac' || v === 'sg' || v.includes('singapore')) return 'sg-apac';
      if (v.includes('us-west') || v.includes('pt')) return 'us-pt';
      if (v === 'united-states' || v === 'us' || v.includes('americas') || v.includes('canada') || v.includes('et')) return 'us-et';
      if (v === 'uae-gcc' || v === 'gcc' || v.includes('dubai') || v.includes('uae') || v.includes('middle')) return 'gcc';
      if (v === 'in' || v.includes('pune') || v.includes('mumbai') || v.includes('hinjawadi') || v.includes('kharadi') || v.includes('magarpatta') || v.includes('baner') || v.includes('pcmc') || v.includes('navi') || v.includes('delhi') || v.includes('bengaluru') || v.includes('hyderabad') || v.includes('chennai') || v.includes('ahmedabad') || v.includes('gift-city') || v.includes('kochi') || v.includes('jaipur') || v.includes('india')) return 'in-ist';
      return '';
    }

    const GENERIC_TRIGGERS = ['header-nav', 'mobile-drawer', 'footer-procurement', 'home-hero', 'solution-finder'];
    const isGenericString = (typeof contextParam === 'string') && GENERIC_TRIGGERS.indexOf(contextParam) !== -1;

    if (typeof contextParam === 'string') {
      const mapped = mapServiceToDomain(contextParam);
      if (mapped && !isGenericString) defaultDomain = mapped;
      if (!isGenericString) contextNotes = 'Source: ' + contextParam;
    } else if (typeof contextParam === 'object' && contextParam !== null) {
      const mapped = mapServiceToDomain(contextParam.domain || contextParam.serviceSlug || '');
      if (mapped) defaultDomain = mapped;
      if (contextParam.summary) contextNotes = contextParam.summary;
      if (contextParam.estimateLabel) attachedEstimateLabel = contextParam.estimateLabel;
      if (contextParam.region || contextParam.office) explicitRegion = mapOfficeToRegion(contextParam.region || contextParam.office);
      if (contextParam.urgency) explicitUrgency = String(contextParam.urgency);
    }

    if (window.expediteActiveEstimate && (!contextNotes || isGenericString)) {
      const active = window.expediteActiveEstimate;
      const mapped = mapServiceToDomain(active.domain || active.serviceSlug || '');
      if (mapped) defaultDomain = mapped;
      if (active.summary) contextNotes = active.summary;
      if (active.label || active.estimateLabel) attachedEstimateLabel = active.label || active.estimateLabel;
      if (!explicitRegion && (active.region || active.office)) explicitRegion = mapOfficeToRegion(active.region || active.office);
      if (!explicitUrgency && active.urgency) explicitUrgency = String(active.urgency);
    }

    try {
      const urlParams = new URLSearchParams(window.location.search || '');
      const uSrv = (urlParams.get('service') || '').toLowerCase();
      const uInd = (urlParams.get('industry') || '').toLowerCase();
      const uOff = (urlParams.get('office') || urlParams.get('location') || '').toLowerCase();
      if (uSrv) {
        const urlMapped = mapServiceToDomain(uSrv);
        if (urlMapped) defaultDomain = urlMapped;
      }
      if (!explicitRegion && uOff) {
        explicitRegion = mapOfficeToRegion(uOff);
      }
      if (!contextNotes && (uSrv || uInd || uOff)) {
        const parts = [];
        if (uSrv) parts.push('Service: ' + uSrv);
        if (uInd) parts.push('Industry: ' + uInd);
        if (uOff) parts.push('Location Hub: ' + uOff.toUpperCase());
        contextNotes = parts.join(' | ');
      }
    } catch (e) { }

    // Explicit wizard/URL region overrides canonical EXPEDITE_GEO location posture
    const REG_POLICIES = SITE.regional_policies || {};
    const geoRegionCode = ((window.EXPEDITE_GEO && window.EXPEDITE_GEO.region) ||
      document.documentElement.getAttribute('data-geo-region') || 'IN').toUpperCase();
    const normalizedGeoKey = REG_POLICIES[geoRegionCode] ? geoRegionCode : (geoRegionCode === 'GLOBAL' ? 'US' : 'IN');
    const activeRegPolicy = REG_POLICIES[normalizedGeoKey] || REG_POLICIES.IN || {};

    let defaultRegion = explicitRegion || activeRegPolicy.lead_region || 'in-ist';
    if (!explicitRegion) {
      try {
        const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').toLowerCase();
        if (normalizedGeoKey === 'US' && (tz.includes('los_angeles') || tz.includes('denver') || tz.includes('vancouver') || tz.includes('phoenix'))) {
          defaultRegion = 'us-pt';
        }
      } catch (e) { }
    }
    const phonePlaceholder = activeRegPolicy.phone_placeholder || '+91 / +1 (Direct phone)';
    const regWorkBanner = activeRegPolicy.work_culture_badge
      ? `${activeRegPolicy.work_culture_badge} &bull; ${activeRegPolicy.overlap_window || ''}`
      : `${SITE_SLAS.advisory_turnaround || '&lt; 4-Business-Hour Advisory'}`;
    const defaultUrgency = explicitUrgency || 'immediate';

    const practiceOptionsHtml = CATALOG_SERVICES.map(s =>
      `<option value="${s.slug}" ${defaultDomain === s.slug ? 'selected' : ''}>${s.title}</option>`
    ).join('') +
      `<option value="finops" ${defaultDomain === 'finops' ? 'selected' : ''}>FinOps Cloud Spend Optimization</option>` +
      `<option value="other" ${defaultDomain === 'other' ? 'selected' : ''}>Multi-Domain Enterprise Transformation</option>`;

    const modal = document.createElement('div');
    modal.className = 'privacy-modal-overlay';
    modal.id = 'lead-modal-overlay';
    modal.innerHTML = `
      <div class="privacy-modal-card modal-card-scrollable">
        <button type="button" id="lead-close-x" class="modal-close-btn" aria-label="Close modal">&times;</button>
        
        <div class="modal-meta-label">
          Preliminary MNDA Ready &bull; ${regWorkBanner}
        </div>
        <h3 class="text-gradient-cyan modal-title">Schedule Principal Architect Consultation</h3>
        <p class="modal-desc">
          Submit your high-level architecture scope or engineering bottleneck. Non-binding advisory conducted strictly within Client VPC best-practice boundaries under corporate entity liability.
        </p>
        ${attachedEstimateLabel ? `<div class="modal-estimate-banner"><strong>Attached Scope Model:</strong> <span>${escapeHtml(attachedEstimateLabel)}</span></div>` : ''}

        <form id="lead-capture-form">
          <div class="modal-form-grid">
            <div>
              <label for="lead-name" class="modal-label">Full Name *</label>
              <input type="text" id="lead-name" placeholder="e.g. Sheetal S / John Smith" required class="modal-control">
            </div>
            <div>
              <label for="lead-email" class="modal-label">Corporate Work Email *</label>
              <input type="email" id="lead-email" placeholder="name@enterprise.com" required class="modal-control">
            </div>
          </div>

          <div class="modal-form-grid">
            <div>
              <label for="lead-company" class="modal-label">Company / Enterprise *</label>
              <input type="text" id="lead-company" placeholder="e.g. Acme Fintech / HealthCare Global" required class="modal-control">
            </div>
            <div>
              <label for="lead-phone" class="modal-label">Phone / WhatsApp (Optional)</label>
              <input type="tel" id="lead-phone" placeholder="${phonePlaceholder}" class="modal-control">
            </div>
          </div>

          <div class="modal-form-grid">
            <div>
              <label for="lead-practice" class="modal-label">Architecture Practice Focus *</label>
              <select id="lead-practice" class="modal-control">
                ${practiceOptionsHtml}
              </select>
            </div>
            <div>
              <label for="lead-urgency" class="modal-label">Engagement Urgency</label>
              <select id="lead-urgency" class="modal-control">
                <option value="immediate" ${defaultUrgency === 'immediate' ? 'selected' : ''}>Immediate Technical Triage (&lt; 14 Days)</option>
                <option value="quarter" ${defaultUrgency === 'quarter' ? 'selected' : ''}>Q3/Q4 Strategic Roadmap (1–3 Months)</option>
                <option value="rfp" ${defaultUrgency === 'rfp' ? 'selected' : ''}>Formal RFP / Scope Evaluation</option>
              </select>
            </div>
          </div>

          <div class="modal-form-grid">
            <div>
              <label for="lead-region" class="modal-label">Target Country / Timezone Region *</label>
              <select id="lead-region" class="modal-control">
                <option value="us-et" ${defaultRegion === 'us-et' ? 'selected' : ''}>United States &amp; Canada (Eastern ET)</option>
                <option value="us-pt" ${defaultRegion === 'us-pt' ? 'selected' : ''}>United States &amp; Canada (Pacific PT)</option>
                <option value="uk-gmt" ${defaultRegion === 'uk-gmt' ? 'selected' : ''}>United Kingdom (London GMT / BST)</option>
                <option value="eu-cet" ${defaultRegion === 'eu-cet' ? 'selected' : ''}>European Union &amp; DACH (Milan / Frankfurt CET)</option>
                <option value="sg-apac" ${defaultRegion === 'sg-apac' ? 'selected' : ''}>Singapore &amp; APAC (SGT)</option>
                <option value="gcc" ${defaultRegion === 'gcc' ? 'selected' : ''}>UAE &amp; Middle East GCC (GST / AST)</option>
                <option value="in-ist" ${defaultRegion === 'in-ist' ? 'selected' : ''}>India Domestic (All Cities &bull; IST)</option>
                <option value="other">Other Global Country / Timezone</option>
              </select>
            </div>
            <div>
              <label for="lead-format" class="modal-label">Consultation Format</label>
              <select id="lead-format" class="modal-control">
                <option value="video" selected>Calendar Video Briefing (Google Meet / Zoom)</option>
                <option value="email">Asynchronous Architecture Memo (Email)</option>
                <option value="whatsapp">Fast-Track WhatsApp Discussion</option>
              </select>
            </div>
          </div>

          <div class="mb-md">
            <label for="lead-notes" class="modal-label">Primary Architecture Challenge / Context</label>
            <textarea id="lead-notes" rows="3" placeholder="Briefly describe your current stack (e.g. AWS/Azure, Kubernetes, PostgreSQL) or target goals..." class="modal-control">${escapeHtml(contextNotes)}</textarea>
          </div>

          <div class="modal-guarantee-box">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-purple)" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            <span><strong>Mutual NDA &amp; Confidentiality:</strong> Initiated via bilateral countersignature Mutual NDA. Your contact details remain confidential and are never shared or sold.</span>
          </div>

          <div class="d-flex justify-between align-center flex-wrap gap-md">
            <button type="button" id="lead-open-nda-btn" class="btn btn-pill-outline text-sm">
              Generate Mutual NDA First
            </button>
            <div class="d-flex gap-sm">
              <button type="button" id="lead-cancel-btn" class="btn btn-pill-outline text-sm">Cancel</button>
              <button type="submit" id="lead-submit-btn" class="btn btn-primary text-sm">
                Dispatch Consultation Request &rarr;
              </button>
            </div>
          </div>
        </form>
      </div>
    `;

    document.body.appendChild(modal);

    const closeBtn = document.getElementById('lead-close-x');
    const cancelBtn = document.getElementById('lead-cancel-btn');
    const openNdaBtn = document.getElementById('lead-open-nda-btn');
    const form = document.getElementById('lead-capture-form');
    const nameInput = document.getElementById('lead-name');

    if (nameInput) nameInput.focus();

    function closeModal() {
      modal.remove();
    }

    closeBtn.onclick = closeModal;
    cancelBtn.onclick = closeModal;

    openNdaBtn.onclick = function () {
      closeModal();
      if (typeof window.openNDAModal === 'function') {
        window.openNDAModal();
      }
    };

    form.onsubmit = async function (e) {
      e.preventDefault();

      const submitBtn = document.getElementById('lead-submit-btn');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerText = 'Preparing Brief...';
      }

      const name = document.getElementById('lead-name').value.trim();
      const email = document.getElementById('lead-email').value.trim();
      const company = document.getElementById('lead-company').value.trim();
      const phone = document.getElementById('lead-phone').value.trim();
      const practice = document.getElementById('lead-practice').value;
      const urgency = document.getElementById('lead-urgency').value;
      const regionEl = document.getElementById('lead-region');
      const formatEl = document.getElementById('lead-format');
      const region = regionEl ? regionEl.value : 'global';
      const format = formatEl ? formatEl.value : 'video';
      const notes = document.getElementById('lead-notes').value.trim();

      const ticketId = generateTicketId();
      const context = getPageContext();

      const leadRecord = {
        ticketId: ticketId,
        name: name,
        email: email,
        company: company,
        phone: phone,
        practice: practice,
        urgency: urgency,
        region: region,
        format: format,
        notes: notes,
        context: context
      };

      try {
        const stored = JSON.parse(localStorage.getItem('expedite_leads') || '[]');
        stored.push(leadRecord);
        localStorage.setItem('expedite_leads', JSON.stringify(stored));
      } catch (err) {
        console.warn('Storage warning:', err);
      }

      // Option A: Optional verified static webhook relay (only invoked when EXPEDITE_FORM_ENDPOINT or site_config.contact.form_endpoint is explicitly set)
      const targetEmail = SITE_CONTACT.email || 'contact@expediteinformatics.com';
      const targetWa = SITE_CONTACT.whatsapp_url || 'https://wa.me/917276122228';
      const configuredEndpoint = (typeof window.EXPEDITE_FORM_ENDPOINT === 'string' && window.EXPEDITE_FORM_ENDPOINT.trim())
        || (typeof SITE_CONTACT.form_endpoint === 'string' && SITE_CONTACT.form_endpoint.trim())
        || '';
      let webhookDelivered = false;
      if (configuredEndpoint) {
        try {
          const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
          const timer = controller ? setTimeout(() => controller.abort(), 3500) : null;
          const res = await fetch(configuredEndpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify({
              _subject: `[${ticketId}] Architecture Briefing Request — ${company} (${practice})`,
              _replyto: email,
              ticketId: ticketId,
              name: name,
              email: email,
              company: company,
              phone: phone || 'Not provided',
              practice: practice,
              urgency: urgency,
              region: region,
              preferredFormat: format,
              scopeAndEstimate: notes || 'Standard architecture consultation',
              sourcePage: context.path
            }),
            signal: controller ? controller.signal : undefined
          });
          if (timer) clearTimeout(timer);
          if (res && res.ok) {
            webhookDelivered = true;
          }
        } catch (netErr) {
          webhookDelivered = false;
        }
      }

      // Option B: Pure client-side zero-tracking fallback & direct channels (mailto + WhatsApp + Clipboard)
      const briefText =
        `EXPEDITE INFORMATICS — ARCHITECTURE INTAKE BRIEF (${ticketId})\n` +
        `Name: ${name}\n` +
        `Work Email: ${email}\n` +
        `Organization: ${company}\n` +
        `Phone / WhatsApp: ${phone || 'N/A'}\n` +
        `Practice Focus: ${practice}\n` +
        `Urgency: ${urgency} | Region: ${region} | Format: ${format}\n` +
        `Source URL: ${context.path}\n` +
        `Scope & Estimate Notes:\n${notes || 'General architecture consultation'}`;

      const mailtoSubject = encodeURIComponent(`[${ticketId}] Architecture Briefing Request - ${company}`);
      const mailtoBody = encodeURIComponent(briefText);
      const mailtoHref = `mailto:${targetEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;
      const waHref = `${targetWa}?text=${encodeURIComponent(briefText)}`;

      const safeCompany = escapeHtml(company);
      const safeName = escapeHtml(name);
      const safeTargetEmail = escapeHtml(targetEmail);
      const safeTicketId = escapeHtml(ticketId);
      const statusBadge = webhookDelivered ? 'DISPATCHED TO ARCHITECTURE DESK' : 'BRIEF COMPILED — SELECT DELIVERY CHANNEL';
      const deliverySummary = webhookDelivered
        ? `Your scoping brief for <strong>${safeCompany}</strong> has been transmitted to <strong>${safeTargetEmail}</strong> and archived locally. Expect an engineer review within <strong>&lt; 4 business hours</strong> (maximum 1 business day outside overlapping timezone coverage).`
        : `Your architecture brief for <strong>${safeCompany}</strong> is compiled and saved locally. Send it directly via <strong>Email App</strong> or <strong>WhatsApp</strong> below to initiate your <strong>&lt; 4-business-hour</strong> review.`;

      // Render instant confirmation receipt in modal
      const card = modal.querySelector('.privacy-modal-card');
      card.innerHTML = `
        <div class="text-center py-sm">
          <div class="modal-success-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span class="pill-badge pill-badge-emerald text-xs font-mono mb-xs d-inline-block">${statusBadge}</span>
          <h3 class="text-gradient-purple text-xl my-xs">Architecture Intake Ready</h3>
          <div class="font-mono text-base text-cyan font-bold mb-md">
            Ticket Reference: ${safeTicketId}
          </div>
          <p class="text-base text-body max-w-md mx-auto mb-lg line-normal">
            Thank you, <strong>${safeName}</strong>. ${deliverySummary}
          </p>

          <div class="modal-sla-box">
            <div class="text-sm text-heading font-bold mb-xxs">Advisory Response SLA:</div>
            <div class="text-sm text-muted line-normal">
              Direct Principal Architect triage within <strong>&lt; 4 business hours</strong> during active US/EU/APAC overlap (next business day fallback). Need NDA first? Compile below.
            </div>
          </div>

          <div class="d-flex justify-center gap-sm flex-wrap">
            <a href="${waHref}" target="_blank" rel="noopener" class="btn btn-primary d-flex align-center gap-xs text-sm no-underline">
              <svg width="18" height="18"><use href="#icon-whatsapp"/></svg>
              <span>Send via WhatsApp</span>
            </a>
            <a href="${mailtoHref}" class="btn btn-pill-solid text-sm no-underline d-inline-flex align-center">
              Send via Email App &rarr;
            </a>
            <button type="button" id="lead-copy-brief-btn" class="btn btn-pill-outline text-sm">
              Copy Brief
            </button>
            <button type="button" data-action="open-nda" class="btn btn-pill-outline text-sm">
              Generate Mutual NDA (PDF)
            </button>
            <button type="button" id="lead-done-btn" class="btn btn-pill-outline text-sm">
              Close
            </button>
          </div>
        </div>
      `;

      const copyBriefBtn = document.getElementById('lead-copy-brief-btn');
      if (copyBriefBtn && navigator.clipboard) {
        copyBriefBtn.onclick = function () {
          navigator.clipboard.writeText(briefText).then(() => {
            copyBriefBtn.innerText = 'Copied!';
          });
        };
      }

      document.getElementById('lead-done-btn').onclick = closeModal;
    };
  };
})();
