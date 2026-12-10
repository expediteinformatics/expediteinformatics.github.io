/**
 * Expedite Informatics - Zero-FOUC Theme & Zero-Dependency Location Currency Bootstrapper
 * Executes synchronously in <head> before CSS paint with zero GPS or network API calls.
 */
(function() {
  try {
    var saved = localStorage.getItem('theme');
    var prefDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefDark)) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  } catch (e) {}

  // Clear legacy manual currency toggle persistence so pricing tracks real location automatically
  try {
    localStorage.removeItem('expedite_currency');
  } catch (e) {}

  var EUR_TZ = [
    'europe/rome', 'europe/milan', 'europe/berlin', 'europe/paris', 'europe/madrid',
    'europe/amsterdam', 'europe/brussels', 'europe/vienna', 'europe/lisbon', 'europe/dublin',
    'europe/athens', 'europe/helsinki', 'europe/luxembourg', 'europe/bratislava', 'europe/ljubljana',
    'europe/tallinn', 'europe/riga', 'europe/vilnius', 'europe/nicosia', 'europe/malta', 'europe/zagreb'
  ];
  var EUR_LANG_REGIONS = ['-it', '-de', '-fr', '-es', '-nl', '-be', '-at', '-ie', '-pt', '-fi', '-gr', '-sk', '-si', '-ee', '-lv', '-lt'];
  var GCC_TZ = ['asia/dubai', 'asia/riyadh', 'asia/qatar', 'asia/bahrain', 'asia/kuwait', 'asia/muscat'];

  function currencyForLocationSlug(slug) {
    var s = String(slug || '').toLowerCase();
    if (!s) return null;
    try {
      var catLocs = window.EXPEDITE_CATALOG && window.EXPEDITE_CATALOG.locations;
      if (Array.isArray(catLocs)) {
        for (var k = 0; k < catLocs.length; k++) {
          if (String(catLocs[k].id || '').toLowerCase() === s) {
            var gr = String(catLocs[k].geoRegion || '').toUpperCase();
            if (gr === 'EU') return { region: 'EU', currency: 'EUR' };
            if (gr === 'GB') return { region: 'GB', currency: 'GBP' };
            if (gr === 'GCC') return { region: 'GCC', currency: 'USD' };
            if (gr === 'SG') return { region: 'SG', currency: 'USD' };
            if (gr === 'US') return { region: 'US', currency: 'USD' };
            if (gr === 'IN') return { region: 'IN', currency: 'INR' };
          }
        }
      }
    } catch (e) {}
    if (s === 'italy' || s === 'germany-dach' || s === 'eu' || s === 'europe' || s === 'global-eu' || s === 'de' || s === 'dach') return { region: 'EU', currency: 'EUR' };
    if (s === 'uk' || s === 'gb' || s === 'london') return { region: 'GB', currency: 'GBP' };
    if (s === 'united-states' || s === 'us-et' || s === 'us-pt' || s === 'us' || s === 'usa') return { region: 'US', currency: 'USD' };
    if (s === 'uae-gcc' || s === 'gcc' || s === 'dubai' || s === 'uae') return { region: 'GCC', currency: 'USD' };
    if (s === 'singapore-apac' || s === 'singapore' || s === 'sg') return { region: 'SG', currency: 'USD' };
    if (/^(in|pune|mumbai|hinjawadi|kharadi|magarpatta|baner|pcmc-chakan|navi-mumbai|new-delhi-ncr|bengaluru|hyderabad|chennai|ahmedabad-gift-city|kochi-trivandrum|jaipur-indore|in-apac|india)$/.test(s)) {
      return { region: 'IN', currency: 'INR' };
    }
    return null;
  }

  function detectVisitorGeo() {
    // 1. Check explicit location or currency query parameters
    try {
      var qs = (window.location && window.location.search) || '';
      if (qs) {
        var params = new URLSearchParams(qs);
        var uCurr = (params.get('curr') || '').toUpperCase();
        if (uCurr === 'INR' || uCurr === 'USD' || uCurr === 'EUR' || uCurr === 'GBP') {
          var regMap = { INR: 'IN', EUR: 'EU', GBP: 'GB', USD: 'US' };
          return { region: regMap[uCurr], currency: uCurr, source: 'query' };
        }
        var uLoc = params.get('location') || params.get('region') || '';
        var qMatch = currencyForLocationSlug(uLoc);
        if (qMatch) return { region: qMatch.region, currency: qMatch.currency, source: 'location-param' };
      }
    } catch (e) {}

    // 2. Check regional corridor route path (e.g., /locations/uk.html, /locations/italy.html)
    try {
      var p = ((window.location && window.location.pathname) || '').toLowerCase();
      if (p.indexOf('/locations/') !== -1) {
        var file = p.split('/').pop().replace('.html', '');
        var pMatch = currencyForLocationSlug(file);
        if (pMatch) return { region: pMatch.region, currency: pMatch.currency, source: 'corridor-route' };
      }
    } catch (e) {}

    // 3. Zero-GPS, Zero-API Browser IANA Timezone Detection
    try {
      var tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').toLowerCase();
      if (tz === 'asia/kolkata' || tz === 'asia/calcutta' || tz === 'ist') {
        return { region: 'IN', currency: 'INR', source: 'tz' };
      }
      if (tz === 'asia/singapore') {
        return { region: 'SG', currency: 'USD', source: 'tz' };
      }
      if (tz === 'europe/london' || tz === 'europe/belfast' || tz === 'europe/jersey' || tz === 'europe/guernsey' || tz === 'europe/isle_of_man') {
        return { region: 'GB', currency: 'GBP', source: 'tz' };
      }
      if (EUR_TZ.indexOf(tz) !== -1) {
        return { region: 'EU', currency: 'EUR', source: 'tz' };
      }
      if (GCC_TZ.indexOf(tz) !== -1) {
        return { region: 'GCC', currency: 'USD', source: 'tz' };
      }
      if (tz.indexOf('america/') === 0) {
        return { region: 'US', currency: 'USD', source: 'tz' };
      }
    } catch (e) {}

    // 4. Secondary fallback: navigator.languages + IST UTC offset (-330)
    try {
      var langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''])
        .map(function(l) { return String(l).toLowerCase(); });
      for (var i = 0; i < langs.length; i++) {
        if (langs[i].indexOf('-in') !== -1 || langs[i] === 'hi' || langs[i] === 'mr') {
          return { region: 'IN', currency: 'INR', source: 'locale' };
        }
        if (langs[i].indexOf('-gb') !== -1) {
          return { region: 'GB', currency: 'GBP', source: 'locale' };
        }
        for (var j = 0; j < EUR_LANG_REGIONS.length; j++) {
          if (langs[i].indexOf(EUR_LANG_REGIONS[j]) !== -1) {
            return { region: 'EU', currency: 'EUR', source: 'locale' };
          }
        }
      }
      if (new Date().getTimezoneOffset() === -330) {
        return { region: 'IN', currency: 'INR', source: 'offset' };
      }
    } catch (e) {}

    return { region: 'GLOBAL', currency: 'USD', source: 'default' };
  }

  function applyGeoAttributes(geo) {
    if (!geo || !document || !document.documentElement) return;
    document.documentElement.setAttribute('data-geo-region', geo.region || 'GLOBAL');
    document.documentElement.setAttribute('data-geo-currency', geo.currency || 'USD');
    window.EXPEDITE_GEO = geo;
  }

  window.EXPEDITE_CURRENCY_FOR_LOCATION = currencyForLocationSlug;
  window.EXPEDITE_SET_GEO_LOCATION = function(locSlug) {
    var mapped = currencyForLocationSlug(locSlug);
    if (mapped) {
      applyGeoAttributes({ region: mapped.region, currency: mapped.currency, source: 'corridor-selection' });
      return mapped.currency;
    }
    return (window.EXPEDITE_GEO && window.EXPEDITE_GEO.currency) || 'USD';
  };

  applyGeoAttributes(detectVisitorGeo());
})();
