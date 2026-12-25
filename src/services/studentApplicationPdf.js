import { jsPDF } from 'jspdf';

const PAGE_WIDTH = 210;
const PAGE_HEIGHT = 297;
const MARGIN = 16;
const NAVY = [20, 43, 61];
const EMERALD = [18, 111, 84];
const MUTED = [100, 116, 139];
const PALE_GREEN = [238, 247, 242];
const BORDER = [220, 230, 225];

let schoolLogoPromise;

function loadSchoolLogo() {
  if (!schoolLogoPromise) {
    const baseUrl = import.meta.env?.BASE_URL || '/';
    schoolLogoPromise = fetch(`${baseUrl}srijon-school-logo.jpg`)
      .then((response) => {
        if (!response.ok) throw new Error('স্কুলের লোগো লোড করা যায়নি। আবার চেষ্টা করুন।');
        return response.arrayBuffer();
      })
      .then((buffer) => new Uint8Array(buffer))
      .catch(() => {
        schoolLogoPromise = undefined;
        throw new Error('স্কুলের লোগো লোড করা যায়নি। আবার চেষ্টা করুন।');
      });
  }
  return schoolLogoPromise;
}

function clean(value, fallback = 'Not provided') {
  return typeof value === 'string' && value.trim() ? value.trim() : fallback;
}

function printableDate(value) {
  if (!value) return 'Not provided';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Not provided';
  return new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }).format(date);
}

function safeFilenamePart(value) {
  return clean(value, 'student')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'student';
}

function drawHeader(pdf, schoolLogo) {
  pdf.setFillColor(...NAVY);
  pdf.rect(0, 0, PAGE_WIDTH, 43, 'F');
  pdf.setFillColor(...EMERALD);
  pdf.rect(0, 41, PAGE_WIDTH, 2, 'F');

  const titleX = schoolLogo ? MARGIN + 31 : MARGIN;
  if (schoolLogo) {
    pdf.setFillColor(255, 255, 255);
    pdf.roundedRect(MARGIN, 8, 26, 26, 3, 3, 'F');
    pdf.addImage(schoolLogo, 'JPEG', MARGIN + 1, 9, 24, 24, 'school-logo', 'FAST');
  }

  pdf.setTextColor(255, 255, 255);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(20);
  pdf.text('Srijon School, Rajshahi', titleX, 19);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  pdf.setTextColor(205, 224, 218);
  pdf.text('ADMISSION APPLICATION RECORD', titleX, 28);
  pdf.setTextColor(255, 255, 255);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8);
  pdf.text('RAJSHAHI, BANGLADESH', PAGE_WIDTH - MARGIN, 18, { align: 'right' });
  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(205, 224, 218);
  pdf.text('STUDENT ADMISSIONS', PAGE_WIDTH - MARGIN, 27, { align: 'right' });
}

function drawFooter(pdf, pageNumber, totalPages) {
  const y = PAGE_HEIGHT - 13;
  pdf.setDrawColor(...BORDER);
  pdf.setLineWidth(0.3);
  pdf.line(MARGIN, y - 4, PAGE_WIDTH - MARGIN, y - 4);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7.5);
  pdf.setTextColor(...MUTED);
  pdf.text('Srijon School, Rajshahi · Admission application record', MARGIN, y);
  pdf.text(`${pageNumber} / ${totalPages}`, PAGE_WIDTH - MARGIN, y, { align: 'right' });
}

function drawSectionHeading(pdf, title, y) {
  pdf.setFillColor(...PALE_GREEN);
  pdf.roundedRect(MARGIN, y, PAGE_WIDTH - MARGIN * 2, 9, 2, 2, 'F');
  pdf.setFillColor(...EMERALD);
  pdf.roundedRect(MARGIN, y, 2, 9, 1, 1, 'F');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8);
  pdf.setTextColor(...EMERALD);
  pdf.text(title.toUpperCase(), MARGIN + 6, y + 6);
  return y + 11;
}

function measureRow(pdf, value) {
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9.5);
  const lines = pdf.splitTextToSize(clean(value), PAGE_WIDTH - MARGIN * 2 - 58);
  return { lines, height: Math.max(10.5, 5.5 + lines.length * 4.8) };
}

function drawTableRow(pdf, label, value, y, { highlight = false } = {}) {
  const labelX = MARGIN + 4;
  const valueX = MARGIN + 52;
  const { lines, height: rowHeight } = measureRow(pdf, value);
  if (highlight) {
    pdf.setFillColor(250, 252, 250);
    pdf.rect(MARGIN, y, PAGE_WIDTH - MARGIN * 2, rowHeight, 'F');
  }

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(7.3);
  pdf.setTextColor(...MUTED);
  pdf.text(label.toUpperCase(), labelX, y + 7.2);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9.5);
  pdf.setTextColor(...NAVY);
  pdf.text(lines, valueX, y + 7.2);

  pdf.setDrawColor(...BORDER);
  pdf.setLineWidth(0.2);
  pdf.line(MARGIN, y + rowHeight, PAGE_WIDTH - MARGIN, y + rowHeight);
  return y + rowHeight;
}

