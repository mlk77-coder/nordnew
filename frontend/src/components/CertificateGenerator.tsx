// ═══════════════════════════════════════════════════════
// frontend/src/components/CertificateGenerator.tsx
// يُستدعى من Training.tsx عند الضغط على "Download PDF"
// يفتح الشهادة في tab جديد جاهزة للطباعة
// ═══════════════════════════════════════════════════════
import { Button } from "@mui/material";
import { WorkspacePremiumRounded } from "@mui/icons-material";

interface Props {
  recipientName: string;
  courseName:    string;
  score:         number;
  certificateId: string;
  completedAt:   string;
  validityMonths?: number;
}

export const generateCertificateHTML = ({
  recipientName,
  courseName,
  score,
  certificateId,
  completedAt,
  validityMonths = 12,
}: Props): string => {
  const completionDate = new Date(completedAt).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric",
  });
  const validUntil = new Date(completedAt);
  validUntil.setMonth(validUntil.getMonth() + validityMonths);
  const validUntilStr = validUntil.toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric",
  });

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Certificate — ${certificateId}</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Source+Sans+3:wght@300;400;600;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #e8e4dc; display: flex; align-items: center; justify-content: center; min-height: 100vh; padding: 20px; font-family: 'Source Sans 3', sans-serif; }
  .print-btn { display: block; text-align: center; margin-bottom: 16px; }
  .print-btn button { background: #172E4E; color: white; border: none; padding: 10px 28px; border-radius: 6px; font-size: 14px; font-weight: 600; cursor: pointer; }
  .cert { background: #fdfaf5; width: 900px; min-height: 636px; position: relative; overflow: hidden; box-shadow: 0 8px 40px rgba(0,0,0,0.18); }
  .cert::before { content: ''; position: absolute; inset: 10px; border: 1.5px solid #c9a84c; pointer-events: none; z-index: 10; }
  .cert::after  { content: ''; position: absolute; inset: 14px; border: 0.5px solid #c9a84c; pointer-events: none; z-index: 10; }
  .accent-bar { position: absolute; left: 0; top: 0; bottom: 0; width: 7px; background: linear-gradient(180deg, #172E4E 0%, #36D399 50%, #172E4E 100%); z-index: 5; }
  .header-band { background: #172E4E; padding: 22px 60px 20px 70px; display: flex; align-items: center; justify-content: space-between; position: relative; z-index: 5; }
  .brand-name { font-size: 20px; font-weight: 700; color: white; letter-spacing: 1px; }
  .brand-sub  { font-size: 10px; color: rgba(255,255,255,0.5); letter-spacing: 2px; text-transform: uppercase; margin-top: 1px; }
  .cert-id-label { font-size: 9px; color: rgba(255,255,255,0.45); text-transform: uppercase; letter-spacing: 2px; text-align: right; }
  .cert-id-value { font-family: monospace; font-size: 13px; font-weight: 600; color: #36D399; letter-spacing: 1px; margin-top: 2px; text-align: right; }
  .cert-body { padding: 32px 70px 28px 80px; position: relative; z-index: 5; }
  .cert-title { font-family: 'Playfair Display', serif; font-size: 13px; color: #c9a84c; text-transform: uppercase; letter-spacing: 5px; text-align: center; margin: 10px 0 6px; }
  .cert-headline { font-family: 'Playfair Display', serif; font-size: 38px; font-weight: 700; color: #172E4E; text-align: center; line-height: 1.15; margin: 4px 0 20px; }
  .presented-to { text-align: center; font-size: 12px; color: #8a8a7a; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 8px; }
  .recipient-name { font-family: 'Playfair Display', serif; font-size: 42px; font-weight: 600; color: #172E4E; text-align: center; padding-bottom: 8px; border-bottom: 1px solid #c9a84c; margin: 0 80px 20px; }
  .completion-text { text-align: center; font-size: 14px; color: #5a5a4a; line-height: 1.7; margin-bottom: 20px; font-weight: 300; }
  .completion-text strong { color: #172E4E; font-weight: 600; }
  .course-info { display: flex; justify-content: center; gap: 0; margin: 0 40px 28px; border: 1px solid #e8e0cc; border-radius: 4px; overflow: hidden; }
  .info-cell { flex: 1; padding: 12px 16px; text-align: center; border-right: 1px solid #e8e0cc; }
  .info-cell:last-child { border-right: none; }
  .info-label { font-size: 9px; text-transform: uppercase; letter-spacing: 2px; color: #a0a090; margin-bottom: 5px; }
  .info-value { font-size: 13px; font-weight: 600; color: #172E4E; }
  .score-badge { display: inline-flex; align-items: center; gap: 6px; background: #f0fff8; border: 1px solid #36D399; border-radius: 50px; padding: 4px 14px; font-size: 12px; font-weight: 700; color: #059669; }
  .sig-row { display: flex; align-items: flex-end; justify-content: space-between; margin: 0 20px; padding-top: 16px; border-top: 1px solid #e8e0cc; }
  .sig-line { width: 160px; height: 1px; background: #c9a84c; margin: 0 auto 6px; }
  .sig-name  { font-size: 12px; font-weight: 700; color: #172E4E; text-align: center; }
  .sig-title { font-size: 10px; color: #8a8a7a; letter-spacing: 1px; margin-top: 2px; text-align: center; }
  .seal-text { font-family: 'Playfair Display', serif; font-size: 18px; font-style: italic; color: #172E4E; text-align: center; margin-bottom: 4px; }
  .disclaimer { background: #f5f2eb; padding: 10px 70px 10px 80px; font-size: 8.5px; color: #a0a090; line-height: 1.6; position: relative; z-index: 5; border-top: 1px solid #e8e0cc; }
  @media print {
    body { background: white; padding: 0; }
    .print-btn { display: none; }
    .cert { width: 100%; box-shadow: none; }
    @page { size: A4 landscape; margin: 0; }
  }
</style>
</head>
<body>
<div>
  <div class="print-btn"><button onclick="window.print()">🖨️ Print / Save as PDF</button></div>
  <div class="cert">
    <div class="accent-bar"></div>
    <div class="header-band">
      <div>
        <div class="brand-name">NordSafe EHS</div>
        <div class="brand-sub">Safety Training Platform</div>
      </div>
      <div>
        <div class="cert-id-label">Certificate ID</div>
        <div class="cert-id-value">${certificateId}</div>
      </div>
    </div>
    <div class="cert-body">
      <div class="cert-title">Certificate of Completion</div>
      <div class="cert-headline">Achievement in Safety Training</div>
      <div class="presented-to">This is to certify that</div>
      <div class="recipient-name">${recipientName}</div>
      <div class="completion-text">
        has successfully completed the online training course<br>
        <strong>${courseName}</strong><br>
        and demonstrated sufficient understanding through the required assessments
      </div>
      <div class="course-info">
        <div class="info-cell">
          <div class="info-label">Completion Date</div>
          <div class="info-value">${completionDate}</div>
        </div>
        <div class="info-cell">
          <div class="info-label">Assessment Score</div>
          <div class="info-value"><span class="score-badge">✓ ${score}%</span></div>
        </div>
        <div class="info-cell">
          <div class="info-label">Valid Until</div>
          <div class="info-value">${validUntilStr}</div>
        </div>
        <div class="info-cell">
          <div class="info-label">Issued By</div>
          <div class="info-value">NordSafe EHS</div>
        </div>
      </div>
      <div class="sig-row">
        <div>
          <div class="seal-text">NordSafe EHS</div>
          <div class="sig-line"></div>
          <div class="sig-name">Head of Safety Training</div>
          <div class="sig-title">NordSafe EHS Platform</div>
        </div>
        <div style="text-align:center">
          <svg width="80" height="80" viewBox="0 0 88 88" fill="none">
            <circle cx="44" cy="44" r="40" stroke="#c9a84c" stroke-width="1.5"/>
            <circle cx="44" cy="44" r="35" stroke="#c9a84c" stroke-width="0.5"/>
            <path d="M44 12L47 26L61 22L53 34L66 40L53 46L61 58L47 54L44 68L41 54L27 58L35 46L22 40L35 34L27 22L41 26Z" stroke="#c9a84c" stroke-width="1" fill="#c9a84c" fill-opacity="0.07"/>
            <path d="M34 44L40 50L54 36" stroke="#36D399" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <div style="font-size:8px;color:#a0a090;letter-spacing:1px;margin-top:4px;">OFFICIAL SEAL</div>
        </div>
      </div>
    </div>
    <div class="disclaimer">
      <strong>Disclaimer:</strong> This certificate confirms successful completion of the online training module indicated above and does not constitute regulatory certification or accreditation by any governmental body or standards authority. It does not replace mandatory legal training requirements applicable in your jurisdiction. Certificate validity is subject to the issuing organization's terms of service. · Verify at: nordsafe-ehs.com/verify/${certificateId}
    </div>
  </div>
</div>
</body>
</html>`;
};

// React component — use this button in Training.tsx certificates tab
const CertificateDownloadButton = ({
  recipientName, courseName, score, certificateId, completedAt,
}: Props) => {
  const handleDownload = () => {
    const html = generateCertificateHTML({ recipientName, courseName, score, certificateId, completedAt });
    const blob = new Blob([html], { type: "text/html" });
    const url  = URL.createObjectURL(blob);
    window.open(url, "_blank");
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };

  return (
    <Button
      size="small"
      variant="outlined"
      color="success"
      startIcon={<WorkspacePremiumRounded />}
      onClick={handleDownload}
    >
      Download Certificate
    </Button>
  );
};

export default CertificateDownloadButton;
