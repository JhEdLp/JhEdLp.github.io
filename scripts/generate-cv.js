// ─────────────────────────────────────────────────────────────────────────────
// Jhon Edinson Lopez Duran — Academic CV Generator
// Stack: Node.js + docx (npm install docx)
// Usage: npm run build  →  Jhon_Lopez_CV.docx → ../files/Jhon_Lopez_CV.pdf
// Then convert to PDF with LibreOffice:
//   soffice --headless --convert-to pdf Jhon_Lopez_CV.docx
// ─────────────────────────────────────────────────────────────────────────────

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, BorderStyle, WidthType, LevelFormat
} = require('docx');
const fs = require('fs');

const NAVY     = "1B3A6B";
const ACCENT   = "2E6DA4";
const MED_GRAY = "6B7280";
const WHITE    = "FFFFFF";

const noBorder  = { style: BorderStyle.NONE, size: 0, color: WHITE };
const noBorders = { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder };

function sectionHeading(text) {
  return new Paragraph({
    spacing: { before: 180, after: 60 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: NAVY, space: 4 } },
    children: [new TextRun({
      text: text.toUpperCase(), bold: true, size: 24,
      color: NAVY, font: "Calibri", characterSpacing: 40,
    })],
  });
}

function twoCol(left, rightChildren, leftW = 1500, total = 10100) {
  return new Table({
    width: { size: total, type: WidthType.DXA },
    columnWidths: [leftW, total - leftW],
    borders: { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder, insideH: noBorder, insideV: noBorder },
    rows: [new TableRow({ children: [
      new TableCell({
        borders: noBorders,
        width: { size: leftW, type: WidthType.DXA },
        margins: { top: 20, bottom: 20, left: 0, right: 100 },
        children: [new Paragraph({
          alignment: AlignmentType.RIGHT,
          children: [new TextRun({ text: left, size: 20, color: MED_GRAY, font: "Calibri" })],
        })],
      }),
      new TableCell({
        borders: noBorders,
        width: { size: total - leftW, type: WidthType.DXA },
        margins: { top: 20, bottom: 20, left: 120, right: 0 },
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
    spacing: { before: 10, after: 30 },
    children,
  });
}

function pubEntry(authors, year, title, venue) {
  return bullet([
    normal(authors + " ", 20),
    normal(`(${year}). `, 20, MED_GRAY),
    new TextRun({ text: title + ". ", size: 20, font: "Calibri", bold: true }),
    normal(venue + ".", 20, undefined, true),
  ]);
}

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
        size: { width: 11906, height: 16838 },
        margin: { top: 720, right: 900, bottom: 720, left: 900 },
      },
    },
    children: [

      // ── NAME BLOCK ─────────────────────────────────────────────────────────
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { before: 0, after: 60 },
        children: [new TextRun({ text: "Jhon Edinson Lopez Duran", bold: true, size: 56, font: "Calibri", color: NAVY })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { before: 0, after: 60 },
        children: [new TextRun({ text: "Ph.D. Candidate in Computer Science", size: 26, font: "Calibri", color: ACCENT })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { before: 0, after: 60 },
        children: [new TextRun({ text: "Universidad Industrial de Santander · Bucaramanga, Colombia", size: 22, font: "Calibri", color: MED_GRAY })],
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
        alignment: AlignmentType.CENTER, spacing: { before: 40, after: 0 },
        children: [
          normal("jhedlp.github.io", 20, ACCENT),
          normal("  |  ", 20, MED_GRAY),
          normal("Google Scholar: scholar.google.com/citations?user=d1QOBbYAAAAJ", 20, ACCENT),
        ],
      }),
      new Paragraph({
        spacing: { before: 200, after: 80 },
        border: { bottom: { style: BorderStyle.SINGLE, size: 18, color: NAVY, space: 1 } },
        children: [],
      }),

      // ── SUMMARY ─────────────────────────────────────────────────────────────
      sectionHeading("Summary"),
      new Paragraph({
        spacing: { before: 80, after: 60 },
        children: [normal("I work at the intersection of computational imaging and generative models. On the imaging side, I design cameras where optics and algorithms are learned together, and build and calibrate the prototypes myself (phase masks, coded apertures, deformable mirrors). On the generative side, I work on image editing and verification of AI-generated video. Published at IEEE TPAMI, CVPR (2024, 2026 Oral), EMNLP Findings, and IEEE TCI; ICIP 2022 Best Paper.", 21)],
      }),
      new Paragraph({
        spacing: { before: 40, after: 120 },
        children: [bold("Expected graduation: April 2027", 21, ACCENT)],
      }),

      // ── EDUCATION ──────────────────────────────────────────────────────────
      sectionHeading("Education"),
      twoCol("2022 – 2027", [
        p([bold("Ph.D. in Computer Science (expected April 2027)", 22)]),
        p([normal("Universidad Industrial de Santander (UIS)", 21, ACCENT), normal("  ·  Bucaramanga, Colombia", 20, MED_GRAY)]),
        p([normal("Advisor: Prof. Henry Arguello · Dissertation: Optical Privacy System Design to Enhance Human De-identification", 20, undefined, true)],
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

      // ── RESEARCH EXPERIENCE ────────────────────────────────────────────────
      sectionHeading("Research Experience"),
      twoCol("Apr – Oct 2025", [
        p([bold("Research Intern (On-site, two stays)", 22)]),
        p([normal("Rice University", 21, ACCENT), normal("  ·  Houston, TX, USA", 20, MED_GRAY)]),
        p([normal("Computational Imaging Lab · Supervisor: Prof. Ashok Veeraraghavan · Collaboration ongoing", 20, undefined, true)]),
        bullet([normal("Proposed DepthShield: the camera optically encodes scene depth into every photo, so edits that break depth consistency can be detected (IEEE TPAMI 2026). Rice has filed an invention disclosure on it.", 20)]),
        bullet([normal("Co-developed NOWA, an invisible watermark hidden in the null space of the camera optics, used to fingerprint captures and localize tampering (CVPR 2026, Oral).", 20)]),
        bullet([normal("Built and calibrated the phase-mask prototypes used to capture real test data for both projects.", 20)]),
      ]),
      twoCol("2020 – Present", [
        p([bold("Graduate Researcher", 22)]),
        p([normal("HDSP Research Group, Universidad Industrial de Santander", 21, ACCENT), normal("  ·  Bucaramanga, Colombia", 20, MED_GRAY)]),
        bullet([normal("Learned coded apertures, lenses and neural networks jointly for single-image depth, scene captioning and face de-identification.", 20)]),
        bullet([normal("Built coded-aperture, stereo and deformable-mirror setups in the lab, and tested each design on real captures rather than simulation alone.", 20)]),
        bullet([normal("Designed lenses that hide identity at capture time but keep the image useful for the task at hand (CVPR 2024, IEEE TCI 2024, ICIP 2022 Best Paper).", 20)]),
        bullet([normal("Virtual research internship with Prof. Bernard Ghanem (KAUST): MambaStyle, a faster StyleGAN inversion for real-image editing, and SGA, geometric checks for AI-generated educational videos (EMNLP 2026 Findings).", 20)]),
      ]),

      // ── TECHNICAL SKILLS ───────────────────────────────────────────────────
      sectionHeading("Technical Skills"),
      twoCol("Optics & HW", [p([normal("Phase mask / diffractive optical element design · Coded apertures · Deformable mirrors · Optical system calibration · Camera prototyping and real-data capture", 21)])]),
      twoCol("ML / Vision", [p([normal("CNNs, Transformers, GANs (StyleGAN), State-space models (Mamba) · End-to-end differentiable optics · Depth estimation · Image forensics", 21)])]),
      twoCol("Languages",  [p([normal("Python, MATLAB, C++, Julia", 21)])]),
      twoCol("Frameworks", [p([normal("PyTorch, TensorFlow, JAX, OpenCV, NumPy, SciPy", 21)])]),
      twoCol("Tools",      [p([normal("Git, Docker, LaTeX, Linux / HPC clusters", 21)], { spacing: { before: 0, after: 60 } })]),

      // ── PUBLICATIONS ───────────────────────────────────────────────────────
      sectionHeading("Journal Publications"),
      pubEntry("Lopez, J., Vargas, E., Wang, J., Khan, S. S., Arguello, H., & Veeraraghavan, A.", "2026",
        "DepthShield: Optical Depth Encoding for Image Tampering Detection",
        "IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI), early access, doi:10.1109/TPAMI.2026.3750903"),
      pubEntry("Arguello, P., Lopez, J., Sanchez, K., Hinojosa, C., Rojas Morales, F., & Arguello, H.", "2024",
        "Learning to Describe Scenes via Privacy-Aware Designed Optical Lens",
        "IEEE Transactions on Computational Imaging, 10, 1069–1079"),
      pubEntry("Lopez, J., Vargas, E., & Arguello, H.", "2024",
        "Depth Estimation from a Single Optical Encoded Image using a Learned Colored-Coded Aperture",
        "IEEE Transactions on Computational Imaging, 10, 752–761"),
      pubEntry("Lopez, J. et al.", "2021",
        "Efficient Subspace Clustering of Hyperspectral Images using Similarity-Constrained Sampling",
        "Journal of Applied Remote Sensing, 15(3), 036507"),

      sectionHeading("Conference Proceedings"),
      pubEntry("Lopez, J., Hinojosa, C., & Ghanem, B.", "2026",
        "SGA: Plug & Play Geometric Verification for Educational Video Synthesis",
        "Findings of the Association for Computational Linguistics: EMNLP 2026, pp. 9533–9549"),
      pubEntry("Vargas, E., Lopez, J., Arguello, H., & Veeraraghavan, A.", "2026",
        "NOWA: Null-space Optical Watermark for Invisible Capture Fingerprinting and Tamper Localization [Oral]",
        "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)"),
      pubEntry("Lopez, J., Hinojosa, C., Arguello, H., & Ghanem, B.", "2024",
        "Privacy-Preserving Optics for Enhancing Protection in Face De-identification",
        "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR), pp. 12120–12129"),
      pubEntry("Lopez, J., Vargas, E., Jerez, A., & Arguello, H.", "2024",
        "Low-Cost Stereoscopic Optical-Coding Design for Depth Estimation Using End-to-End Optimization",
        "ECCV Workshops (9), pp. 415–430"),
      pubEntry("Perez, F., Lopez, J., & Arguello, H.", "2024",
        "Privacy-Preserving Deep Learning Using Deformable Operators for Secure Task Learning",
        "IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pp. 5980–5984"),
      pubEntry("Arias, K. et al.", "2023",
        "SDI-PixCar: Single Snapshot Compressive Spectral Depth Imaging via Pixeled Carrier",
        "LatinX in AI Workshop (NeurIPS)"),
      pubEntry("Arguello, P., Lopez, J. et al.", "2022",
        "Optics Lens Design for Privacy-Preserving Scene Captioning [Best Paper Award]",
        "IEEE International Conference on Image Processing (ICIP), pp. 3551–3555"),
      pubEntry("Lopez, J. et al.", "2022",
        "Depth Estimation Using a Monocular Encoded Acquisition System",
        "Latin American Conference on Computational Photography (CLICAP)"),
      pubEntry("Lopez, J. et al.", "2021",
        "Fast Subspace Clustering Algorithm with Efficient Similarity-Constrained Sampling for Hyperspectral Images",
        "IEEE Machine Learning for Signal Processing Workshop (MLSP), pp. 1–6"),

      sectionHeading("Preprints"),
      pubEntry("Lopez, J., Hinojosa, C., Arguello, H., & Ghanem, B.", "2025",
        "MambaStyle: Efficient StyleGAN Inversion for Real Image Editing with State-Space Models", "arXiv:2505.15822"),

      // ── PATENTS ────────────────────────────────────────────────────────────
      sectionHeading("Patents"),
      bullet([
        new TextRun({ text: "Optical depth encoding for image tampering detection (DepthShield). ", size: 20, font: "Calibri", bold: true }),
        normal("Invention disclosure filed with Rice University, 2025. Inventors: Lopez, J., Vargas, E., Veeraraghavan, A., et al.", 20),
      ]),

      // ── HONORS & AWARDS ────────────────────────────────────────────────────
      sectionHeading("Honors & Awards"),
      twoCol("2022", [p([
        new TextRun({ text: "Best Paper Award", bold: true, size: 22, font: "Calibri", color: ACCENT }),
        normal("  –  IEEE International Conference on Image Processing (ICIP 2022)", 21),
      ])]),
      twoCol("2020 – 2026", [p([bold("Merit-Based Graduate & Doctoral Fellowships", 22), normal("  –  Universidad Industrial de Santander", 21, MED_GRAY)])]),
      twoCol("2015 – 2020", [p([bold("Ser Pilo Paga Scholarship", 22), normal("  –  ICETEX (national merit scholarship, Colombia)", 21, MED_GRAY)],
        { spacing: { before: 0, after: 60 } })]),

    ],
  }],
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync("Jhon_Lopez_CV.docx", buf);
  console.log("Done");
});