function drawStudentPhoto(pdf, photoDataUrl, x, y) {
  const width = 29;
  const height = 34;
  pdf.setFillColor(248, 250, 249);
  pdf.roundedRect(x, y, width, height, 2, 2, 'F');

  if (photoDataUrl) {
    try {
      const format = photoDataUrl.startsWith('data:image/png') ? 'PNG' : photoDataUrl.startsWith('data:image/webp') ? 'WEBP' : 'JPEG';
      const image = pdf.getImageProperties(photoDataUrl);
      const scale = Math.min(width / image.width, height / image.height);
      const imageWidth = image.width * scale;
      const imageHeight = image.height * scale;
      pdf.addImage(photoDataUrl, format, x + (width - imageWidth) / 2, y + (height - imageHeight) / 2, imageWidth, imageHeight, undefined, 'FAST');
    } catch {
      // Keep the document usable when an optional image is unsupported or incomplete.
    }
  }

  pdf.setDrawColor(...BORDER);
  pdf.setLineWidth(0.35);
  pdf.roundedRect(x, y, width, height, 2, 2, 'S');
  if (!photoDataUrl) {
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(7);
    pdf.setTextColor(...MUTED);
    pdf.text('No photo', x + width / 2, y + height / 2, { align: 'center' });
  }
}

export function createStudentApplicationPdf(student, photoDataUrl, schoolLogo) {
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: false });
  drawHeader(pdf, schoolLogo);

  let y = 51;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(7.2);
  pdf.setTextColor(...MUTED);
  pdf.text('APPLICATION ID', MARGIN, y + 4);
  pdf.setFontSize(12);
  pdf.setTextColor(...NAVY);
  pdf.text(clean(student.applicationId), MARGIN, y + 12);

  pdf.setFillColor(...EMERALD);
  pdf.roundedRect(MARGIN, y + 18, 83, 12, 3, 3, 'F');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8.5);
  pdf.setTextColor(255, 255, 255);
  pdf.text(`APPLYING CLASS  ·  ${clean(student.applyingClass)}`, MARGIN + 5, y + 26);

  drawStudentPhoto(pdf, photoDataUrl, PAGE_WIDTH - MARGIN - 29, y - 1);
  const nameWidth = PAGE_WIDTH - MARGIN * 2 - 43;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(7.2);
  pdf.setTextColor(...MUTED);
  pdf.text('STUDENT', MARGIN, y + 37);
  pdf.setFontSize(15);
  pdf.setTextColor(...NAVY);
  const nameLines = pdf.splitTextToSize(clean(student.studentName), nameWidth);
  pdf.text(nameLines.slice(0, 2), MARGIN, y + 45);
  y += nameLines.length > 1 ? 55 : 49;

  const sectionRows = [
    {
      title: 'Student information',
      rows: [
        ['Student full name', clean(student.studentName)],
        ['Date of birth', printableDate(student.dateOfBirth)],
        ['Gender', clean(student.gender)],
        ['Applying class', clean(student.applyingClass)],
      ],
    },
    {
      title: 'Parent / guardian information',
      rows: [
        ["Father's name", clean(student.fatherName)],
        ["Mother's name", clean(student.motherName)],
        ['Guardian phone', clean(student.guardianPhone)],
        ['Email address', clean(student.email)],
      ],
    },
    {
      title: 'Address and application record',
      rows: [
        ['Present address', clean(student.presentAddress)],
        ['Previous school', clean(student.previousSchool)],
        ['Application submitted', printableDate(student.createdAt)],
        ['Last updated', printableDate(student.updatedAt)],
      ],
    },
  ];

  function nextPage() {
    pdf.addPage('a4', 'portrait');
    drawHeader(pdf, schoolLogo);
    return 51;
  }

  const contentBottom = PAGE_HEIGHT - 23;
  for (const section of sectionRows) {
    if (y + 12 + measureRow(pdf, section.rows[0][1]).height > contentBottom) y = nextPage();
    y = drawSectionHeading(pdf, section.title, y);
    section.rows.forEach(([label, value], index) => {
      if (y + measureRow(pdf, value).height > contentBottom) {
        y = nextPage();
        y = drawSectionHeading(pdf, `${section.title} (continued)`, y);
      }
      y = drawTableRow(pdf, label, value, y, { highlight: index % 2 === 1 });
    });
    y += 3;
  }

  const totalPages = pdf.getNumberOfPages();
  for (let page = 1; page <= totalPages; page += 1) {
    pdf.setPage(page);
    drawFooter(pdf, page, totalPages);
  }
  pdf.setPage(1);
  return pdf;
}

export async function downloadStudentApplicationPdf(student, photoDataUrl) {
  const schoolLogo = await loadSchoolLogo();
  const pdf = createStudentApplicationPdf(student, photoDataUrl, schoolLogo);
  const filename = `${safeFilenamePart(student.studentName)}_${safeFilenamePart(student.applicationId)}.pdf`;
  pdf.save(filename);
  return filename;
}
