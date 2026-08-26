// ─────────────────────────────────────────────────────────────────────────────
// Jhon Edinson López Durán — Academic CV Generator
// Stack: Node.js + docx (npm install docx)
// Usage: node cv.js  →  produces Jhon_Lopez_CV.docx
// Then convert to PDF with LibreOffice:
//   soffice --headless --convert-to pdf Jhon_Lopez_CV.docx
// ─────────────────────────────────────────────────────────────────────────────

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, BorderStyle, WidthType, LevelFormat
} = require('docx');
const fs = require('fs');

// ── Color palette ─────────────────────────────────────────────────────────────
const NAVY     = "1B3A6B";
const ACCENT   = "2E6DA4";
const MED_GRAY = "6B7280";
const WHITE    = "FFFFFF";

const noBorder  = { style: BorderStyle.NONE, size: 0, color: WHITE };
const noBorders = { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder };

// ── Helpers ───────────────────────────────────────────────────────────────────

function sectionHeading(text) {
  return new Paragraph({
    spacing: { before: 280, after: 80 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: NAVY, space: 4 } },
    children: [new TextRun({
      text: text.toUpperCase(), bold: true, size: 24,
      color: NAVY, font: "Calibri", characterSpacing: 40,
    })],
  });
}

function twoCol(left, rightChildren, leftW = 1500, total = 9360) {
  return new Table({
    width: { size: total, type: WidthType.DXA },
    columnWidths: [leftW, total - leftW],
    borders: {
      top: noBorder, bottom: noBorder, left: noBorder,
      right: noBorder, insideH: noBorder, insideV: noBorder,
    },
    rows: [new TableRow({ children: [
      new TableCell({
        borders: noBorders,
        width: { size: leftW, type: WidthType.DXA },
        margins: { top: 40, bottom: 40, left: 0, right: 100 },
        children: [new Paragraph({
          alignment: AlignmentType.RIGHT,
          children: [new TextRun({ text: left, size: 20, color: MED_GRAY, font: "Calibri" })],
        })],
      }),
      new TableCell({
        borders: noBorders,
        width: { size: total - leftW, type: WidthType.DXA },
        margins: { top: 40, bottom: 40, left: 120, right: 0 },
        children: rightChildren,
      }),
    ]})],
  });
}

function p(children, opts = {}) {
  return new Paragraph({ spacing: { before: 30, after: 30 }, children, ...opts });
}

function bold(text, size = 22, color = undefined) {
  return new TextRun({ text, bold: true, size, font: "Calibri", ...(color ? { color } : {}) });
}

function normal(text, size = 21, color = undefined, italics = false) {
  return new TextRun({ text, size, font: "Calibri", italics, ...(color ? { color } : {}) });
}

function bullet(children) {
  return new Paragraph({
    numbering: { reference: "cv-bullets", level: 0 },
    spacing: { before: 40, after: 60 },
    children,
  });
}

// pubEntry(authors, year, title, venue)
function pubEntry(authors, year, title, venue) {
  return bullet([
    normal(authors + " ", 20),
    normal(`(${year}). `, 20, MED_GRAY),
    new TextRun({ text: title + ". ", size: 20, font: "Calibri", bold: true }),
    normal(venue + ".", 20, undefined, true),
  ]);
}

// ── Document ──────────────────────────────────────────────────────────────────

