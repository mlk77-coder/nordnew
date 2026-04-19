import { jsPDF } from "jspdf";

const NAVY: [number, number, number] = [23, 46, 78];
const MINT: [number, number, number] = [54, 211, 153];

export function downloadTrainingCertificate(opts: {
  recipientName: string;
  courseTitle: string;
  certificateId: string;
  completedAt: string;
  score: number;
}) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();

  doc.setFillColor(...NAVY);
  doc.rect(0, 0, pageW, 40, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("NordSafe EHS", pageW / 2, 18, { align: "center" });
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text("Certificate of completion", pageW / 2, 28, { align: "center" });

  doc.setTextColor(40, 40, 40);
  doc.setFontSize(11);
  doc.text("This certifies that", pageW / 2, 55, { align: "center" });

  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...NAVY);
  doc.text(opts.recipientName, pageW / 2, 68, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(60, 60, 60);
  doc.text("has successfully completed the training module", pageW / 2, 78, { align: "center" });

  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...NAVY);
  doc.text(opts.courseTitle, pageW / 2, 90, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  doc.text(`Score: ${opts.score}%  ·  Pass requirement: 80%`, pageW / 2, 100, { align: "center" });
  doc.text(`Certificate ID: ${opts.certificateId}`, pageW / 2, 108, { align: "center" });
  doc.text(`Completed: ${opts.completedAt}`, pageW / 2, 116, { align: "center" });

  doc.setDrawColor(...MINT);
  doc.setLineWidth(0.5);
  doc.line(40, 130, pageW - 40, 130);

  doc.setFontSize(8);
  doc.setTextColor(120, 120, 120);
  doc.text(
    "This certificate confirms completion of the online training module indicated above.",
    pageW / 2,
    200,
    { align: "center", maxWidth: 160 },
  );

  doc.save(`NordSafe-training-${opts.certificateId}.pdf`);
}
