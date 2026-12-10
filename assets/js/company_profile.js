/**
 * Expedite Informatics - Company Profile Executive PDF Exporter & Link Sharing Engine
 * Generates an official, verifiable corporate dossier PDF and handles instant link copying.
 */

(function () {
  'use strict';


  // Copy Company Profile Canonical Link with Toast Feedback
  window.copyCompanyProfileLink = function () {
    const canonicalUrl = 'https://expediteinformatics.com/company-profile.html';
    const copyBtn = document.getElementById('copy-profile-btn');

    if (navigator.clipboard) {
      navigator.clipboard.writeText(canonicalUrl).then(() => {
        if (copyBtn) {
          const origHtml = copyBtn.innerHTML;
          copyBtn.innerHTML = `
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
            <span>Link Copied!</span>
          `;
          copyBtn.style.borderColor = 'var(--accent-emerald)';
          copyBtn.style.color = 'var(--accent-emerald)';
          setTimeout(() => {
            copyBtn.innerHTML = origHtml;
            copyBtn.style.borderColor = '';
            copyBtn.style.color = '';
          }, 3000);
        }
      }).catch(() => {
        fallbackCopy(canonicalUrl);
      });
    } else {
      fallbackCopy(canonicalUrl);
    }
  };

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand('copy');
      alert('Company Profile link copied to clipboard: ' + text);
    } catch (e) { }
    document.body.removeChild(ta);
  }

  // Official Corporate Profile PDF Exporter
  window.exportCompanyProfilePDF = async function () {
    const timestamp = new Date().toISOString();
    const executionDate = new Date().toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
    const cat = (typeof window !== 'undefined' && window.EXPEDITE_CATALOG) ? window.EXPEDITE_CATALOG : {};
    const site = cat.site || {};
    const counts = cat.counts || {};
    const ids = site.identifiers || {};
    const hq = site.hq_address || {};
    const contact = site.contact || {};
    const legalName = site.legal_name || 'Expedite Informatics Private Limited';
    const domain = site.canonical_domain || 'https://expediteinformatics.com';
    const cin = ids.cin || 'U72900PN2012PTC144820';
    const roc = ids.roc || 'RoC Pune';
    const gstin = ids.gstin || '27AADCE4418L1ZI';
    const pan = ids.pan || 'AADCE4418L';
    const iec = ids.iec || 'AADCE4418L';
    const udyam = ids.udyam || 'UDYAM-MH-26-0414789';
    const duns = ids.duns || '872631404';
    const incorpDmy = site.incorporation_date_dmy || '21/09/2012';
    const incorpLong = site.incorporation_date_long || 'September 21, 2012';
    const foundingYear = site.founding_year || 2012;
    const hqFull = hq.full || '301, First Floor, Shinde Arcade, Deshmukhnagar, NDA Road, Shivane, Pune - 411023, Maharashtra, India';
    const hqShort = hq.short || hqFull;
    const phone = contact.phone_display || '+91 72761 22228';
    const email = contact.email || 'contact@expediteinformatics.com';
    const svcCount = counts.services || 16;


    const pdfHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Company Profile &amp; Capability Statement - Expedite Informatics</title>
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
      margin: 0;
      padding: 16px;
      line-height: 1.45;
      background: #ffffff;
      font-size: 11.5px;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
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
      font-size: 16.5px;
      margin: 0 0 3px 0;
      color: #0f172a;
      text-align: center;
      font-weight: 800;
    }
    .tagline-bar {
      text-align: center;
      font-size: 11px;
      color: #475569;
      margin-bottom: 8px;
      font-style: italic;
    }
    
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      margin: 4px 0 2px 0;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
    .kpi-card {
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-radius: 4px;
      padding: 6px 8px;
      text-align: center;
    }
    .kpi-label {
      font-size: 8.5px;
      color: #64748b;
      font-weight: 700;
      text-transform: uppercase;
      margin-bottom: 1px;
    }
    .kpi-val {
      font-size: 15px;
      font-weight: 800;
      color: #0f172a;
      margin-bottom: 1px;
      font-family: monospace;
    }
    .kpi-sub {
      font-size: 8.5px;
      color: #64748b;
    }

    .section-box {
      border-top: 2.5px solid #6d28d9;
      background: #f8fafc;
      padding: 7px 12px;
      border-radius: 4px;
      margin-bottom: 8px;
      border-left: 1px solid #e2e8f0;
      border-right: 1px solid #e2e8f0;
      border-bottom: 1px solid #e2e8f0;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
      -webkit-column-break-inside: avoid !important;
    }
    .section-box h3 {
      margin: 0 0 4px 0;
      font-size: 12px;
      color: #0f172a;
      font-weight: 700;
    }
    .section-box h4 {
      margin: 3px 0 2px 0;
      font-size: 10.5px;
      color: #1e293b;
      font-weight: 700;
    }
    .section-box p, .section-box ul {
      margin: 0 0 3px 0;
      font-size: 10.5px;
      color: #334155;
      line-height: 1.4;
    }
    .section-box ul {
      padding-left: 16px;
    }
    .section-box li {
      margin-bottom: 2px;
    }

    .data-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 10px;
      margin-top: 3px;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
    .data-table th {
      background: #f1f5f9;
      color: #0f172a;
      font-weight: 700;
      text-align: left;
      padding: 3.5px 6px;
      border: 1px solid #cbd5e1;
      font-size: 9.5px;
    }
    .data-table td {
      padding: 3.5px 6px;
      border: 1px solid #cbd5e1;
      color: #334155;
      font-size: 10px;
    }
    .data-table tr {
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
    .data-table tr:nth-child(even) {
      background: #ffffff;
    }

    .leaders-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-top: 4px;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
    .leader-col {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 4px;
      padding: 6px 8px;
    }
    .leader-name {
      font-weight: 700;
      font-size: 11px;
      color: #0f172a;
    }
    .leader-role {
      font-size: 9px;
      color: #6d28d9;
      font-weight: 600;
      margin-bottom: 2px;
    }
    .leader-desc {
      font-size: 9.5px;
      color: #475569;
      line-height: 1.35;
    }

    .protocol-box {
      background-color: #f8fafc;
      border: 1px solid #cbd5e1;
      border-top: 2.5px solid #6d28d9;
      padding: 7px 12px;
      margin: 8px 0 5px 0;
      border-radius: 4px;
      font-size: 10px;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
      -webkit-column-break-inside: avoid !important;
    }
    .footer {
      margin-top: 8px;
      font-size: 8.5px;
      color: #64748b;
      text-align: center;
      border-top: 1px solid #e2e8f0;
      padding-top: 5px;
      line-height: 1.35;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }

    .page-break {
      display: block;
      clear: both;
    }

    @media print {
      body {
        padding: 0;
        margin: 0;
      }
      .no-print {
        display: none !important;
      }
      .page-break {
        page-break-before: always !important;
        break-before: page !important;
      }
      .section-box, .kpi-grid, .leaders-grid, .protocol-box, .header, .data-table, tr, .footer {
        break-inside: avoid !important;
        page-break-inside: avoid !important;
        -webkit-column-break-inside: avoid !important;
      }
    }
  </style>
</head>
<body>
  <div class="no-print" style="margin-bottom: 12px; text-align: right;">
    <button id="print-pdf-btn" type="button" style="background: #6d28d9; color: white; border: none; padding: 8px 18px; border-radius: 20px; font-weight: bold; cursor: pointer; font-size: 12.5px;">Print / Save as PDF</button>
  </div>

  <div class="header">
    <div>
      <div class="brand">EXPEDITE INFORMATICS</div>
      <div class="subtitle">Enterprise Consulting &bull; Cloud Architecture &bull; Cybersecurity</div>
      <div class="doc-badge">OFFICIAL CORPORATE CAPABILITY STATEMENT</div>
    </div>
    <div style="text-align: right; font-size: 10.5px; color: #64748b; line-height: 1.45;">
      <div><strong>Date:</strong> ${executionDate}</div>
      <div><strong>Incorporation:</strong> 21/09/2012 (September 21, 2012)</div>
      <div><strong>CIN:</strong> U72900PN2012PTC144820</div>
      <div><strong>GSTIN:</strong> 27AADCE4418L1ZI</div>
      <div><strong>PAN / IEC:</strong> AADCE4418L</div>
      <div><strong>D-U-N-S:</strong> 872631404</div>
      <div><strong>UDYAM:</strong> UDYAM-MH-26-0414789</div>
    </div>
  </div>

  <h1>${legalName}</h1>
  <div class="tagline-bar">
    Deterministic Cloud Architecture, Zero-Trust Cybersecurity &bull; Pune Engineering HQ &bull; Established ${foundingYear}
  </div>

  <!-- 1. Operational Overview -->
  <div class="section-box" style="border-top-color: #0284c7;">
    <h3>1. Corporate &amp; Engineering Delivery Overview</h3>
    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">Incorporated</div>
        <div class="kpi-val" style="color:#6d28d9;">Est. ${foundingYear}</div>
        <div class="kpi-sub">Software Roots to Cloud &amp; AI</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Delivery Model</div>
        <div class="kpi-val" style="color:#0284c7;">Principal-Led</div>
        <div class="kpi-sub">Core Architects + Vetted Specialists</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Modeled FinOps</div>
        <div class="kpi-val" style="color:#10b981;">25–45%</div>
        <div class="kpi-sub">Typical Eligible Compute Reduction</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Data Boundary</div>
        <div class="kpi-val" style="color:#f59e0b;">Client-VPC</div>
        <div class="kpi-sub">&lt; 4h Advisory &bull; &lt; 15m P1 SRE</div>
      </div>
    </div>
  </div>

  <!-- 2. Corporate Identity -->
  <div class="section-box" style="border-top-color: #6d28d9;">
    <h3>2. Corporate Entity &amp; Legal Registrations</h3>
    <table class="data-table">
      <tr>
        <th style="width:25%;">Legal Entity Name</th>
        <td style="width:25%;">${legalName}</td>
        <th style="width:25%;">Corporate Identity No (CIN)</th>
        <td style="width:25%;">${cin}</td>
      </tr>
      <tr>
        <th>Date of Incorporation</th>
        <td>${incorpDmy} (${incorpLong} &bull; ${roc})</td>
        <th>GSTIN Tax Registration</th>
        <td>${gstin}</td>
      </tr>
      <tr>
        <th>Corporate PAN (Income Tax)</th>
        <td>${pan}</td>
        <th>Foreign Trade Code (IEC)</th>
        <td>${iec}</td>
      </tr>
      <tr>
        <th>MSME Registration</th>
        <td>${udyam}</td>
        <th>Jurisdictional Authority</th>
        <td>Registrar of Companies, Pune (MH)</td>
      </tr>
      <tr>
        <th>Global D-U-N-S Identifier</th>
        <td colspan="3">${duns} (Dun &amp; Bradstreet Verified)</td>
      </tr>
      <tr>
        <th>Global Engineering HQ</th>
        <td colspan="3">${hqFull}</td>
      </tr>
      <tr>
        <th>European Coordination Desk</th>
        <td colspan="3">Operated remotely from Pune Engineering HQ (EU VPCs: eu-south-1 Milan &amp; eu-central-1 Frankfurt)</td>
      </tr>
      <tr>
        <th>Principal Advisory &amp; Inquiries</th>
        <td colspan="3">${phone} &bull; ${email} &bull; ${domain}</td>
      </tr>
    </table>
  </div>

  <!-- 3. Core Practice Pillars -->
  <div class="section-box" style="border-top-color: #0284c7;">
    <h3>3. Core Competencies &amp; ${svcCount} Practice Pillars</h3>
    <p><strong>Cloud, Platform Engineering &amp; SRE:</strong> Kubernetes cluster engineering (EKS, GKE, AKS), Karpenter node consolidation, Spot/Graviton instance weighting, and Crossplane/Terraform multi-cloud IaC.</p>
    <p><strong>Cybersecurity &amp; Zero-Trust Readiness:</strong> Workload attestation (SPIFFE/SPIRE), HashiCorp Vault dynamic secret leases, CERT-In 6-hour incident playbooks, and NIST SP 800-207 network isolation.</p>
    <p><strong>Data Fabrics &amp; Agentic AI:</strong> Debezium CDC streaming into Apache Iceberg ACID tables, low-latency ClickHouse analytics, and deterministic LangGraph workflows behind PII Prompt Firewalls.</p>
    <p><strong>Modernization &amp; Quality Engineering:</strong> Staged Strangler Fig monolith extraction via Envoy Gateway (RTO &lt; 45s target), Playwright/Pact automated PR gates, and Core Web Vitals optimization.</p>
  </div>

  <!-- 4. Industry Verticals -->
  <div class="section-box" style="border-top-color: #f59e0b;">
    <h3>4. Specialized Industry Vertical Solutions</h3>
    <p><strong>BFSI &amp; FinTech:</strong> High-throughput payment clearing, ISO 20022 message alignment, and dual-write staged ledger cutover.</p>
    <p><strong>Healthcare &amp; MedTech:</strong> HIPAA-aligned air-gapped EHRs, FHIR interoperability pipelines, and encrypted patient data boundaries.</p>
    <p><strong>Enterprise SaaS &amp; Retail:</strong> Multi-tenant isolation, automated resource metering, flash-sale elastic auto-scaling, and sub-second checkouts.</p>
    <p><strong>Manufacturing &amp; Logistics:</strong> Air-gapped factory-floor SCADA telemetry, edge MQTT gateways, and cross-border fleet tracking.</p>
  </div>

  <!-- Page Break for 2-Page Executive Capability Statement -->
  <div class="page-break"></div>

  <!-- 5. Leadership Team -->
  <div class="section-box" style="border-top-color: #10b981;">
    <h3>5. Principal Architects &amp; Leadership Pedigree</h3>
    <div class="leaders-grid">
      <div class="leader-col">
        <div class="leader-name">Sayaji Patil</div>
        <div class="leader-role">Founder, Director &amp; CEO</div>
        <div class="leader-desc">15+ years in strategic enterprise IT delivery. Master in Personnel Management (MPM), championing human-centric organizational agility and director-led accountability.</div>
      </div>
      <div class="leader-col">
        <div class="leader-name">Hambirrao Patil</div>
        <div class="leader-role">Co-founder, Director &amp; CTO</div>
        <div class="leader-desc">Principal Cloud Architect with 15+ years in high-concurrency cloud systems, multi-cloud Kubernetes meshes, and autonomous SRE. Final technical authority.</div>
      </div>
      <div class="leader-col">
        <div class="leader-name">Sheetal Shinde</div>
        <div class="leader-role">VP &bull; Customer Success &amp; Quality</div>
        <div class="leader-desc">10+ years directing service delivery quality and Quality Management Systems (QMS). Oversees production readiness audits and stakeholder SLAs.</div>
      </div>
    </div>
  </div>

  <!-- 6. Standards & Engagement Models -->
  <div class="section-box" style="border-top-color: #6d28d9;">
    <h3>6. Engagement Frameworks &amp; Standard Delivery Timelines</h3>
    <table class="data-table">
      <tr>
        <th style="width:25%;">Engagement Window</th>
        <th style="width:48%;">Scope &amp; Technical Execution</th>
        <th style="width:27%;">Key Deliverable / SLA</th>
      </tr>
      <tr>
        <td><strong>1–2 Weeks Sprint</strong><br><span style="font-size:9.5px; color:#6d28d9; font-weight:600;">Rapid Audit</span></td>
        <td>Inventory audit, orphaned compute scrubbing, baseline vulnerability scan, and high-impact cost reduction plan.</td>
        <td><strong style="color:#10b981;">Action Plan + IaC Scripts</strong></td>
      </tr>
      <tr>
        <td><strong>4–8 Weeks Transition</strong><br><span style="font-size:9.5px; color:#0284c7; font-weight:600;">Modernization</span></td>
        <td>Karpenter autoscaling rollout, Debezium CDC database replication, and zero-trust SPIFFE/SPIRE attestation mesh.</td>
        <td><strong style="color:#10b981;">Tested Production Cutover</strong></td>
      </tr>
      <tr>
        <td><strong>Managed Retainer</strong><br><span style="font-size:9.5px; color:#f59e0b; font-weight:600;">Principal SRE</span></td>
        <td>Managed incident response (&lt; 15m P1 escalation SLA), scheduled DR failover drills, and continuous compliance telemetry.</td>
        <td><strong style="color:#10b981;">Up to 99.99% HA Target (Scoped)</strong></td>
      </tr>
    </table>
    <p style="margin-top:5px; font-size:10px; color:#475569;">
      <strong>Architecture Compliance Baseline:</strong> Engineered for ISO/IEC 27001 &amp; SOC 2 Type II Readiness (independent registrar/CPA audit engaged by client) &bull; NIST SP 800-207 Zero-Trust &bull; Bilateral MNDA with Client IP Ownership under SOW.
    </p>
  </div>

  <div class="protocol-box" style="border-top: 2.5px solid #6d28d9; background: #f8fafc; padding: 8px 12px; border-radius: 4px; margin: 8px 0 5px 0; font-size: 10px;">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
      <div style="font-weight: 800; color: #0f172a; font-size: 10.5px; text-transform: uppercase; letter-spacing: 0.5px;">
        OFFICIAL CORPORATE AUTHENTICITY &amp; DUE DILIGENCE PROTOCOL
      </div>
      <div style="font-size: 9px; font-family: monospace; color: #6d28d9; font-weight: 700;">
        PUBLIC REGISTRY VERIFIABLE
      </div>
    </div>
    <p style="font-size: 10px; color: #334155; margin: 0 0 6px 0; line-height: 1.4;">
      This Capability Statement is an official corporate instrument of <strong>${legalName}</strong> (Incorporated ${incorpDmy} &bull; ${incorpLong}, ${roc}). To protect clients and partners against unauthorized third-party misrepresentation or document forgery, verify authenticity via our official sovereign channels:
    </p>
    <table class="data-table" style="margin-top: 3px; font-size: 9.5px;">
      <tr>
        <th style="width: 26%;">Verification Channel</th>
        <th style="width: 37%;">Sovereign Identifier / Registry</th>
        <th style="width: 37%;">Authenticity Protocol</th>
      </tr>
      <tr>
        <td><strong>Canonical Web Dossier</strong></td>
        <td><code>expediteinformatics.com/company-profile.html</code></td>
        <td>Official capability statements are valid only when cross-referenced with this TLS-encrypted domain.</td>
      </tr>
      <tr>
        <td><strong>Govt. MCA21 Registry</strong></td>
        <td>CIN: <strong>${cin}</strong> (${roc})</td>
        <td>Verify active incorporation and board filings at the Ministry of Corporate Affairs (<code>mca.gov.in</code>).</td>
      </tr>
      <tr>
        <td><strong>D&amp;B Global Directory</strong></td>
        <td>D-U-N-S: <strong>${duns}</strong></td>
        <td>Verify international procurement profile and ESG baseline via Dun &amp; Bradstreet (<code>dnb.com</code>).</td>
      </tr>
      <tr>
        <td><strong>MSME &amp; Foreign Trade</strong></td>
        <td>UDYAM: <strong>${udyam}</strong> &bull; IEC: <strong>${iec}</strong></td>
        <td>National MSME registry (<code>udyamregistration.gov.in</code>) and DGFT foreign trade portal.</td>
      </tr>
      <tr>
        <td><strong>Tax Identification</strong></td>
        <td>GSTIN: <strong>${gstin}</strong> &bull; PAN: <strong>${pan}</strong></td>
        <td>Verified against the GST Portal (<code>services.gst.gov.in</code>) and Income Tax Department.</td>
      </tr>
      <tr>
        <td><strong>Authorized Communications</strong></td>
        <td><code>${email}</code> &bull; ${phone}</td>
        <td>Proposals, MSAs, and NDAs are legally binding exclusively when issued from <code>@expediteinformatics.com</code>.</td>
      </tr>
    </table>
  </div>

  <div class="footer">
    ${legalName} &copy; ${new Date().getFullYear()} &bull; CIN: ${cin} &bull; ${hqShort} &bull; Direct SRE Hotline: ${phone} &bull; ${email}
  </div>
</body>
</html>`;

    const printWin = window.open('', '_blank');
    if (printWin) {
      printWin.document.write(pdfHtml);
      printWin.document.close();
      const printBtn = printWin.document.getElementById('print-pdf-btn');
      if (printBtn) {
        printBtn.addEventListener('click', function () {
          printWin.focus();
          printWin.print();
        });
      }
    } else {
      const blob = new Blob([pdfHtml], { type: 'text/html' });
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'Expedite_Informatics_Official_Company_Profile.html';
      document.body.appendChild(link);
      link.click();
      link.remove();
    }
  };
})();
