/**
 * Expedite Informatics - Guided 3-Step Solution Finder Wizard Engine
 * Dynamically driven by window.EXPEDITE_CATALOG (compiled by build.py from data/*.json).
 */
(function () {
  'use strict';

  var CAT = (typeof window !== 'undefined' && window.EXPEDITE_CATALOG) ? window.EXPEDITE_CATALOG : {};
  var SITE = CAT.site || {};
  var SITE_IDS = SITE.identifiers || {};
  var SITE_CONTACT = SITE.contact || {};
  var SITE_SLAS = SITE.slas || {};

  var ALL_SERVICES = Array.isArray(CAT.services) && CAT.services.length ? CAT.services : [
    { slug: 'cloud', title: 'Deterministic Cloud & Platform Engineering', cluster: 'cloud-sre', timeline: '4–8 Wks', summary: 'AWS/Azure/GCP Landing Zones & FinOps autoscaling.', tool: 'finops-cost-savings-calculator', baseINR: 480000, baseUSD: 5800, baseWks: 6, squad: '1 Principal Cloud Architect + 2 Senior SREs', features: [] }
  ];

  var SERVICE_FEATURES = {};
  ALL_SERVICES.forEach(function (s) {
    SERVICE_FEATURES[s.slug] = Array.isArray(s.features) ? s.features : [];
  });

  var INDUSTRIES = Array.isArray(CAT.industries) && CAT.industries.length ? CAT.industries : [
    { slug: 'finance', label: 'Finance & FinTech', defaultCompliance: 'regulated' }
  ];

  var LOCATIONS = Array.isArray(CAT.locations) && CAT.locations.length ? CAT.locations : [
    { id: 'pune', label: 'Pune HQ (Shivane)', modalRegion: 'in-ist', geoRegion: 'IN', hasPage: true }
  ];

  var TARGET_REGIONS = Array.isArray(CAT.targetRegions) && CAT.targetRegions.length ? CAT.targetRegions : [
    { id: 'IN', label: 'India (All Metros & Hubs)', currency: 'INR', leadRegion: 'in-ist', hubSlug: 'pune' },
    { id: 'GB', label: 'United Kingdom', currency: 'GBP', leadRegion: 'uk-gmt', hubSlug: 'uk' },
    { id: 'EU', label: 'European Union (Italy / Germany / DACH)', currency: 'EUR', leadRegion: 'eu-cet', hubSlug: 'italy' },
    { id: 'US', label: 'United States', currency: 'USD', leadRegion: 'us-et', hubSlug: 'united-states' },
    { id: 'GCC', label: 'UAE & GCC', currency: 'USD', leadRegion: 'gcc', hubSlug: 'uae-gcc' },
    { id: 'SG', label: 'Singapore & APAC', currency: 'USD', leadRegion: 'sg-apac', hubSlug: 'singapore-apac' }
  ];

  var TOOL_NAMES = {};
  (CAT.tools || []).forEach(function (t) {
    TOOL_NAMES[t.slug] = t.title;
  });

  var GOALS = [
    { id: 'cloud-cost', label: 'Cut Cloud Spend & Auto-Scale', desc: 'Reduce idle AWS/Azure/GCP spend with Landing Zones & SRE coverage.', primary: 'cloud' },
    { id: 'security-audit', label: 'Zero-Trust & Compliance Readiness', desc: 'Prepare infrastructure for ISO 27001, SOC 2, HIPAA, DORA, or RBI audits.', primary: 'security' },
    { id: 'modernize-migrate', label: 'Zero-Downtime Legacy Modernization', desc: 'Decouple monoliths cleanly via Strangler Fig, Debezium CDC & canary cutovers.', primary: 'legacy-modernization' },
    { id: 'ai-data', label: 'Private-VPC AI & Real-Time Data', desc: 'Unify Kafka/Iceberg lakehouses with guardrail-enforced RAG & LangGraph agents.', primary: 'ai-agents' },
    { id: 'idp-velocity', label: 'Platform IDP & Release Velocity', desc: 'Eliminate developer bottlenecks via Backstage portals, GitOps & Playwright QA.', primary: 'platform-engineering' },
    { id: 'apps-growth', label: 'Custom Apps, Edge IoT & Web Growth', desc: 'Build offline-first web/mobile apps, K3s edge telemetry, or sub-1s Core Web Vitals.', primary: 'specialized-apps' }
  ];

  var SCALES = {
    small: { label: 'Starter Sprint / Audit', mult: 0.6, minWks: 2, maxWks: 4, squadSuffix: '' },
    medium: { label: 'Mid-Market Core', mult: 1.0, minWks: 5, maxWks: 9, squadSuffix: '' },
    large: { label: 'Enterprise Platform', mult: 1.85, minWks: 10, maxWks: 14, squadSuffix: ' + 1 QA Lead + 1 DevOps SRE' },
    hyperscale: { label: 'Sovereign Global Mesh', mult: 3.4, minWks: 16, maxWks: 24, squadSuffix: ' + Full Dedicated Pod (5+ Leads)' }
  };

  var advShort = SITE_SLAS.advisory_turnaround || '< 4 Business Hours';
  var COMPLIANCE_LEVELS = {
    standard: { label: 'Commercial Baseline (IAM & TLS)', mult: 1.0, wksAdd: 0, sla: advShort + ' • 99.9% Target' },
    soc2: { label: 'ISO 27001 & SOC 2 Readiness', mult: 1.15, wksAdd: 1, sla: advShort + ' / < 15m P1 SRE' },
    regulated: { label: 'HIPAA / EU DORA / PCI-DSS v4.0.1 / RBI', mult: 1.3, wksAdd: 2, sla: '< 15m P1 SRE • Multi-Region HA' }
  };

  var ENGAGEMENTS = {
    milestone: { label: 'Fixed Milestone SOW', mult: 1.0 },
    pod: { label: 'Dedicated Engineering Pod', mult: 0.95 },
    advisory: { label: 'Principal Architecture Advisory', mult: 0.55 }
  };

  var clusterCounts = { 'cloud-sre': 0, 'security-edge': 0, 'data-ai': 0, 'apps-growth': 0 };
  ALL_SERVICES.forEach(function (s) {
    if (clusterCounts.hasOwnProperty(s.cluster)) clusterCounts[s.cluster]++;
  });
  var CLUSTER_LABELS = {
    all: 'All ' + ALL_SERVICES.length + ' Services',
    'cloud-sre': 'Cloud & SRE (' + clusterCounts['cloud-sre'] + ')',
    'security-edge': 'Security, Edge & QA (' + clusterCounts['security-edge'] + ')',
    'data-ai': 'Data, APIs & AI (' + clusterCounts['data-ai'] + ')',
    'apps-growth': 'Apps & Growth (' + clusterCounts['apps-growth'] + ')'
  };

  var CURRENCY_RATES = (CAT.site && CAT.site.currency_rates) || {
    INR: { symbol: '₹', locale: 'en-IN', usd_mult: 84.0 },
    USD: { symbol: '$', locale: 'en-US', usd_mult: 1.0 },
    EUR: { symbol: '€', locale: 'en-IE', usd_mult: 0.92 },
    GBP: { symbol: '£', locale: 'en-GB', usd_mult: 0.79 }
  };
  var REGIONAL_POLICIES = (CAT.site && CAT.site.regional_policies) || {};

  function regionKeyForLocation(locOrRegId, fallbackRegion) {
    var raw = String(locOrRegId || '').trim();
    var upper = raw.toUpperCase();
    var matchedRegion = TARGET_REGIONS.filter(function (tr) {
      return String(tr.id || '').toUpperCase() === upper;
    })[0];
    if (matchedRegion) return matchedRegion.id;

    var s = raw.toLowerCase();
    var foundLoc = LOCATIONS.filter(function (loc) {
      return String(loc.id || '').toLowerCase() === s;
    })[0];
    if (foundLoc && foundLoc.geoRegion && REGIONAL_POLICIES[foundLoc.geoRegion]) {
      return foundLoc.geoRegion;
    }
    if (s === 'italy' || s === 'germany-dach' || s === 'eu' || s === 'dach') return 'EU';
    if (s === 'uk' || s === 'gb') return 'GB';
    if (s === 'united-states' || s === 'us' || s === 'us-et' || s === 'us-pt') return 'US';
    if (s === 'uae-gcc' || s === 'gcc') return 'GCC';
    if (s === 'singapore-apac' || s === 'sg') return 'SG';
    var fb = String(fallbackRegion || 'IN').toUpperCase();
    return REGIONAL_POLICIES[fb] ? fb : (fb === 'GLOBAL' ? 'US' : 'IN');
  }

  function resolveReferringHub(regId, referringCitySlug) {
    if (referringCitySlug) {
      var cityLoc = findByKey(LOCATIONS, 'id', referringCitySlug);
      if (cityLoc && cityLoc.id === referringCitySlug && regionKeyForLocation(cityLoc.id) === regId) {
        return cityLoc;
      }
    }
    var regObj = findByKey(TARGET_REGIONS, 'id', regId);
    var hubSlug = (regObj && regObj.hubSlug) || 'pune';
    return findByKey(LOCATIONS, 'id', hubSlug);
  }

  function detectDefaultCurrency() {
    try {
      var attr = document.documentElement.getAttribute('data-geo-currency');
      if (attr && CURRENCY_RATES[attr]) return attr;
      if (window.EXPEDITE_GEO && CURRENCY_RATES[window.EXPEDITE_GEO.currency]) {
        return window.EXPEDITE_GEO.currency;
      }
      var tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').toLowerCase();
      return (tz.indexOf('calcutta') !== -1 || tz.indexOf('kolkata') !== -1 || tz === 'ist') ? 'INR' : 'USD';
    } catch (e) {
      return 'USD';
    }
  }

  function convertAmount(inrAmt, usdAmt, curr) {
    if (curr === 'INR') return Number(inrAmt) || 0;
    var rate = CURRENCY_RATES[curr] || CURRENCY_RATES.USD;
    var usd = Number(usdAmt) || 0;
    if (curr === 'USD') return usd;
    return Math.round((usd * (rate.usd_mult || 1.0)) / 10) * 10;
  }

  function formatMoney(amt, curr) {
    var rate = CURRENCY_RATES[curr] || CURRENCY_RATES.USD;
    var sym = rate.symbol || '$';
    var loc = rate.locale || 'en-US';
    return sym + Math.round(amt).toLocaleString(loc);
  }

  function findByKey(arr, keyProp, val, fallbackIndex) {
    for (var i = 0; i < arr.length; i++) {
      if (arr[i][keyProp] === val) return arr[i];
    }
    return arr[fallbackIndex || 0];
  }

  function inferGoalFromService(srvSlug) {
    if (['cloud', 'devops-sre', 'managed-hosting', 'managed-infrastructure'].indexOf(srvSlug) !== -1) return 'cloud-cost';
    if (['security', 'digital-transformation'].indexOf(srvSlug) !== -1) return 'security-audit';
    if (['legacy-modernization'].indexOf(srvSlug) !== -1) return 'modernize-migrate';
    if (['ai-agents', 'data-engineering', 'api-integration'].indexOf(srvSlug) !== -1) return 'ai-data';
    if (['platform-engineering', 'quality-engineering'].indexOf(srvSlug) !== -1) return 'idp-velocity';
    return 'apps-growth';
  }

  function initSolutionFinder() {
    var root = document.getElementById('solution-finder-root');
    if (!root) return;

    var initialGeoRegion = regionKeyForLocation((window.EXPEDITE_GEO && window.EXPEDITE_GEO.region) || 'IN', 'IN');
    var state = {
      step: 1,
      industry: 'finance',
      goal: 'cloud-cost',
      service: 'cloud',
      scale: 'medium',
      compliance: 'soc2',
      region: initialGeoRegion,
      referringCity: '',
      engagement: 'milestone',
      currency: detectDefaultCurrency(),
      catalogFilter: 'all',
      selectedFeatures: {}
    };

    try {
      var params = new URLSearchParams(window.location.search || '');
      var uSrv = (params.get('service') || '').toLowerCase();
      var uInd = (params.get('industry') || '').toLowerCase();
      var uGoal = (params.get('goal') || '').toLowerCase();
      var uScale = (params.get('scale') || '').toLowerCase();
      var uComp = (params.get('compliance') || '').toLowerCase();
      var uReg = (params.get('region') || '').toUpperCase();
      var uLoc = (params.get('office') || params.get('location') || '').toLowerCase();
      var uStep = parseInt(params.get('step') || '1', 10);

      if (uSrv === 'cybersecurity') uSrv = 'security';
      if (uSrv && ALL_SERVICES.some(function (s) { return s.slug === uSrv; })) {
        state.service = uSrv;
        state.goal = uGoal || inferGoalFromService(uSrv);
      }
      if (uInd && INDUSTRIES.some(function (ind) { return ind.slug === uInd; })) {
        state.industry = uInd;
        if (!uComp) state.compliance = findByKey(INDUSTRIES, 'slug', uInd).defaultCompliance || 'soc2';
      }
      if (uGoal && GOALS.some(function (g) { return g.id === uGoal; })) {
        state.goal = uGoal;
        if (!uSrv) state.service = findByKey(GOALS, 'id', uGoal).primary;
      }
      if (SCALES[uScale]) state.scale = uScale;
      if (COMPLIANCE_LEVELS[uComp]) state.compliance = uComp;
      if (uReg && REGIONAL_POLICIES[uReg]) {
        state.region = uReg;
        if (typeof window.EXPEDITE_SET_GEO_LOCATION === 'function') {
          state.currency = window.EXPEDITE_SET_GEO_LOCATION(uReg);
        }
      } else if (uLoc) {
        var resolvedReg = regionKeyForLocation(uLoc, state.region);
        state.region = resolvedReg;
        if (LOCATIONS.some(function (loc) { return loc.id === uLoc; })) {
          state.referringCity = uLoc;
        }
        if (typeof window.EXPEDITE_SET_GEO_LOCATION === 'function') {
          state.currency = window.EXPEDITE_SET_GEO_LOCATION(uLoc);
        }
      }
      if (uStep >= 1 && uStep <= 3) state.step = uStep;
    } catch (e) {}

    function scrollWizardTop() {
      try {
        root.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } catch (e) {
        window.scrollTo(0, 0);
      }
    }

    function computeModel() {
      var srv = findByKey(ALL_SERVICES, 'slug', state.service);
      var ind = findByKey(INDUSTRIES, 'slug', state.industry);
      var goal = findByKey(GOALS, 'id', state.goal);
      var scale = SCALES[state.scale] || SCALES.medium;
      var compBase = COMPLIANCE_LEVELS[state.compliance] || COMPLIANCE_LEVELS.soc2;
      var regObj = findByKey(TARGET_REGIONS, 'id', state.region);
      var regKey = (regObj && regObj.id) || 'IN';
      var regPolicy = REGIONAL_POLICIES[regKey] || REGIONAL_POLICIES.IN || {};
      var loc = resolveReferringHub(regKey, state.referringCity);
      var cityNote = (state.referringCity && loc && loc.id === state.referringCity) ? ' (via ' + loc.label + ')' : '';
      var comp = {
        label: state.compliance === 'regulated' && regPolicy.regulated_label ? regPolicy.regulated_label : compBase.label,
        mult: compBase.mult,
        wksAdd: compBase.wksAdd,
        sla: (regPolicy.overlap_window ? regPolicy.overlap_window + ' / ' : '') + '< 15m P1 SRE (Active Retainers)'
      };
      var eng = ENGAGEMENTS[state.engagement] || ENGAGEMENTS.milestone;

      var serviceFeats = SERVICE_FEATURES[srv.slug] || SERVICE_FEATURES['cloud'] || [];
      var chosenKeys = state.selectedFeatures[srv.slug] || [];
      var featCost = 0;
      var featWks = 0;
      var chosenTitles = [];

      serviceFeats.forEach(function (f) {
        if (chosenKeys.indexOf(f.key) !== -1) {
          featCost += convertAmount(f.inr || 0, f.usd || 0, state.currency);
          featWks += (f.wks || 0);
          chosenTitles.push(f.title);
        }
      });

      var baseRate = convertAmount(srv.baseINR || 450000, srv.baseUSD || 5500, state.currency);
      var totalCalc = (baseRate * scale.mult * comp.mult * eng.mult) + featCost;
      var lowEst = Math.round(totalCalc * 0.9);
      var highEst = Math.round(totalCalc * 1.25);
      var rangeStr = formatMoney(lowEst, state.currency) + ' – ' + formatMoney(highEst, state.currency);

      var minW = Math.round(scale.minWks + (featWks * 0.35));
      var maxW = Math.round(scale.maxWks + comp.wksAdd + (featWks * 0.8));
      if (minW >= maxW) maxW = minW + 2;
      var durStr = minW + '–' + maxW + ' Weeks';
      var squadStr = (srv.squad || '1 Principal Architect') + scale.squadSuffix;

      var primaryTool = srv.tool || 'enterprise-quote-builder';
      var querySuffix =
        '?service=' + encodeURIComponent(srv.slug) +
        '&industry=' + encodeURIComponent(ind.slug) +
        '&scale=' + encodeURIComponent(state.scale) +
        '&compliance=' + encodeURIComponent(state.compliance) +
        '&engagement=' + encodeURIComponent(state.engagement) +
        '&region=' + encodeURIComponent(regKey) +
        '&office=' + encodeURIComponent(loc.id) +
        (chosenKeys.length ? '&features=' + encodeURIComponent(chosenKeys.join(',')) : '') +
        '&curr=' + encodeURIComponent(state.currency);

      var summaryText =
        'Solution Finder Architecture Brief:\n' +
        '• Target Country / Region: ' + regObj.label + cityNote + ' (' + (regPolicy.overlap_window || 'Synchronized Overlap') + ')\n' +
        '• Practice Focus: ' + srv.title + '\n' +
        '• Industry Sector: ' + ind.label + '\n' +
        '• Best-Practice Alignment: ' + comp.label + ' (Client-VPC Work Culture; Non-Certifying)\n' +
        '• Client-VPC Target & Invoicing: ' + (regPolicy.vpc_region || 'Client-Owned Cloud Region') + ' | ' + (regPolicy.invoicing || state.currency) + '\n' +
        '• Scale & Engagement: ' + scale.label + ' | ' + eng.label + '\n' +
        '• Selected Capabilities: ' + (chosenTitles.length ? chosenTitles.join('; ') : 'Core Standard Baseline') + '\n' +
        '• Non-Binding Estimate: ' + rangeStr + ' (' + state.currency + ') | ' + durStr + '\n' +
        '• Squad Mix: ' + squadStr;

      return {
        srv: srv,
        ind: ind,
        goal: goal,
        scale: scale,
        comp: comp,
        loc: loc,
        regObj: regObj,
        cityNote: cityNote,
        regPolicy: regPolicy,
        eng: eng,
        serviceFeats: serviceFeats,
        chosenKeys: chosenKeys,
        chosenTitles: chosenTitles,
        rangeStr: rangeStr,
        durStr: durStr,
        squadStr: squadStr,
        primaryTool: primaryTool,
        querySuffix: querySuffix,
        summaryText: summaryText
      };
    }

    function openWizardLead(model) {
      if (typeof window.openLeadModal !== 'function') return;
      window.openLeadModal({
        domain: model.srv.slug,
        serviceSlug: model.srv.slug,
        region: model.regObj.leadRegion || model.regPolicy.lead_region || model.loc.modalRegion,
        office: model.loc.id,
        urgency: state.scale === 'hyperscale' || state.scale === 'large' ? 'rfp' : 'immediate',
        estimateLabel: model.srv.title + ' • ' + model.rangeStr + ' (' + model.durStr + ')',
        summary: model.summaryText
      });
    }

    function render() {
      var model = computeModel();
      var step = state.step;

      document.querySelectorAll('.wizard-step-tab').forEach(function (tab) {
        var sNum = parseInt(tab.getAttribute('data-step'), 10);
        tab.classList.toggle('is-active', sNum === step);
        tab.classList.toggle('is-complete', sNum < step);
        tab.setAttribute('aria-selected', sNum === step ? 'true' : 'false');
      });

      for (var n = 1; n <= 3; n++) {
        var panel = document.getElementById('wizard-panel-' + n);
        if (panel) panel.hidden = (n !== step);
      }

      var goalHost = document.getElementById('wiz-goal-list');
      if (goalHost) {
        goalHost.innerHTML = GOALS.map(function (g) {
          return '<button type="button" class="wizard-goal-card' + (state.goal === g.id ? ' is-selected' : '') + '" data-wiz-goal="' + g.id + '">' +
            '<div class="wizard-goal-title">' + g.label + '</div>' +
            '<div class="wizard-goal-desc">' + g.desc + '</div>' +
            '</button>';
        }).join('');
      }

      var clusterTabs = document.getElementById('wiz-cluster-tabs');
      if (clusterTabs) {
        clusterTabs.innerHTML = Object.keys(CLUSTER_LABELS).map(function (ck) {
          return '<button type="button" class="hub-pill' + (state.catalogFilter === ck ? ' active' : '') + '" data-wiz-cluster="' + ck + '">' + CLUSTER_LABELS[ck] + '</button>';
        }).join('');
      }
      var allGrid = document.getElementById('wiz-all16-grid');
      if (allGrid) {
        var filtered = ALL_SERVICES.filter(function (s) {
          return state.catalogFilter === 'all' || s.cluster === state.catalogFilter;
        });
        allGrid.innerHTML = filtered.map(function (s) {
          var isSel = s.slug === state.service;
          return '<button type="button" class="wizard-service-tile' + (isSel ? ' is-selected' : '') + '" data-wiz-pick-service="' + s.slug + '">' +
            '<div class="d-flex flex-between align-center gap-xs mb-xs">' +
              '<span class="font-mono text-xs text-purple">' + s.timeline + '</span>' +
              (isSel ? '<span class="delta-pill-up">Selected</span>' : '<span class="text-xs text-muted">Choose</span>') +
            '</div>' +
            '<div class="text-sm font-bold text-heading mb-xxs">' + s.title + '</div>' +
            '<div class="text-xs text-muted line-normal">' + s.summary + '</div>' +
          '</button>';
        }).join('');
      }

      var indHost = document.getElementById('wiz-industry-list');
      if (indHost) {
        indHost.innerHTML = INDUSTRIES.map(function (ind) {
          return '<button type="button" class="wizard-choice-pill' + (state.industry === ind.slug ? ' is-selected' : '') + '" data-wiz-industry="' + ind.slug + '">' + ind.label + '</button>';
        }).join('');
      }

      document.querySelectorAll('[data-wiz-compliance]').forEach(function (btn) {
        btn.classList.toggle('is-selected', btn.getAttribute('data-wiz-compliance') === state.compliance);
      });
      document.querySelectorAll('[data-wiz-scale]').forEach(function (btn) {
        btn.classList.toggle('is-selected', btn.getAttribute('data-wiz-scale') === state.scale);
      });

      var locHost = document.getElementById('wiz-location-list');
      if (locHost) {
        locHost.className = 'wizard-choice-wrap';
        locHost.innerHTML = TARGET_REGIONS.map(function (reg) {
          return '<button type="button" class="wizard-choice-pill' + (state.region === reg.id ? ' is-selected' : '') + '" data-wiz-region="' + reg.id + '">' + reg.label + '</button>';
        }).join('');
      }

      document.querySelectorAll('[data-wiz-engagement]').forEach(function (btn) {
        btn.classList.toggle('is-selected', btn.getAttribute('data-wiz-engagement') === state.engagement);
      });

      var featHead = document.getElementById('wiz-features-heading');
      if (featHead) {
        featHead.innerText = 'Granular Capabilities for ' + model.srv.title + ' (' + model.chosenTitles.length + ' Selected)';
      }

      var featGrid = document.getElementById('wiz-features-grid');
      if (featGrid) {
        featGrid.innerHTML = model.serviceFeats.map(function (f) {
          var isChecked = model.chosenKeys.indexOf(f.key) !== -1;
          var addCost = formatMoney(convertAmount(f.inr || 0, f.usd || 0, state.currency), state.currency);
          return '<label class="wizard-feature-item' + (isChecked ? ' is-checked' : '') + '">' +
            '<input type="checkbox" class="wiz-feat-cb calc-checkbox" data-feat-key="' + f.key + '"' + (isChecked ? ' checked' : '') + '>' +
            '<div>' +
              '<div class="text-sm font-bold text-heading">' + f.title + '</div>' +
              '<div class="text-xs text-muted mt-xxs line-normal">' + f.desc + ' &bull; +' + addCost + ' &bull; +' + f.wks + 'w</div>' +
            '</div>' +
          '</label>';
        }).join('');
      }

      var regBtn = document.querySelector('[data-wiz-compliance="regulated"]');
      if (regBtn && model.regPolicy && model.regPolicy.regulated_label) {
        regBtn.innerText = model.regPolicy.regulated_label;
      }

      var elMap = {
        'wiz-est-cost': model.rangeStr,
        'wiz-est-duration': model.durStr,
        'wiz-est-squad': model.squadStr,
        'wiz-est-sla': model.comp.sla,
        'wiz-est-service-title': model.srv.title,
        'wiz-est-context-line': model.regObj.label + model.cityNote + ' • ' + model.ind.label + ' • ' + model.comp.label + ' • ' + model.scale.label
      };
      Object.keys(elMap).forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.innerText = elMap[id];
      });

      var deepWrap = document.getElementById('wiz-deep-calculator-link');
      if (deepWrap) {
        var toolSlug = model.primaryTool === 'enterprise-quote-builder' ? 'enterprise-quote-builder' : model.primaryTool;
        deepWrap.innerHTML =
          '<a href="./tools/' + toolSlug + '.html' + model.querySuffix + '" class="text-cyan text-sm font-bold no-underline">Open Full ' + (TOOL_NAMES[toolSlug] || 'Calculator') + ' &rarr;</a>' +
          (toolSlug !== 'enterprise-quote-builder'
            ? ' &nbsp;|&nbsp; <a href="./tools/enterprise-quote-builder.html' + model.querySuffix + '" class="text-purple text-sm font-bold no-underline">Open Quote Builder &rarr;</a>'
            : '');
      }

      var step3Box = document.getElementById('wiz-step3-summary');
      if (step3Box) {
        var locMarkup = model.loc.hasPage
          ? model.regObj.label + model.cityNote + ' (<a href="./locations/' + model.loc.id + '.html" class="text-cyan">Corridor Page</a>)'
          : model.regObj.label;
        step3Box.innerHTML =
          '<div class="wizard-summary-row"><span>Target Country &amp; Overlap</span><strong>' + locMarkup + ' &bull; ' + (model.regPolicy.overlap_window || 'India HQ Delivered') + '</strong></div>' +
          '<div class="wizard-summary-row"><span>Practice Selected</span><strong>' + model.srv.title + ' (<a href="./services/' + model.srv.slug + '.html" class="text-cyan">Specs</a>)</strong></div>' +
          '<div class="wizard-summary-row"><span>Industry Sector</span><strong>' + model.ind.label + ' (<a href="./industries/' + model.ind.slug + '.html" class="text-cyan">Brief</a>)</strong></div>' +
          '<div class="wizard-summary-row"><span>Best-Practice Alignment</span><strong>' + model.comp.label + '</strong></div>' +
          '<div class="wizard-summary-row"><span>Client-VPC Target &amp; Tax</span><strong>' + (model.regPolicy.vpc_region || 'Client VPC') + ' &bull; ' + (model.regPolicy.invoicing || state.currency) + '</strong></div>' +
          '<div class="wizard-summary-row"><span>Scale &amp; Engagement</span><strong>' + model.scale.label + ' &bull; ' + model.eng.label + ' (' + model.durStr + ')</strong></div>' +
          '<div class="wizard-summary-row"><span>Granular Capabilities</span><strong>' + (model.chosenTitles.length ? model.chosenTitles.join(', ') : 'Core Standard Baseline') + '</strong></div>' +
          '<div class="wizard-summary-row wizard-summary-highlight"><span>Non-Binding Scope Estimate</span><strong class="text-emerald">' + model.rangeStr + '</strong></div>';
      }

      var railHost = document.getElementById('wiz-live-rail');
      if (railHost) {
        railHost.innerHTML =
          '<div class="wizard-rail-item"><span>Target Country &amp; Region</span><strong>' + model.regObj.label + model.cityNote + '</strong></div>' +
          '<div class="wizard-rail-item"><span>Practice &amp; Sector</span><strong>' + model.srv.title + ' &bull; ' + model.ind.label + '</strong></div>' +
          '<div class="wizard-rail-item"><span>Best-Practice Alignment</span><strong>' + model.comp.label + '</strong></div>' +
          '<div class="wizard-rail-item"><span>Client VPC Target</span><strong>' + (model.regPolicy.vpc_region || 'Client VPC') + '</strong></div>' +
          '<div class="wizard-rail-item"><span>Scale &amp; Add-Ons</span><strong>' + model.scale.label + ' &bull; ' + (model.chosenTitles.length ? model.chosenTitles.length + ' module(s)' : 'Core Baseline') + '</strong></div>' +
          '<div class="wizard-rail-item"><span>Non-Binding Estimate</span><strong class="text-emerald">' + model.rangeStr + ' (' + model.durStr + ')</strong></div>';
      }

      window.expediteActiveEstimate = {
        domain: model.srv.slug,
        serviceSlug: model.srv.slug,
        industrySlug: model.ind.slug,
        region: model.regObj.leadRegion || model.regPolicy.lead_region || model.loc.modalRegion,
        office: model.loc.id,
        urgency: state.scale === 'hyperscale' || state.scale === 'large' ? 'rfp' : 'immediate',
        label: model.srv.title + ' • ' + model.rangeStr + ' (' + model.durStr + ')',
        estimateLabel: model.srv.title + ' • ' + model.rangeStr + ' (' + model.durStr + ')',
        summary: model.summaryText
      };
    }

    root.addEventListener('change', function (e) {
      if (e.target && e.target.classList.contains('wiz-feat-cb')) {
        var fKey = e.target.getAttribute('data-feat-key');
        var list = state.selectedFeatures[state.service] ? state.selectedFeatures[state.service].slice() : [];
        if (e.target.checked) {
          if (list.indexOf(fKey) === -1) list.push(fKey);
        } else {
          list = list.filter(function (k) { return k !== fKey; });
        }
        state.selectedFeatures[state.service] = list;
        render();
      }
    });

    root.addEventListener('click', function (e) {
      var t = e.target.closest('button');
      if (!t) return;

      if (t.hasAttribute('data-step')) {
        state.step = parseInt(t.getAttribute('data-step'), 10);
        render();
        scrollWizardTop();
        return;
      }
      if (t.id === 'wiz-next-1') { state.step = 2; render(); scrollWizardTop(); return; }
      if (t.id === 'wiz-prev-2') { state.step = 1; render(); scrollWizardTop(); return; }
      if (t.id === 'wiz-next-2') { state.step = 3; render(); scrollWizardTop(); return; }
      if (t.id === 'wiz-prev-3') { state.step = 2; render(); scrollWizardTop(); return; }

      if (t.hasAttribute('data-wiz-cluster')) {
        state.catalogFilter = t.getAttribute('data-wiz-cluster');
        render();
        return;
      }
      if (t.hasAttribute('data-wiz-goal')) {
        state.goal = t.getAttribute('data-wiz-goal');
        state.service = findByKey(GOALS, 'id', state.goal).primary;
        render();
        return;
      }
      if (t.hasAttribute('data-wiz-pick-service')) {
        state.service = t.getAttribute('data-wiz-pick-service');
        state.goal = inferGoalFromService(state.service);
        render();
        return;
      }
      if (t.hasAttribute('data-wiz-industry')) {
        state.industry = t.getAttribute('data-wiz-industry');
        state.compliance = findByKey(INDUSTRIES, 'slug', state.industry).defaultCompliance || 'soc2';
        render();
        return;
      }
      if (t.hasAttribute('data-wiz-compliance')) {
        state.compliance = t.getAttribute('data-wiz-compliance');
        render();
        return;
      }
      if (t.hasAttribute('data-wiz-scale')) {
        state.scale = t.getAttribute('data-wiz-scale');
        render();
        return;
      }
      if (t.hasAttribute('data-wiz-region') || t.hasAttribute('data-wiz-location')) {
        var picked = t.getAttribute('data-wiz-region') || t.getAttribute('data-wiz-location');
        state.region = regionKeyForLocation(picked, state.region);
        state.referringCity = '';
        if (typeof window.EXPEDITE_SET_GEO_LOCATION === 'function') {
          state.currency = window.EXPEDITE_SET_GEO_LOCATION(state.region);
        }
        render();
        return;
      }
      if (t.hasAttribute('data-wiz-engagement')) {
        state.engagement = t.getAttribute('data-wiz-engagement');
        render();
        return;
      }
      if (t.id === 'wiz-launch-lead' || t.id === 'wiz-rail-book') {
        openWizardLead(computeModel());
        return;
      }
      if (t.id === 'wiz-launch-nda') {
        if (typeof window.openNDAModal === 'function') window.openNDAModal();
        return;
      }
    });

    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSolutionFinder);
  } else {
    initSolutionFinder();
  }
})();
