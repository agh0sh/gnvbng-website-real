// Generates minimal, valid placeholder PDFs for the GNVBNG site.
// Run: node scripts/gen-pdfs.mjs  (idempotent)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = join(process.cwd(), "public", "files");
mkdirSync(outDir, { recursive: true });

function esc(s) {
  return s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function buildPdf(title, lines) {
  const streamLines = [
    `BT /F1 26 Tf 72 720 Td (${esc(title)}) Tj ET`,
    "BT /F1 12 Tf 72 696 Td (Gainesville Bengali Association - Placeholder document.) Tj ET",
  ];
  let y = 660;
  for (const line of lines) {
    streamLines.push(`BT /F1 12 Tf 72 ${y} Td (${esc(line)}) Tj ET`);
    y -= 22;
  }
  const stream = streamLines.join("\n");

  const objects = [
    null,
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = new Array(objects.length).fill(0);
  for (let i = 1; i < objects.length; i++) {
    offsets[i] = pdf.length;
    pdf += `${i} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
  for (let i = 1; i < objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;
  return pdf;
}

const files = [
  {
    name: "bylaws.pdf",
    title: "GNVBNG Bylaws",
    lines: [
      "This is a placeholder PDF for the Gainesville Bengali",
      "Association bylaws. Replace this file with the official",
      "bylaws document before deploying.",
    ],
  },
  {
    name: "kumirdanga-2025.pdf",
    title: "Kumirdanga 2025",
    lines: [
      "Annual magazine of the Gainesville Bengali Association.",
      "Placeholder edition - replace with the real 2025 issue.",
    ],
  },
  {
    name: "kumirdanga-2024.pdf",
    title: "Kumirdanga 2024",
    lines: [
      "Annual magazine of the Gainesville Bengali Association.",
      "Placeholder edition - replace with the real 2024 issue.",
    ],
  },
  {
    name: "kumirdanga-2023.pdf",
    title: "Kumirdanga 2023",
    lines: [
      "Annual magazine of the Gainesville Bengali Association.",
      "Placeholder edition - replace with the real 2023 issue.",
    ],
  },
  {
    name: "kumirdanga-2019.pdf",
    title: "Kumirdanga 2019",
    lines: [
      "Annual magazine of the Gainesville Bengali Association.",
      "Placeholder edition - replace with the real 2019 issue.",
    ],
  },
];

for (const f of files) {
  const pdf = buildPdf(f.title, f.lines);
  writeFileSync(join(outDir, f.name), pdf, "utf8");
  console.log(`wrote public/files/${f.name} (${pdf.length} bytes)`);
}
console.log("Done.");
