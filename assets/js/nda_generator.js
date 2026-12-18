/**
 * Expedite Informatics - Client-Side PDF NDA Generator
 * Generates dynamic PDF NDAs in-browser via Blob API.
 */

(function () {
  'use strict';

  // Strict sanitization helper to prevent HTML/script injection or DOM manipulation
  function sanitizeInput(str, maxLen) {
    if (!str) return '';
    return String(str)
      .trim()
      .slice(0, maxLen || 100)
      .replace(/[<>'"&]/g, function (c) {
        switch (c) {
          case '<': return '&lt;';
          case '>': return '&gt;';
          case '&': return '&amp;';
          case '"': return '&quot;';
          case "'": return '&#039;';
          default: return c;
        }
      });
  }

  // Generate Printable PDF NDA Document HTML
  async function generateNDADocument(rawClientName, rawClientCompany) {
    const clientName = sanitizeInput(rawClientName, 80) || 'Valued Enterprise Client';
    const clientCompany = sanitizeInput(rawClientCompany, 100) || 'Enterprise Client Organization';
    const timestamp = new Date().toISOString();
    const dateFormatted = new Date().toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
    });

    const cat = (typeof window !== 'undefined' && window.EXPEDITE_CATALOG) ? window.EXPEDITE_CATALOG : {};
    const site = cat.site || {};
    const regPolicies = site.regional_policies || {};
    const activeGeoReg = ((typeof window !== 'undefined' && window.EXPEDITE_GEO && window.EXPEDITE_GEO.region) ||
      document.documentElement.getAttribute('data-geo-region') || 'IN').toUpperCase();
    const policyKey = regPolicies[activeGeoReg] ? activeGeoReg : (activeGeoReg === 'GLOBAL' ? 'US' : 'IN');
    const regPolicy = regPolicies[policyKey] || regPolicies.IN || {};
    const regLawClause = regPolicy.nda_schedule || 'Governed strictly by the Laws of India under exclusive jurisdiction of the courts of Pune, Maharashtra.';
    const regWorkCulture = regPolicy.practice_alignment || 'Internal engineering work-culture best practices executed strictly within Client-owned VPCs.';
    const ids = site.identifiers || {};
    const hq = site.hq_address || {};
    const contact = site.contact || {};
    const legalName = site.legal_name || 'Expedite Informatics Private Limited';
    const shortBrand = site.short_brand || 'EXPEDITE INFORMATICS';
    const cin = ids.cin || 'U72900PN2012PTC144820';
    const roc = ids.roc || 'RoC Pune';
    const gstin = ids.gstin || '27AADCE4418L1ZI';
    const pan = ids.pan || 'AADCE4418L';
    const duns = ids.duns || '872631404';
    const incorpDmy = site.incorporation_date_dmy || '21/09/2012';
    const hqFull = hq.full || '301, First Floor, Shinde Arcade, Deshmukhnagar, NDA Road, Shivane, Pune - 411023, Maharashtra, India';
    const hqShort = hq.short || hqFull;
    const email = contact.email || 'contact@expediteinformatics.com';
    const emailDomain = contact.email_domain || '@expediteinformatics.com';
    const phone = contact.phone_display || '+91 72761 22228';

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Mutual Non-Disclosure Agreement - ${clientCompany} &amp; Expedite Informatics</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 10mm 14mm 10mm 14mm;
    }
    *, *:before, *:after {
      box-sizing: border-box;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: #0f172a;
      padding: 16px;
      margin: 0 auto;
      line-height: 1.45;
      font-size: 11px;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
      background: #ffffff;
    }
    .header {
      border-bottom: 2.5px solid #6d28d9;
      padding-bottom: 8px;
      margin-bottom: 10px;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
    .brand {
      font-size: 20px;
      font-weight: 800;
      color: #0f172a;
      letter-spacing: -0.5px;
    }
    .subtitle {
      color: #6d28d9;
      font-size: 10.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      margin-top: 1px;
    }
    .doc-badge {
      background: #f1f5f9;
      border: 1px solid #cbd5e1;
      padding: 3px 6px;
      border-radius: 3px;
      font-size: 9px;
      font-family: monospace;
      font-weight: 700;
      color: #475569;
      display: inline-block;
      margin-top: 3px;
    }
    h1 {
      font-size: 16px;
      margin: 0 0 6px 0;
      color: #0f172a;
      text-align: center;
      font-weight: 800;
    }
    .status-callout {
      background: #f8fafc;
      border-left: 3.5px solid #6d28d9;
      border-top: 1px solid #e2e8f0;
      border-right: 1px solid #e2e8f0;
      border-bottom: 1px solid #e2e8f0;
      padding: 8px 12px;
      border-radius: 4px;
      margin-bottom: 9px;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
    .section-title {
      font-size: 11.5px;
      font-weight: 700;
      color: #0f172a;
      margin-top: 8px;
      margin-bottom: 4px;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 2px;
    }
    p {
      margin: 0 0 6px 0;
      font-size: 10.5px;
      color: #334155;
      line-height: 1.42;
    }
    ul {
      margin: 0 0 6px 0;
      padding-left: 18px;
      font-size: 10.5px;
      color: #334155;
      line-height: 1.4;
    }
    li {
      margin-bottom: 2px;
    }
    .protocol-box {
      background-color: #f8fafc;
      border: 1px solid #cbd5e1;
      border-top: 2.5px solid #6d28d9;
      padding: 8px 12px;
      margin: 9px 0 7px 0;
      border-radius: 4px;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
    .data-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 9.5px;
      margin-top: 4px;
    }
    .data-table th {
      background: #f1f5f9;
      color: #0f172a;
      font-weight: 700;
      text-align: left;
      padding: 3px 6px;
      border: 1px solid #cbd5e1;
      font-size: 9px;
    }
    .data-table td {
      padding: 3px 6px;
      border: 1px solid #cbd5e1;
      color: #334155;
      font-size: 9.5px;
    }
    .signature-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-top: 9px;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
    .sig-card {
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 4px;
      padding: 9px 12px;
    }
    .sig-line {
      border-bottom: 1px dashed #64748b;
      margin-top: 24px;
      margin-bottom: 6px;
    }
    .footer {
      margin-top: 9px;
      font-size: 8.5px;
      color: #64748b;
      text-align: center;
      border-top: 1px solid #e2e8f0;
      padding-top: 5px;
      line-height: 1.35;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
    .watermark-draft {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) rotate(-35deg);
      font-size: 32px;
      font-weight: 900;
      color: rgba(109, 40, 217, 0.05);
      text-transform: uppercase;
      letter-spacing: 2px;
      pointer-events: none;
      z-index: 0;
      white-space: nowrap;
      user-select: none;
    }
    @media print {
      body {
        padding: 0;
        margin: 0;
      }
      .no-print {
        display: none !important;
      }
      .watermark-draft {
        color: rgba(109, 40, 217, 0.06) !important;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      .header, .status-callout, .protocol-box, .signature-grid, .footer {
        break-inside: avoid !important;
        page-break-inside: avoid !important;
        -webkit-column-break-inside: avoid !important;
      }
    }
  </style>
</head>
<body>
  <div class="watermark-draft">PRELIMINARY INCEPTION DRAFT &bull; COUNTERSIGNATURE REQUIRED</div>
  <div class="no-print" style="margin-bottom: 12px; text-align: right;">
    <button id="print-pdf-btn" type="button" style="background: #6d28d9; color: white; border: none; padding: 8px 18px; border-radius: 20px; font-weight: bold; cursor: pointer; font-size: 12.5px;">Print / Save as PDF</button>
  </div>

  <div class="header">
    <div>
      <div class="brand">${shortBrand}</div>
      <div class="subtitle">Enterprise Consulting &bull; Cloud Architecture &bull; Cybersecurity</div>
      <div class="doc-badge">BILATERAL INCEPTION MNDA &bull; OFFICIAL REGISTRATION REQUIRED</div>
    </div>
    <div style="text-align: right; font-size: 10.5px; color: #64748b; line-height: 1.45;">
      <div><strong>Execution Date:</strong> ${dateFormatted}</div>
      <div><strong>CIN:</strong> ${cin} (${roc})</div>
      <div><strong>Incorporation:</strong> ${incorpDmy}</div>
      <div><strong>GSTIN:</strong> ${gstin}</div>
      <div><strong>D-U-N-S:</strong> ${duns}</div>
      <div><strong>Verification:</strong> ${email}</div>
    </div>
  </div>

  <h1>MUTUAL NON-DISCLOSURE AGREEMENT (MNDA)</h1>

  <div class="status-callout">
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
      <span style="font-weight:800; color:#0f172a; font-size:10.5px; text-transform:uppercase; letter-spacing:0.5px;">LEGAL STATUS: PRELIMINARY INCEPTION INSTRUMENT</span>
      <span style="font-size:9.5px; font-family:monospace; color:#6d28d9; font-weight:700;">DUAL COUNTERSIGNATURE REQUIRED</span>
    </div>
    <p style="margin:0; font-size:10px; color:#334155; line-height:1.4;">
      This Mutual Non-Disclosure Agreement is initiated client-side to protect preliminary confidential disclosures during technical discovery. To prevent third-party fraud, forgery, or unauthorized misrepresentation, this instrument becomes legally binding upon ${legalName} <strong>exclusively</strong> upon formal transmission to and reciprocal countersignature issued from our sovereign domain: <code>${email}</code>.
    </p>
  </div>

  <p>This Mutual Non-Disclosure Agreement ("Agreement") is entered into as of <strong>${dateFormatted}</strong> by and between <strong>${legalName}</strong> (CIN: ${cin}, Incorporated ${incorpDmy}, having its registered engineering HQ at ${hqFull}) and <strong>${clientCompany}</strong> (Represented by authorized executive: <strong>${clientName}</strong>).</p>

  <div class="section-title">1. Purpose of Disclosure</div>
  <p>The parties wish to explore prospective collaborative engagements relating to Enterprise Cloud Architecture, Cybersecurity Audits, SRE Infrastructure, or Digital Transformation ("Purpose"). In connection with the Purpose, each party may disclose to the other confidential technical, architectural, and business information.</p>

  <div class="section-title">2. Confidential Information Defined</div>
  <p>"Confidential Information" includes all proprietary software artifacts, cloud landing zone blueprints, system architecture designs, vulnerability audit findings, data schema models, source code, and commercial scoping models disclosed by either party, whether in oral, visual, or electronic form.</p>

  <div class="section-title">3. Obligations of Confidentiality, Client Custody &amp; Corporate Shield</div>
  <ul>
    <li>Hold all Confidential Information in strict confidence using no less than a reasonable standard of care.</li>
    <li>Use Confidential Information strictly for evaluating and executing the bilateral business engagement.</li>
    <li><strong>Client-VPC Custody &amp; Non-Certifying Work Culture:</strong> Client production data, credentials, and code repositories remain solely inside Client-controlled cloud boundaries where Client retains 100% Data Controller custody. Engineering alignment (${regWorkCulture}) represents internal technical best practices only and conveys no formal regulatory certification or statutory legal advice.</li>
    <li><strong>Corporate Entity Indemnity &amp; Zero Personal Liability:</strong> All engagements, architectural advice, and obligations act exclusively through <strong>${legalName}</strong> (CIN: ${cin}). Individual Directors, Officers, Architects, and Project Specialists assume zero personal legal, statutory, or financial liability.</li>
  </ul>

  <div class="section-title">4. Term, Data Sovereignty &amp; Governing Law (${policyKey} Alignment)</div>
  <p>This Agreement remains in effect for a period of two (2) years from the execution date. ${regLawClause}</p>

  <div class="section-title">5. Fraud Prevention, Anti-Forgery &amp; Countersignature Protocol</div>
  <p>Un-countersigned drafts convey zero legal warranty, commercial liability, or financial obligation upon ${legalName}. This document creates no partnership, agency, license, or commercial engagement. Any document purporting to bind financial or intellectual property liabilities under this MNDA without verified email confirmation from <code>${emailDomain}</code> is fraudulent and null-and-void.</p>

  <div class="protocol-box">
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
      <div style="font-weight:800; color:#0f172a; font-size:10.5px; text-transform:uppercase; letter-spacing:0.5px;">
        OFFICIAL AUTHENTICITY, INTEGRITY &amp; DUE DILIGENCE PROTOCOL
      </div>
      <div style="font-size:9px; font-family:monospace; color:#6d28d9; font-weight:700;">
        PUBLIC REGISTRY VERIFIABLE
      </div>
    </div>
    <table class="data-table">
      <tr>
        <th style="width:26%;">Verification Channel</th>
        <th style="width:37%;">Sovereign Identifier / Registry</th>
        <th style="width:37%;">Fraud Prevention Protocol</th>
      </tr>
      <tr>
        <td><strong>Dual Countersignature</strong></td>
        <td><code>${email}</code></td>
        <td>Valid exclusively when counter-executed by an authorized Director via ${emailDomain}.</td>
      </tr>
      <tr>
        <td><strong>Govt. MCA21 Registry</strong></td>
        <td>CIN: <strong>${cin}</strong> (${roc})</td>
        <td>Verify active legal existence and board status at Ministry of Corporate Affairs (<code>mca.gov.in</code>).</td>
      </tr>
      <tr>
        <td><strong>D&amp;B Global Directory</strong></td>
        <td>D-U-N-S: <strong>${duns}</strong></td>
        <td>Dun &amp; Bradstreet verified global enterprise procurement profile.</td>
      </tr>
      <tr>
        <td><strong>Tax Identification</strong></td>
        <td>GSTIN: <strong>${gstin}</strong> &bull; PAN: <strong>${pan}</strong></td>
        <td>Verified against GST Portal (<code>services.gst.gov.in</code>) and Income Tax Department.</td>
      </tr>
      <tr>
        <td><strong>Direct Fraud Hotline</strong></td>
        <td>${phone} &bull; <code>${email}</code></td>
        <td>Report unauthorized claims or verify signatory authenticity directly with executive leadership.</td>
      </tr>
    </table>
  </div>

  <div class="signature-grid">
    <div class="sig-card" style="background:#f8fafc; border:1px solid #cbd5e1;">
      <div style="font-size:10.5px; font-weight:700; color:#0f172a;">For ${legalName}:</div>
      <div style="font-size:9px; color:#6d28d9; font-weight:600; margin-top:1px;">Registration Channel: ${email}</div>
      <div class="sig-line"></div>
      <div style="font-size:9.5px; font-weight:700; color:#0f172a;">Authorized Signatory / Director</div>
      <div style="font-size:8.5px; color:#b91c1c; font-weight:700;">(Pending Reciprocal Countersignature via ${email})</div>
      <div style="font-size:8.5px; color:#64748b; margin-top:2px; font-family:monospace;">CIN: ${cin} &bull; ${roc} (Inc. ${incorpDmy})</div>
    </div>
    <div class="sig-card">
      <div style="font-size:10.5px; font-weight:700; color:#0f172a;">For ${clientCompany}:</div>
      <div style="font-size:9px; color:#0284c7; font-weight:600; margin-top:1px;">Counterparty Executive Signatory</div>
      <div class="sig-line"></div>
      <div style="font-size:9.5px; font-weight:700; color:#0f172a;">${clientName}</div>
      <div style="font-size:8.5px; color:#64748b;">Authorized Signatory / Executive</div>
      <div style="font-size:8.5px; color:#64748b; margin-top:2px;">Transmit executed copy to ${email}</div>
    </div>
  </div>

  <div class="footer">
    ${legalName} &copy; ${new Date().getFullYear()} &bull; CIN: ${cin} (${roc}, Inc. ${incorpDmy}) &bull; ${hqShort} &bull; Direct Line: ${phone} &bull; ${email}
  </div>
</body>
</html>`;
  }

  // Expose Global openNDAModal Function
  window.openNDAModal = function () {
    // Remove existing modal if open
    const existing = document.getElementById('nda-modal-overlay');
    if (existing) existing.remove();

    const cat = (typeof window !== 'undefined' && window.EXPEDITE_CATALOG) ? window.EXPEDITE_CATALOG : {};
    const regPolicies = (cat.site && cat.site.regional_policies) || {};
    const activeGeoReg = ((typeof window !== 'undefined' && window.EXPEDITE_GEO && window.EXPEDITE_GEO.region) ||
      document.documentElement.getAttribute('data-geo-region') || 'IN').toUpperCase();
    const policyKey = regPolicies[activeGeoReg] ? activeGeoReg : (activeGeoReg === 'GLOBAL' ? 'US' : 'IN');
    const regPolicy = regPolicies[policyKey] || {};
    const regLabel = regPolicy.label || 'India / Global Baseline';

    const modal = document.createElement('div');
    modal.className = 'privacy-modal-overlay';
    modal.id = 'nda-modal-overlay';
    modal.innerHTML = `
      <div class="privacy-modal-card">
        <h3 class="text-gradient-purple modal-title">Generate Client-Side Mutual NDA</h3>
        <p class="text-sm text-muted mb-sm">
          Generate an instant Mutual NDA Inception Instrument directly in your browser. Dual-countersignature required via contact@expediteinformatics.com.
        </p>
        <div class="modal-sla-box mb-md">
          <div class="text-xs font-mono text-purple font-bold">AUTO-BOUND POSTURE: ${regLabel}</div>
          <div class="text-xs text-muted line-normal">Baseline Governing Law: India (Pune) &bull; Corporate Entity Only (Zero personal liability). Cross-border schedule applies solely upon written countersignature.</div>
        </div>
        
        <div class="mb-md">
          <label class="modal-label">Your Full Name *</label>
          <input type="text" id="nda-client-name" placeholder="e.g. John Doe" required class="modal-control">
        </div>
        
        <div class="mb-lg">
          <label class="modal-label">Company / Enterprise Name *</label>
          <input type="text" id="nda-client-company" placeholder="e.g. Acme Corp / Global Enterprise" required class="modal-control">
        </div>

        <div class="d-flex gap-md justify-end">
          <button type="button" id="nda-cancel-btn" class="btn btn-pill-outline text-sm">Cancel</button>
          <button type="button" id="nda-generate-btn" class="btn btn-pill-solid text-sm">Generate &amp; Download NDA (PDF)</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const nameInput = document.getElementById('nda-client-name');
    const companyInput = document.getElementById('nda-client-company');
    const cancelBtn = document.getElementById('nda-cancel-btn');
    const generateBtn = document.getElementById('nda-generate-btn');

    if (nameInput) nameInput.focus();

    cancelBtn.onclick = function () {
      modal.remove();
    };

    generateBtn.onclick = async function () {
      const name = nameInput.value.trim() || 'Valued Enterprise Client';
      const company = companyInput.value.trim() || 'Enterprise Client Organization';

      const docHtml = await generateNDADocument(name, company);

      // Open clean printable PDF window
      const printWin = window.open('', '_blank');
      if (printWin) {
        printWin.document.write(docHtml);
        printWin.document.close();
        const printBtn = printWin.document.getElementById('print-pdf-btn');
        if (printBtn) {
          printBtn.addEventListener('click', function () {
            printWin.focus();
            printWin.print();
          });
        }
      } else {
        // Fallback to Blob download if popup is blocked
        const blob = new Blob([docHtml], { type: 'text/html' });
        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = `Expedite_Mutual_NDA_${company.replace(/[^a-zA-Z0-9]/g, '_')}.html`;
        document.body.appendChild(link);
        link.click();
        link.remove();
      }

      modal.remove();
    };
  };
})();