const doc = new Document({
  numbering: {
    config: [{
      reference: "cv-bullets",
      levels: [{
        level: 0, format: LevelFormat.BULLET, text: "\u2022",
        alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 480, hanging: 280 } } },
      }],
    }],
  },
  styles: { default: { document: { run: { font: "Calibri", size: 22 } } } },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 }, // A4
        margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 },
      },
    },
    children: [

      // ── NAME BLOCK ───────────────────────────────────────────────────────────
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { before: 0, after: 60 },
        children: [new TextRun({
          text: "Jhon Edinson López Durán", bold: true, size: 56, font: "Calibri", color: NAVY,
        })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { before: 0, after: 60 },
        children: [new TextRun({
          text: "Ph.D. Candidate in Computer Science", size: 26, font: "Calibri", color: ACCENT,
        })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { before: 0, after: 60 },
        children: [new TextRun({
          text: "Universidad Industrial de Santander · Bucaramanga, Colombia",
          size: 22, font: "Calibri", color: MED_GRAY,
        })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { before: 0, after: 0 },
        children: [
          normal("+57 300 778 9005", 20),
          normal("  |  ", 20, MED_GRAY),
          normal("jeld1207@gmail.com", 20, ACCENT),
          normal("  |  ", 20, MED_GRAY),
          normal("jhon2208456@correo.uis.edu.co", 20, ACCENT),
        ],
      }),
      new Paragraph({
        spacing: { before: 200, after: 80 },
        border: { bottom: { style: BorderStyle.SINGLE, size: 18, color: NAVY, space: 1 } },
        children: [],
      }),

      // ── RESEARCH INTERESTS ───────────────────────────────────────────────────
      sectionHeading("Research Interests"),
      new Paragraph({
        spacing: { before: 80, after: 160 },
        children: [new TextRun({
          text: "Computational imaging · Optical computing · Deep learning for image processing · Privacy-preserving vision · Compressive spectral imaging · Generative models for image editing · Hyperspectral image analysis · AI model evaluation & benchmark design",
          size: 21, font: "Calibri", italics: true, color: MED_GRAY,
        })],
      }),

      // ── EDUCATION ────────────────────────────────────────────────────────────
      sectionHeading("Education"),
      twoCol("2022 – Present", [
        p([bold("Ph.D. Candidate in Computer Science", 22)]),
        p([normal("Universidad Industrial de Santander (UIS)", 21, ACCENT), normal("  ·  Bucaramanga, Colombia", 20, MED_GRAY)]),
        p([normal("Dissertation focus: Computational optics and deep learning for privacy-preserving vision systems", 20, undefined, true)],
          { spacing: { before: 0, after: 60 } }),
      ]),
      twoCol("2020 – 2022", [
        p([bold("M.Sc. in Computer Science", 22)]),
        p([normal("Universidad Industrial de Santander (UIS)", 21, ACCENT), normal("  ·  Bucaramanga, Colombia", 20, MED_GRAY)],
          { spacing: { before: 0, after: 60 } }),
      ]),
      twoCol("2015 – 2020", [
        p([bold("B.Sc. in Computer Science", 22)]),
        p([normal("Universidad Industrial de Santander (UIS)", 21, ACCENT), normal("  ·  Bucaramanga, Colombia", 20, MED_GRAY)],
          { spacing: { before: 0, after: 80 } }),
      ]),

      // ── RESEARCH EXPERIENCE ──────────────────────────────────────────────────
      sectionHeading("Research Experience"),
      twoCol("Apr – Oct 2025", [
        p([bold("Research Intern", 22)]),
        p([normal("Rice University", 21, ACCENT), normal("  ·  Houston, TX, USA (On-site)", 20, MED_GRAY)]),
        p([normal("Computational Imaging Lab · Supervisor: Prof. Ashok Veeraraghavan", 20, undefined, true)]),
        p([
          normal("Developed optical watermarking methods for image capture fingerprinting and tamper localization. This collaboration resulted in the paper NOWA, accepted as an ", 20),
          normal("oral presentation at CVPR 2026", 20, ACCENT),
          normal(".", 20),
        ], { spacing: { before: 0, after: 60 } }),
      ]),

      // ── HONORS & AWARDS ──────────────────────────────────────────────────────
      sectionHeading("Honors & Awards"),
      twoCol("2023 – 2026", [p([bold("Merit-Based Doctoral Fellowship", 22), normal("  –  Universidad Industrial de Santander", 21, MED_GRAY)])]),
      twoCol("2022", [p([
        new TextRun({ text: "Best Paper Award", bold: true, size: 22, font: "Calibri", color: ACCENT }),
        normal("  –  IEEE International Conference on Image Processing (ICIP 2022)", 21),
      ])]),
      twoCol("2020 – 2022", [p([bold("Merit-Based Graduate Fellowship", 22), normal("  –  Universidad Industrial de Santander", 21, MED_GRAY)])]),
      twoCol("2015 – 2020", [p([bold("Ser Pilo Paga Scholarship", 22), normal("  –  ICETEX (National merit scholarship, Colombia)", 21, MED_GRAY)],
        { spacing: { before: 0, after: 60 } })]),

      // ── TECHNICAL SKILLS ─────────────────────────────────────────────────────
      sectionHeading("Technical Skills"),
      twoCol("Languages",  [p([normal("Python, MATLAB, C++, Julia", 21)])]),
      twoCol("Frameworks", [p([normal("PyTorch, TensorFlow, JAX, OpenCV, NumPy, SciPy", 21)])]),
      twoCol("CS Domains", [p([normal("Algorithms & complexity · Computer vision · Deep learning systems · Signal processing · Distributed computing · Databases · Computer networks · Cybersecurity fundamentals", 21)])]),
      twoCol("Tools",      [p([normal("Git, Docker, LaTeX, Linux/HPC cluster environments", 21)], { spacing: { before: 0, after: 60 } })]),

      // ── PREPRINTS ────────────────────────────────────────────────────────────
      sectionHeading("Preprints"),
      pubEntry(
        "Lopez, J., Hinojosa, C., Arguello, H., & Ghanem, B.",
        "2025",
        "MambaStyle: Efficient StyleGAN Inversion for Real Image Editing with State-Space Models",
        "arXiv:2505.15822"
      ),

      // ── JOURNAL PUBLICATIONS ─────────────────────────────────────────────────
      sectionHeading("Journal Publications"),
      pubEntry(
        "Arguello, P., Lopez, J., Sanchez, K., Hinojosa, C., Rojas Morales, F., & Arguello, H.",
        "2024",
        "Learning to Describe Scenes via Privacy-Aware Designed Optical Lens",
        "IEEE Transactions on Computational Imaging, 10, 1069–1079"
      ),
      pubEntry(
        "Lopez, J., Vargas, E., & Arguello, H.",
        "2024",
        "Depth Estimation from a Single Optical Encoded Image using a Learned Colored-Coded Aperture",
        "IEEE Transactions on Computational Imaging, 10, 752–761"
      ),
      pubEntry(
        "Lopez, J. et al.",
        "2021",
        "Efficient Subspace Clustering of Hyperspectral Images using Similarity-Constrained Sampling",
        "Journal of Applied Remote Sensing, 15(3), 036507"
      ),

      // ── CONFERENCE PROCEEDINGS ───────────────────────────────────────────────
      sectionHeading("Conference Proceedings"),
      pubEntry(
        "Vargas, E., Lopez, J., Arguello, H., & Veeraraghavan, A.",
        "2026",
        "NOWA: Null-space Optical Watermark for Invisible Capture Fingerprinting and Tamper Localization [Oral]",
        "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)"
      ),
      pubEntry(
        "Lopez, J., Hinojosa, C., Arguello, H., & Ghanem, B.",
        "2024",
        "Privacy-Preserving Optics for Enhancing Protection in Face De-identification",
        "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR), pp. 12120–12129"
      ),
      pubEntry(
        "Lopez, J., Vargas, E., Jerez, A., & Arguello, H.",
        "2024",
        "Low-Cost Stereoscopic Optical-Coding Design for Depth Estimation Using End-to-End Optimization",
        "ECCV Workshops (9), pp. 415–430"
      ),
      pubEntry(
        "Perez, F., Lopez, J., & Arguello, H.",
        "2024",
        "Privacy-Preserving Deep Learning Using Deformable Operators for Secure Task Learning",
        "IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pp. 5980–5984"
      ),
      pubEntry(
        "Arias, K. et al.",
        "2023",
        "SDI-PixCar: Single Snapshot Compressive Spectral Depth Imaging via Pixeled Carrier",
        "LatinX in AI Workshop (NeurIPS)"
      ),
      pubEntry(
        "Arguello, P., Lopez, J. et al.",
        "2022",
        "Optics Lens Design for Privacy-Preserving Scene Captioning",
        "IEEE International Conference on Image Processing (ICIP), pp. 3551–3555"
      ),
      pubEntry(
        "Lopez, J. et al.",
        "2022",
        "Depth Estimation Using a Monocular Encoded Acquisition System",
        "Latin American Conference on Computational Photography (CLICAP)"
      ),
      pubEntry(
        "Lopez, J. et al.",
        "2021",
        "Fast Subspace Clustering Algorithm with Efficient Similarity-Constrained Sampling for Hyperspectral Images",
        "IEEE Machine Learning for Signal Processing Workshop (MLSP), pp. 1–6"
      ),
      pubEntry(
        "Lopez, J. et al.",
        "2018",
        "Numerical Solution of Laplace's Equation for the Magnetic Scalar Potential in the SARA Model",
        "XXVII National Congress of Physics, Colombia"
      ),

      // ── FOOTER ───────────────────────────────────────────────────────────────
      new Paragraph({
        spacing: { before: 400, after: 0 },
        border: { top: { style: BorderStyle.SINGLE, size: 6, color: "CCCCCC", space: 4 } },
        alignment: AlignmentType.CENTER,
        children: [normal("Jhon Edinson López Durán  ·  Ph.D. Candidate, Universidad Industrial de Santander", 18, MED_GRAY)],
      }),

    ],
  }],
});

// ── Output ────────────────────────────────────────────────────────────────────
Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync("Jhon_Lopez_CV.docx", buf);
  console.log("✓  Jhon_Lopez_CV.docx generated successfully");
});
