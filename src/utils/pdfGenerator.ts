import { jsPDF } from 'jspdf';
import {
  REX_LOGO_DARK_DATA_URI,
  REX_LOGO_HEIGHT,
  REX_LOGO_LIGHT_DATA_URI,
  REX_LOGO_WIDTH,
} from '../data/brandAssets';
import {
  ACCOUNTABILITY_PILLARS,
  AGENCY_INFO,
  ASPIRATIONAL_MILESTONES,
  CHAPTER_01_COPY,
  CHAPTER_02_AUDIT,
  CHAPTER_03_COMPETITORS,
  CHAPTER_05_PILLARS,
  CHAPTER_06_PILLARS,
  CHAPTER_08_DELIVERABLES,
  CHAPTER_NAV,
  CLIENT_PROFILE,
  CLIENT_RESPONSIBILITIES,
  CLOSING_STATEMENT,
  COMMERCIAL_INVESTMENT,
  ENGAGEMENT_TERMS,
  EXCLUSIONS_LIST,
  FOUR_PILLAR_PHILOSOPHY,
  KPI_LIST,
  OPTIONAL_ADDONS,
  ORBITAL_SERVICES,
  PERFORMANCE_DISCLAIMER,
  ROADMAP_PHASES,
  STRATEGY_PILLARS,
} from '../data/proposalData';

export interface PdfGenerationResult {
  doc: jsPDF;
  pageCount: number;
  externalLinks: string[];
  extractedStrings: string[];
}

type RGB = [number, number, number];

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN = 16;
const CONTENT_W = PAGE_W - MARGIN * 2;
const TOP_START_Y = 27;
const BOTTOM_LIMIT_Y = PAGE_H - 21;

const PALETTE: Record<string, RGB> = {
  black: [9, 9, 11],
  charcoal: [20, 20, 24],
  darkBorder: [39, 39, 42],
  crimson: [220, 38, 38],
  brightRed: [239, 68, 68],
  deepRed: [153, 27, 27],
  redTint: [254, 242, 242],
  redBorder: [254, 202, 202],
  white: [255, 255, 255],
  ash: [244, 244, 246],
  zincBorder: [212, 212, 216],
  muted: [82, 82, 91],
  lightMuted: [218, 218, 224],
};

function sanitizePdfText(text: string): string {
  return text.replace(/[\u2013\u2014-]/g, ' ').replace(/\s{2,}/g, ' ').trim();
}

export function buildProposalPdfDocument(): PdfGenerationResult {
  const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
  const externalLinks: string[] = [];
  const extractedStrings: string[] = [];
  const chapterPageMap: Record<string, number> = {};

  const recordText = (text: string) => {
    extractedStrings.push(text);
  };

  const addExternalLink = (x: number, y: number, w: number, h: number, url: string) => {
    doc.link(x, y, w, h, { url });
    externalLinks.push(url);
  };

  const drawHazardBar = (x: number, y: number, w: number, h: number) => {
    doc.setFillColor(...PALETTE.black);
    doc.rect(x, y, w, h, 'F');
    const stripeW = 5.5;
    doc.setFillColor(...PALETTE.crimson);
    for (let sx = x; sx < x + w; sx += stripeW * 2) {
      const sw = Math.min(stripeW, x + w - sx);
      doc.rect(sx, y, sw, h, 'F');
    }
  };

  const drawPageChrome = (chapterLabel: string) => {
    doc.setFillColor(...PALETTE.white);
    doc.rect(0, 0, PAGE_W, PAGE_H, 'F');

    // Crisp top red/black accent stripe
    drawHazardBar(0, 0, PAGE_W, 2.2);

    // Header row
    const logoH = 5.8;
    const logoW = (REX_LOGO_WIDTH / REX_LOGO_HEIGHT) * logoH;
    doc.addImage(REX_LOGO_DARK_DATA_URI, 'PNG', MARGIN, 8.5, logoW, logoH);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...PALETTE.crimson);
    const headerRight = sanitizePdfText(`${CLIENT_PROFILE.brandName} · ${chapterLabel}`);
    recordText(headerRight);
    doc.text(headerRight, PAGE_W - MARGIN, 12.6, { align: 'right' });

    doc.setDrawColor(...PALETTE.black);
    doc.setLineWidth(0.45);
    doc.line(MARGIN, 17, PAGE_W - MARGIN, 17);

    // Footer bar
    doc.setDrawColor(...PALETTE.zincBorder);
    doc.setLineWidth(0.3);
    doc.line(MARGIN, PAGE_H - 16, PAGE_W - MARGIN, PAGE_H - 16);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...PALETTE.muted);
    const footerLeft = sanitizePdfText(
      `${AGENCY_INFO.name} (${AGENCY_INFO.instagramHandle}) · ${AGENCY_INFO.email} · ${AGENCY_INFO.phone}`
    );
    recordText(footerLeft);
    doc.text(footerLeft, MARGIN, PAGE_H - 10.5);

    const pageNum = doc.getNumberOfPages();
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...PALETTE.black);
    doc.text(`Page ${String(pageNum).padStart(2, '0')}`, PAGE_W - MARGIN, PAGE_H - 10.5, { align: 'right' });
  };

  let cursorY = TOP_START_Y;

  const ensureSpace = (neededMm: number, chapterLabel: string) => {
    if (cursorY + neededMm > BOTTOM_LIMIT_Y) {
      doc.addPage();
      drawPageChrome(chapterLabel);
      cursorY = TOP_START_Y;
    }
  };

  const measureLines = (text: string, maxW: number, fontSize: number, fontStyle: 'normal' | 'bold' = 'normal') => {
    const clean = sanitizePdfText(text);
    doc.setFont('helvetica', fontStyle);
    doc.setFontSize(fontSize);
    return {
      clean,
      lines: doc.splitTextToSize(clean, maxW) as string[],
    };
  };

  const drawTextLines = (
    lines: string[],
    cleanFull: string,
    x: number,
    yBaseline: number,
    lineHeightMm: number,
    fontSize: number,
    fontStyle: 'normal' | 'bold',
    color: RGB
  ): number => {
    recordText(cleanFull);
    doc.setFont('helvetica', fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    let y = yBaseline;
    for (const line of lines) {
      doc.text(line, x, y);
      y += lineHeightMm;
    }
    return y;
  };

  const writeWrapped = (
    text: string,
    x: number,
    maxW: number,
    lineHeightMm: number,
    chapterLabel: string,
    fontSize = 9.2,
    fontStyle: 'normal' | 'bold' = 'normal',
    color: RGB = PALETTE.black
  ) => {
    const { clean, lines } = measureLines(text, maxW, fontSize, fontStyle);
    recordText(clean);
    doc.setFont('helvetica', fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    for (const line of lines) {
      ensureSpace(lineHeightMm + 1.5, chapterLabel);
      // After page break, restore font in case drawPageChrome altered font state
      doc.setFont('helvetica', fontStyle);
      doc.setFontSize(fontSize);
      doc.setTextColor(...color);
      doc.text(line, x, cursorY);
      cursorY += lineHeightMm;
    }
  };

  const drawSectionLabel = (label: string, chapterLabel: string, minFollowingSpaceMm = 20, color: RGB = PALETTE.crimson) => {
    cursorY += 2.2;
    ensureSpace(8 + minFollowingSpaceMm, chapterLabel);
    const clean = sanitizePdfText(label.toUpperCase());
    recordText(clean);
    doc.setFillColor(...color);
    doc.rect(MARGIN, cursorY - 3, 2.2, 3.6, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...color);
    doc.text(clean, MARGIN + 4.5, cursorY);
    cursorY += 5.5;
  };

  const startChapterPage = (chapterId: string, eyebrow: string, title: string, subtitle?: string) => {
    doc.addPage();
    chapterPageMap[chapterId] = doc.getNumberOfPages();
    drawPageChrome(eyebrow);
    cursorY = 26;

    // Eyebrow
    const cleanEye = sanitizePdfText(eyebrow.toUpperCase());
    recordText(cleanEye);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...PALETTE.crimson);
    doc.text(cleanEye, MARGIN, cursorY);

    // Move baseline clear of larger display heading ascenders (+6.8mm gap)
    cursorY += 6.8;

    const { clean: cleanTitle, lines: titleLines } = measureLines(title, CONTENT_W, 15.5, 'bold');
    drawTextLines(titleLines, cleanTitle, MARGIN, cursorY, 6.4, 15.5, 'bold', PALETTE.black);
    cursorY += titleLines.length * 6.4;

    // Short bold crimson accent bar under chapter title
    doc.setFillColor(...PALETTE.crimson);
    doc.rect(MARGIN, cursorY - 3.2, 22, 0.9, 'F');
    cursorY += 2.2;

    if (subtitle) {
      const { clean: cleanSub, lines: subLines } = measureLines(subtitle, CONTENT_W, 9.2, 'normal');
      drawTextLines(subLines, cleanSub, MARGIN, cursorY, 4.5, 9.2, 'normal', PALETTE.muted);
      cursorY += subLines.length * 4.5 + 2.5;
    } else {
      cursorY += 2;
    }
  };

  const drawBoxedCard = (
    chapterLabel: string,
    opts: {
      bg?: RGB;
      border?: RGB;
      accentBar?: RGB;
      padX?: number;
      padY?: number;
      gapBottom?: number;
      blocks: Array<{
        text: string;
        size: number;
        style?: 'normal' | 'bold';
        color?: RGB;
        lh?: number;
        gapAfter?: number;
      }>;
    }
  ) => {
    const padX = opts.padX ?? 4.5;
    const padY = opts.padY ?? 4.2;
    const gapBottom = opts.gapBottom ?? 3.2;
    const innerW = CONTENT_W - padX * 2 - (opts.accentBar ? 1.5 : 0);

    const measured = opts.blocks.map((b) => {
      const style = b.style ?? 'normal';
      const lh = b.lh ?? Math.max(4.1, b.size * 0.46);
      const { clean, lines } = measureLines(b.text, innerW, b.size, style);
      return {
        ...b,
        style,
        lh,
        clean,
        lines,
        height: lines.length * lh + (b.gapAfter ?? 1),
      };
    });

    const totalTextH = measured.reduce((sum, m) => sum + m.height, 0);
    const boxH = Math.max(12, padY * 2 + totalTextH - 1);

    ensureSpace(boxH + gapBottom, chapterLabel);

    const boxTop = cursorY;
    if (opts.bg) {
      doc.setFillColor(...opts.bg);
      doc.rect(MARGIN, boxTop, CONTENT_W, boxH, 'F');
    }
    if (opts.border) {
      doc.setDrawColor(...opts.border);
      doc.setLineWidth(0.35);
      doc.rect(MARGIN, boxTop, CONTENT_W, boxH, 'S');
    }
    if (opts.accentBar) {
      doc.setFillColor(...opts.accentBar);
      doc.rect(MARGIN, boxTop, 1.8, boxH, 'F');
    }

    const textX = MARGIN + padX + (opts.accentBar ? 1.5 : 0);
    let innerY = boxTop + padY + 2.8;
    for (const m of measured) {
      drawTextLines(
        m.lines,
        m.clean,
        textX,
        innerY,
        m.lh,
        m.size,
        m.style,
        m.color ?? PALETTE.black
      );
      innerY += m.height;
    }

    cursorY = boxTop + boxH + gapBottom;
  };

  // ==================== PAGE 1: COVER ====================
  doc.setFillColor(...PALETTE.black);
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F');
  drawHazardBar(0, 0, PAGE_W, 4);

  const coverLogoH = 14;
  const coverLogoW = (REX_LOGO_WIDTH / REX_LOGO_HEIGHT) * coverLogoH;
  doc.addImage(REX_LOGO_LIGHT_DATA_URI, 'PNG', MARGIN, 22, coverLogoW, coverLogoH);

  doc.setFillColor(...PALETTE.crimson);
  doc.rect(MARGIN, 44, 40, 1.4, 'F');

  const coverEyebrow = '12 MONTH DIGITAL MARKETING & COMMERCIAL GROWTH PROPOSAL';
  recordText(coverEyebrow);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...PALETTE.brightRed);
  doc.text(coverEyebrow, MARGIN, 56);

  const coverTitle = sanitizePdfText(CLIENT_PROFILE.brandName.toUpperCase());
  recordText(coverTitle);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(28);
  doc.setTextColor(...PALETTE.white);
  doc.text(coverTitle, MARGIN, 72);

  const coverTagline = sanitizePdfText(`${CLIENT_PROFILE.tagline} · ${CLIENT_PROFILE.instagramHandle}`);
  recordText(coverTagline);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...PALETTE.brightRed);
  doc.text(coverTagline, MARGIN, 81);

  const coverSub = sanitizePdfText(`${CLIENT_PROFILE.industry} · ${CLIENT_PROFILE.branchAddress} · Reservation ${CLIENT_PROFILE.reservationPhone}`);
  const { clean: cleanSub, lines: subLines } = measureLines(coverSub, CONTENT_W, 9.8, 'normal');
  drawTextLines(subLines, cleanSub, MARGIN, 91, 4.8, 9.8, 'normal', PALETTE.lightMuted);

  // Four Pillar Philosophy dark steel card
  const philTop = 114;
  const philH = 68;
  doc.setFillColor(...PALETTE.charcoal);
  doc.rect(MARGIN, philTop, CONTENT_W, philH, 'F');
  doc.setDrawColor(...PALETTE.crimson);
  doc.setLineWidth(0.7);
  doc.rect(MARGIN, philTop, CONTENT_W, philH, 'S');
  doc.setFillColor(...PALETTE.crimson);
  doc.rect(MARGIN, philTop, CONTENT_W, 2.2, 'F');

  const philTitle = 'CENTRAL FOUR PILLAR GROWTH PHILOSOPHY';
  recordText(philTitle);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...PALETTE.brightRed);
  doc.text(philTitle, MARGIN + 7, philTop + 12);

  let py = philTop + 23;
  for (const item of FOUR_PILLAR_PHILOSOPHY) {
    const numStr = `${item.number}`;
    const stmtStr = sanitizePdfText(item.statement);
    recordText(`${numStr} · ${stmtStr}`);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...PALETTE.brightRed);
    doc.text(numStr, MARGIN + 7, py);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...PALETTE.white);
    doc.text(stmtStr, MARGIN + 17, py);
    py += 11;
  }

  // Contact block box at bottom of cover
  const contactTop = 204;
  const contactH = 72;
  doc.setFillColor(...PALETTE.charcoal);
  doc.rect(MARGIN, contactTop, CONTENT_W, contactH, 'F');
  doc.setDrawColor(...PALETTE.darkBorder);
  doc.setLineWidth(0.4);
  doc.rect(MARGIN, contactTop, CONTENT_W, contactH, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.8);
  doc.setTextColor(...PALETTE.brightRed);
  const preparedLabel = sanitizePdfText(`PREPARED EXCLUSIVELY BY ${AGENCY_INFO.name.toUpperCase()} · ${AGENCY_INFO.tagline.toUpperCase()}`);
  recordText(preparedLabel);
  doc.text(preparedLabel, MARGIN + 7, contactTop + 10);

  const contactItems = [
    { label: `Email: ${AGENCY_INFO.email}`, url: `mailto:${AGENCY_INFO.email}` },
    { label: `WhatsApp & Call: ${AGENCY_INFO.phone}`, url: AGENCY_INFO.whatsappHref },
    { label: `Direct Call: ${AGENCY_INFO.phone}`, url: AGENCY_INFO.telHref },
    { label: `Website: ${AGENCY_INFO.websiteLabel}`, url: AGENCY_INFO.websiteUrl },
    { label: `Agency Instagram: ${AGENCY_INFO.instagramHandle}`, url: AGENCY_INFO.instagramUrl },
    { label: `Client Instagram: ${CLIENT_PROFILE.instagramHandle}`, url: CLIENT_PROFILE.instagramUrl },
  ];

  let cy = contactTop + 20;
  for (const linkItem of contactItems) {
    const txt = sanitizePdfText(linkItem.label);
    recordText(txt);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    doc.setTextColor(...PALETTE.white);
    doc.text(txt, MARGIN + 7, cy);
    addExternalLink(MARGIN + 7, cy - 3.5, CONTENT_W - 14, 5.5, linkItem.url);
    cy += 7.8;
  }

  // ==================== PAGE 2: TABLE OF CONTENTS ====================
  doc.addPage();
  drawPageChrome('Proposal Index');
  cursorY = 27;

  const tocEye = 'PROPOSAL ARCHITECTURE';
  recordText(tocEye);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...PALETTE.crimson);
  doc.text(tocEye, MARGIN, cursorY);

  // Clear 7.5mm gap before 18pt headline so nothing ever touches
  cursorY += 7.5;
  const { clean: tocHeadClean, lines: tocHeadLines } = measureLines(
    'Eight Chapters to Market Leadership in Karachi',
    CONTENT_W,
    17,
    'bold'
  );
  drawTextLines(tocHeadLines, tocHeadClean, MARGIN, cursorY, 7, 17, 'bold', PALETTE.black);
  cursorY += tocHeadLines.length * 7 + 4;

  const tocPositions: Array<{ id: string; y: number }> = [];
  for (let i = 0; i < CHAPTER_NAV.length; i++) {
    const ch = CHAPTER_NAV[i];
    const rowTop = cursorY;
    tocPositions.push({ id: ch.id, y: rowTop });

    doc.setFillColor(...PALETTE.ash);
    doc.rect(MARGIN, rowTop, CONTENT_W, 14.5, 'F');
    doc.setDrawColor(...PALETTE.zincBorder);
    doc.setLineWidth(0.3);
    doc.rect(MARGIN, rowTop, CONTENT_W, 14.5, 'S');
    doc.setFillColor(...PALETTE.crimson);
    doc.rect(MARGIN, rowTop, 2.2, 14.5, 'F');

    const titleStr = sanitizePdfText(ch.fullTitle);
    recordText(titleStr);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...PALETTE.black);
    doc.text(titleStr, MARGIN + 7, rowTop + 9);

    cursorY += 17.5;
  }

  cursorY += 4;
  drawBoxedCard('Index', {
    bg: PALETTE.black,
    border: PALETTE.black,
    accentBar: PALETTE.crimson,
    padX: 5.5,
    padY: 4.5,
    blocks: [
      {
        text: 'INTERACTIVE PDF NAVIGATION & VERIFIED KARACHI PROFILE',
        size: 8,
        style: 'bold',
        color: PALETTE.brightRed,
        gapAfter: 1.5,
      },
      {
        text: 'Click any chapter row above to jump straight inside this proposal, or click below to verify Breaking Point Karachi on Google Maps.',
        size: 8.8,
        style: 'normal',
        color: PALETTE.white,
        gapAfter: 2,
      },
      {
        text: `Google Maps: ${CLIENT_PROFILE.branchAddress}`,
        size: 9,
        style: 'bold',
        color: PALETTE.brightRed,
        gapAfter: 0,
      },
    ],
  });
  addExternalLink(MARGIN, cursorY - 12, CONTENT_W, 9, CLIENT_PROFILE.mapsUrl);

  // ==================== CHAPTER 01 ====================
  startChapterPage('chapter-01', CHAPTER_01_COPY.eyebrow, CHAPTER_01_COPY.headline, CHAPTER_01_COPY.subheadline);

  drawBoxedCard('Chapter 01', {
    bg: PALETTE.ash,
    border: PALETTE.black,
    accentBar: PALETTE.crimson,
    padY: 2.8,
    gapBottom: 2.5,
    blocks: [
      { text: 'VERIFIED CLIENT SNAPSHOT · KARACHI EXCLUSIVELY', size: 7.8, style: 'bold', color: PALETTE.crimson, gapAfter: 0.8 },
      {
        text: `${CLIENT_PROFILE.brandName} · ${CLIENT_PROFILE.branchAddress}`,
        size: 9.4,
        style: 'bold',
        color: PALETTE.black,
        gapAfter: 0.7,
      },
      {
        text: `Reservation: ${CLIENT_PROFILE.reservationPhone} · Client Instagram: ${CLIENT_PROFILE.instagramHandle} (${CLIENT_PROFILE.auditFollowers} followers, ${CLIENT_PROFILE.auditPosts} posts at audit; ${CLIENT_PROFILE.baselineFollowersRef} starting reference) · Prepared by ${AGENCY_INFO.name} (${AGENCY_INFO.instagramHandle})`,
        size: 8.3,
        style: 'normal',
        color: PALETTE.muted,
        lh: 3.8,
        gapAfter: 0,
      },
    ],
  });

  drawSectionLabel('WHAT WAITING COSTS YOU EVERY DAY', 'Chapter 01', 16, PALETTE.deepRed);
  for (const item of CHAPTER_01_COPY.waitingCosts) {
    drawBoxedCard('Chapter 01', {
      bg: PALETTE.redTint,
      border: PALETTE.redBorder,
      accentBar: PALETTE.deepRed,
      padY: 2.2,
      gapBottom: 1.6,
      blocks: [
        { text: `${item.number} · ${item.title}`, size: 9, style: 'bold', color: PALETTE.deepRed, lh: 3.9, gapAfter: 0.4 },
        { text: item.detail, size: 8.2, style: 'normal', color: PALETTE.black, lh: 3.7, gapAfter: 0 },
      ],
    });
  }

  cursorY += 1.2;
  drawSectionLabel('IMMEDIATE BUSINESS GAINS', 'Chapter 01', 16, PALETTE.black);
  for (const item of CHAPTER_01_COPY.immediateGains) {
    drawBoxedCard('Chapter 01', {
      bg: PALETTE.white,
      border: PALETTE.zincBorder,
      accentBar: PALETTE.black,
      padY: 2.2,
      gapBottom: 1.6,
      blocks: [
        { text: `${item.number} · ${item.title}`, size: 9, style: 'bold', color: PALETTE.black, lh: 3.9, gapAfter: 0.4 },
        { text: item.detail, size: 8.2, style: 'normal', color: PALETTE.muted, lh: 3.7, gapAfter: 0 },
      ],
    });
  }

  // ==================== CHAPTER 02 ====================
  startChapterPage('chapter-02', CHAPTER_02_AUDIT.eyebrow, CHAPTER_02_AUDIT.headline, CHAPTER_02_AUDIT.intro);

  drawSectionLabel('ASSETS ALREADY PAID FOR · STRENGTHS TO PROTECT', 'Chapter 02', 20, PALETTE.black);
  for (const s of CHAPTER_02_AUDIT.strengths) {
    drawBoxedCard('Chapter 02', {
      bg: PALETTE.white,
      border: PALETTE.zincBorder,
      accentBar: PALETTE.black,
      padY: 3.3,
      gapBottom: 2.3,
      blocks: [
        { text: s.title, size: 9.4, style: 'bold', color: PALETTE.black, gapAfter: 0.8 },
        { text: s.detail, size: 8.6, style: 'normal', color: PALETTE.muted, gapAfter: 0 },
      ],
    });
  }

  cursorY += 2;
  drawSectionLabel('SPECIFIC STRATEGIC LEAKS FIXED', 'Chapter 02', 20, PALETTE.crimson);
  for (const l of CHAPTER_02_AUDIT.leaks) {
    drawBoxedCard('Chapter 02', {
      bg: PALETTE.redTint,
      border: PALETTE.redBorder,
      accentBar: PALETTE.crimson,
      padY: 3.3,
      gapBottom: 2.3,
      blocks: [
        { text: l.title, size: 9.4, style: 'bold', color: PALETTE.deepRed, gapAfter: 0.8 },
        { text: l.detail, size: 8.6, style: 'normal', color: PALETTE.black, gapAfter: 0 },
      ],
    });
  }

  // ==================== CHAPTER 03 ====================
  startChapterPage(
    'chapter-03',
    'Chapter 03 · The Competitive Landscape',
    'How Karachi leisure venues capture weekend budgets and how Breaking Point wins them back.',
    'Five active Karachi leisure categories benchmarked directly against Breaking Point DHA Phase 8.'
  );

  for (const comp of CHAPTER_03_COMPETITORS) {
    drawBoxedCard('Chapter 03', {
      bg: PALETTE.white,
      border: PALETTE.black,
      accentBar: PALETTE.crimson,
      padY: 3.8,
      gapBottom: 3.2,
      blocks: [
        { text: `KARACHI RIVAL ${comp.number} · ${comp.name}`, size: 9.8, style: 'bold', color: PALETTE.black, gapAfter: 1 },
        { text: `Positioning: ${comp.positioning}`, size: 8.6, style: 'normal', color: PALETTE.muted, gapAfter: 1 },
        { text: `Why They Steal Clients: ${comp.whyTheyStealClients}`, size: 8.6, style: 'normal', color: PALETTE.deepRed, gapAfter: 1 },
        { text: `Breaking Point Counter Strategy: ${comp.counterStrategy}`, size: 8.7, style: 'bold', color: PALETTE.black, gapAfter: 0 },
      ],
    });
  }

  // ==================== CHAPTER 04 ====================
  startChapterPage(
    'chapter-04',
    'Chapter 04 · Core Growth Architecture',
    'Eight connected growth stations anchored by the Four Pillar Strategy.'
  );

  for (const svc of ORBITAL_SERVICES) {
    drawBoxedCard('Chapter 04', {
      bg: PALETTE.ash,
      border: PALETTE.zincBorder,
      accentBar: PALETTE.crimson,
      padY: 3.2,
      gapBottom: 2.4,
      blocks: [
        { text: `${svc.number} · ${svc.title} · ${svc.cadenceLabel}`, size: 9.4, style: 'bold', color: PALETTE.black, gapAfter: 0.8 },
        { text: `Problem Solved: ${svc.problemSolved}`, size: 8.4, style: 'normal', color: PALETTE.deepRed, gapAfter: 0.8 },
        { text: `Execution: ${svc.execution}`, size: 8.4, style: 'normal', color: PALETTE.muted, gapAfter: 0 },
      ],
    });
  }

  cursorY += 3;
  drawSectionLabel('THE FOUR PILLAR STRATEGY BREAKDOWN', 'Chapter 04', 44, PALETTE.crimson);
  for (const pillar of STRATEGY_PILLARS) {
    const blocks: Array<{
      text: string;
      size: number;
      style?: 'normal' | 'bold';
      color?: RGB;
      lh?: number;
      gapAfter?: number;
    }> = [
      { text: `PILLAR ${pillar.number} · ${pillar.title.toUpperCase()}`, size: 9.5, style: 'bold', color: PALETTE.brightRed, gapAfter: 0.8 },
      { text: `Purpose: ${pillar.purpose}`, size: 8.4, style: 'bold', color: PALETTE.white, gapAfter: 1 },
      { text: `${pillar.summary}`, size: 8.4, style: 'normal', color: PALETTE.ash, gapAfter: 1 },
      { text: `Highlights: ${pillar.items.join(' · ')}`, size: 8.2, style: 'normal', color: PALETTE.lightMuted, gapAfter: pillar.disclaimer ? 1.2 : 0 },
    ];
    if (pillar.disclaimer) {
      blocks.push({ text: pillar.disclaimer, size: 8.1, style: 'bold', color: PALETTE.brightRed, gapAfter: 0 });
    }
    drawBoxedCard('Chapter 04', {
      bg: PALETTE.charcoal,
      border: PALETTE.black,
      accentBar: PALETTE.crimson,
      padY: 3.6,
      gapBottom: 3,
      blocks,
    });
  }

  // ==================== CHAPTER 05 ====================
  startChapterPage(
    'chapter-05',
    'Chapter 05 · Search, Reviews & Direct Website Conversion',
    'Capture high intent Karachi searches across Google Maps, Technical SEO, AIO, GEO, and site conversion.'
  );

  for (const p of CHAPTER_05_PILLARS) {
    drawBoxedCard('Chapter 05', {
      bg: PALETTE.white,
      border: PALETTE.black,
      accentBar: PALETTE.crimson,
      padY: 4,
      gapBottom: 3.5,
      blocks: [
        { text: `${p.number} · ${p.title}`, size: 10, style: 'bold', color: PALETTE.black, gapAfter: 1 },
        { text: p.summary, size: 8.8, style: 'normal', color: PALETTE.muted, gapAfter: 1.2 },
        { text: `Focus Queries & Scope: ${p.searchIntents.join(' · ')}`, size: 8.5, style: 'normal', color: PALETTE.black, gapAfter: 1 },
        { text: `Execution: ${p.scope.join(' · ')}`, size: 8.5, style: 'normal', color: PALETTE.black, gapAfter: 1.2 },
        { text: `Scope Note: ${p.note}`, size: 8.2, style: 'bold', color: PALETTE.crimson, gapAfter: 0 },
      ],
    });
  }

  // ==================== CHAPTER 06 ====================
  startChapterPage(
    'chapter-06',
    'Chapter 06 · Local Buzz, Campaigns & Repeat Loyalty',
    'Turn controlled destruction into Karachi social currency across six platforms and creator communities.'
  );

  drawBoxedCard('Chapter 06', {
    bg: PALETTE.black,
    border: PALETTE.black,
    accentBar: PALETTE.crimson,
    padY: 4,
    gapBottom: 3,
    blocks: [
      { text: CHAPTER_06_PILLARS.productionCommitment.title, size: 10, style: 'bold', color: PALETTE.white, gapAfter: 1 },
      { text: CHAPTER_06_PILLARS.productionCommitment.description, size: 8.6, style: 'normal', color: PALETTE.ash, gapAfter: 1.2 },
      { text: `Distribution Channels: ${CHAPTER_06_PILLARS.productionCommitment.platforms.join(' · ')}`, size: 8.6, style: 'bold', color: PALETTE.brightRed, gapAfter: 0 },
    ],
  });

  drawBoxedCard('Chapter 06', {
    bg: PALETTE.ash,
    border: PALETTE.zincBorder,
    accentBar: PALETTE.black,
    padY: 3.6,
    gapBottom: 2.8,
    blocks: [
      { text: CHAPTER_06_PILLARS.influencerEcosystem.title, size: 9.8, style: 'bold', color: PALETTE.black, gapAfter: 1 },
      {
        text: `Campaign Concepts: ${CHAPTER_06_PILLARS.influencerEcosystem.campaigns.join(' · ')}. ${CHAPTER_06_PILLARS.influencerEcosystem.note}`,
        size: 8.6,
        style: 'normal',
        color: PALETTE.black,
        gapAfter: 0,
      },
    ],
  });

  drawBoxedCard('Chapter 06', {
    bg: PALETTE.redTint,
    border: PALETTE.redBorder,
    accentBar: PALETTE.crimson,
    padY: 3.6,
    gapBottom: 3.8,
    blocks: [
      { text: CHAPTER_06_PILLARS.ugcCampaign.title, size: 9.8, style: 'bold', color: PALETTE.deepRed, gapAfter: 1 },
      { text: CHAPTER_06_PILLARS.ugcCampaign.description, size: 8.6, style: 'normal', color: PALETTE.black, gapAfter: 0 },
    ],
  });

  drawSectionLabel('FOUR STAGE PERFORMANCE FUNNEL', 'Chapter 06', 22, PALETTE.crimson);
  for (const stage of CHAPTER_06_PILLARS.performanceFunnel) {
    drawBoxedCard('Chapter 06', {
      bg: PALETTE.white,
      border: PALETTE.zincBorder,
      accentBar: PALETTE.black,
      padY: 3.2,
      gapBottom: 2.2,
      blocks: [
        { text: `Stage ${stage.stage} · ${stage.name} (${stage.metricFocus})`, size: 9.2, style: 'bold', color: PALETTE.black, gapAfter: 0.7 },
        { text: stage.detail, size: 8.5, style: 'normal', color: PALETTE.muted, gapAfter: 0 },
      ],
    });
  }

  // ==================== CHAPTER 07 ====================
  startChapterPage(
    'chapter-07',
    'Chapter 07 · 12 Month Roadmap & Commercial Accountability',
    'Four phased execution milestones paired with transparent Karachi KPI tracking.'
  );

  for (const ph of ROADMAP_PHASES) {
    drawBoxedCard('Chapter 07', {
      bg: PALETTE.white,
      border: PALETTE.black,
      accentBar: PALETTE.crimson,
      padY: 3.5,
      gapBottom: 2.6,
      blocks: [
        { text: `${ph.phase} · ${ph.months} · ${ph.title}`, size: 9.6, style: 'bold', color: PALETTE.black, gapAfter: 0.8 },
        { text: `Objective: ${ph.objective}`, size: 8.5, style: 'normal', color: PALETTE.deepRed, gapAfter: 0.8 },
        { text: `Focus Milestones: ${ph.focusItems.join(' · ')}`, size: 8.4, style: 'normal', color: PALETTE.muted, gapAfter: 0 },
      ],
    });
  }

  cursorY += 2;
  drawBoxedCard('Chapter 07', {
    bg: PALETTE.ash,
    border: PALETTE.zincBorder,
    accentBar: PALETTE.crimson,
    padY: 3.6,
    gapBottom: 3,
    blocks: [
      { text: 'ASPIRATIONAL 6 MONTH GROWTH BENCHMARKS (ILLUSTRATIVE ONLY)', size: 8.5, style: 'bold', color: PALETTE.crimson, gapAfter: 1.2 },
      {
        text: ASPIRATIONAL_MILESTONES.map((m) => `${m.month}: ${m.targetRange} followers`).join(' · '),
        size: 8.6,
        style: 'bold',
        color: PALETTE.black,
        gapAfter: 0,
      },
    ],
  });

  drawSectionLabel('THREE PILLAR ACCOUNTABILITY & KPI SCOPE', 'Chapter 07', 22, PALETTE.black);
  for (const acc of ACCOUNTABILITY_PILLARS) {
    drawBoxedCard('Chapter 07', {
      bg: PALETTE.white,
      border: PALETTE.zincBorder,
      accentBar: PALETTE.black,
      padY: 3.2,
      gapBottom: 2.2,
      blocks: [
        { text: `${acc.number} · ${acc.title} (${acc.metrics})`, size: 9.2, style: 'bold', color: PALETTE.black, gapAfter: 0.7 },
        { text: acc.detail, size: 8.4, style: 'normal', color: PALETTE.muted, gapAfter: 0 },
      ],
    });
  }

  drawBoxedCard('Chapter 07', {
    bg: PALETTE.ash,
    border: PALETTE.zincBorder,
    padY: 3.2,
    gapBottom: 2.8,
    blocks: [
      { text: 'TRACKED KPI FRAMEWORK', size: 8, style: 'bold', color: PALETTE.black, gapAfter: 1 },
      { text: KPI_LIST.join(' · '), size: 8.3, style: 'normal', color: PALETTE.muted, gapAfter: 0 },
    ],
  });

  drawBoxedCard('Chapter 07', {
    bg: PALETTE.redTint,
    border: PALETTE.crimson,
    accentBar: PALETTE.crimson,
    padY: 3.8,
    gapBottom: 2,
    blocks: [
      { text: `PERFORMANCE DISCLAIMER · ${PERFORMANCE_DISCLAIMER.headline.toUpperCase()}`, size: 8.5, style: 'bold', color: PALETTE.deepRed, gapAfter: 1 },
      { text: PERFORMANCE_DISCLAIMER.body, size: 8.3, style: 'normal', color: PALETTE.black, gapAfter: 0 },
    ],
  });

  // ==================== CHAPTER 08 (ONLY PRICE SECTION) ====================
  startChapterPage(
    'chapter-08',
    'Chapter 08 · Investment, Monthly Deliverables & Order Your Growth',
    'Confirmed 12 Month Partnership Investment & Single Column Deliverables Breakdown.'
  );

  // Pitch Black Retainer Banner
  const invTop = cursorY;
  const invH = 31;
  doc.setFillColor(...PALETTE.black);
  doc.rect(MARGIN, invTop, CONTENT_W, invH, 'F');
  doc.setFillColor(...PALETTE.crimson);
  doc.rect(MARGIN, invTop, CONTENT_W, 2.2, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...PALETTE.brightRed);
  const invHeader = sanitizePdfText(
    `CONFIRMED RETAINER · CONTRACT DURATION: ${COMMERCIAL_INVESTMENT.contractDuration.toUpperCase()}`
  );
  recordText(invHeader);
  doc.text(invHeader, MARGIN + 6, invTop + 9.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14.5);
  doc.setTextColor(...PALETTE.white);
  const invMain = sanitizePdfText(
    `Monthly Fee: ${COMMERCIAL_INVESTMENT.monthlyFeeFormatted}   ·   Annual Total: ${COMMERCIAL_INVESTMENT.annualFeeFormatted}`
  );
  recordText(invMain);
  doc.text(invMain, MARGIN + 6, invTop + 18.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...PALETTE.ash);
  const invSub = sanitizePdfText(
    `Payment Terms: ${COMMERCIAL_INVESTMENT.paymentTerms} · Paid platform ad spend funded separately.`
  );
  recordText(invSub);
  doc.text(invSub, MARGIN + 6, invTop + 26);

  cursorY = invTop + invH + 6;

  // Mandatory Single-Column Deliverables List (01..08 stacked cleanly without strikethrough lines!)
  drawSectionLabel('MONTHLY CONTRACTUAL DELIVERABLES (ITEMS 01 TO 08)', 'Chapter 08', 22, PALETTE.crimson);
  for (const item of CHAPTER_08_DELIVERABLES) {
    drawBoxedCard('Chapter 08', {
      bg: PALETTE.white,
      border: PALETTE.zincBorder,
      accentBar: PALETTE.crimson,
      padX: 4.5,
      padY: 3.4,
      gapBottom: 2.3,
      blocks: [
        {
          text: `${item.number} · ${item.title} · ${item.scopeSummary}`,
          size: 9.2,
          style: 'bold',
          color: PALETTE.black,
          gapAfter: 0.8,
        },
        {
          text: item.deliverableDetail,
          size: 8.5,
          style: 'normal',
          color: PALETTE.muted,
          gapAfter: 0,
        },
      ],
    });
  }

  // Separate Ad Budget Card
  cursorY += 2;
  drawBoxedCard('Chapter 08', {
    bg: PALETTE.redTint,
    border: PALETTE.crimson,
    accentBar: PALETTE.crimson,
    padY: 3.8,
    gapBottom: 3,
    blocks: [
      {
        text: `SEPARATE PLATFORM ADVERTISING BUDGET: ${COMMERCIAL_INVESTMENT.adBudgetRangeFormatted} PER ACTIVE MONTH`,
        size: 8.8,
        style: 'bold',
        color: PALETTE.deepRed,
        gapAfter: 1,
      },
      {
        text: `Illustrative ${COMMERCIAL_INVESTMENT.adBudgetExampleTotal} starter split: ${COMMERCIAL_INVESTMENT.adBudgetSplit.map((s) => `${s.label}: ${s.amount}`).join(' · ')}.`,
        size: 8.6,
        style: 'bold',
        color: PALETTE.black,
        gapAfter: 1,
      },
      {
        text: `${COMMERCIAL_INVESTMENT.adBudgetNote}.`,
        size: 8.3,
        style: 'normal',
        color: PALETTE.muted,
        gapAfter: 0,
      },
    ],
  });

  // Exclusions List Card (Clean bullet lines, never clipped mid-sentence)
  drawSectionLabel('EXCLUDED THIRD PARTY EXPENSES & OPTIONAL ADD ONS', 'Chapter 08', 32, PALETTE.black);
  drawBoxedCard('Chapter 08', {
    bg: PALETTE.ash,
    border: PALETTE.zincBorder,
    accentBar: PALETTE.black,
    padY: 3.6,
    gapBottom: 2.8,
    blocks: [
      { text: 'EXCLUDED THIRD PARTY COSTS (BILLED DIRECTLY / SEPARATE APPROVAL)', size: 8, style: 'bold', color: PALETTE.black, gapAfter: 1 },
      ...EXCLUSIONS_LIST.map((ex, i) => ({
        text: `· ${ex}`,
        size: 8.4,
        style: 'normal' as const,
        color: PALETTE.black,
        gapAfter: i === EXCLUSIONS_LIST.length - 1 ? 0 : 0.7,
      })),
    ],
  });

  for (const addon of OPTIONAL_ADDONS) {
    drawBoxedCard('Chapter 08', {
      bg: PALETTE.white,
      border: PALETTE.zincBorder,
      accentBar: PALETTE.crimson,
      padY: 3.2,
      gapBottom: 2.2,
      blocks: [
        { text: `OPTIONAL ADD ON ${addon.number} · ${addon.title} (${addon.pricingNote})`, size: 8.9, style: 'bold', color: PALETTE.black, gapAfter: 0.7 },
        { text: addon.summary, size: 8.3, style: 'normal', color: PALETTE.muted, gapAfter: 0 },
      ],
    });
  }

  // Client Responsibilities & Structured Engagement Terms
  cursorY += 2;
  drawSectionLabel('CLIENT RESPONSIBILITIES & TERMS OF ENGAGEMENT', 'Chapter 08', 28, PALETTE.crimson);
  drawBoxedCard('Chapter 08', {
    bg: PALETTE.white,
    border: PALETTE.black,
    accentBar: PALETTE.black,
    padY: 3.6,
    gapBottom: 3,
    blocks: [
      { text: 'CLIENT RESPONSIBILITIES', size: 8.2, style: 'bold', color: PALETTE.crimson, gapAfter: 1 },
      ...CLIENT_RESPONSIBILITIES.map((resp, idx) => ({
        text: `0${idx + 1}. ${resp}`,
        size: 8.4,
        style: 'normal' as const,
        color: PALETTE.black,
        gapAfter: idx === CLIENT_RESPONSIBILITIES.length - 1 ? 0 : 0.9,
      })),
    ],
  });

  drawBoxedCard('Chapter 08', {
    bg: PALETTE.ash,
    border: PALETTE.zincBorder,
    accentBar: PALETTE.crimson,
    padY: 3.6,
    gapBottom: 4,
    blocks: [
      { text: 'COMMERCIAL TERMS OF ENGAGEMENT (CLAUSES 01 TO 12)', size: 8.2, style: 'bold', color: PALETTE.black, gapAfter: 1 },
      ...ENGAGEMENT_TERMS.map((term, idx) => ({
        text: `${String(idx + 1).padStart(2, '0')}. ${term}`,
        size: 8.2,
        style: 'normal' as const,
        color: PALETTE.black,
        gapAfter: idx === ENGAGEMENT_TERMS.length - 1 ? 0 : 0.75,
      })),
    ],
  });

  // Closing Dark Partnership Box & Clean Clickable Action Rows
  ensureSpace(48, 'Chapter 08');
  const closeTop = cursorY;
  const { clean: cHeadClean, lines: cHeadLines } = measureLines(CLOSING_STATEMENT.headline, CONTENT_W - 12, 11.5, 'bold');
  const { clean: cBodyClean, lines: cBodyLines } = measureLines(CLOSING_STATEMENT.body, CONTENT_W - 12, 8.6, 'normal');
  const closeBoxH = 14 + cHeadLines.length * 5.2 + cBodyLines.length * 4.2 + 16;

  doc.setFillColor(...PALETTE.black);
  doc.rect(MARGIN, closeTop, CONTENT_W, closeBoxH, 'F');
  doc.setFillColor(...PALETTE.crimson);
  doc.rect(MARGIN, closeTop, CONTENT_W, 2.2, 'F');

  let cyBox = closeTop + 9;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...PALETTE.brightRed);
  const closeEyebrow = 'ORDER YOUR GROWTH · CLOSING PARTNERSHIP COMMITMENT';
  recordText(closeEyebrow);
  doc.text(closeEyebrow, MARGIN + 6, cyBox);
  cyBox += 6.5;

  drawTextLines(cHeadLines, cHeadClean, MARGIN + 6, cyBox, 5.2, 11.5, 'bold', PALETTE.white);
  cyBox += cHeadLines.length * 5.2 + 1.5;

  drawTextLines(cBodyLines, cBodyClean, MARGIN + 6, cyBox, 4.2, 8.6, 'normal', PALETTE.ash);
  cyBox += cBodyLines.length * 4.2 + 3.5;

  // Clean separated clickable rows inside Closing Card (never overflows horizontally!)
  const linkRow1 = `Email: ${AGENCY_INFO.email}   ·   WhatsApp: ${AGENCY_INFO.phone}`;
  const linkRow2 = `Website: ${AGENCY_INFO.websiteLabel}   ·   Agency IG: ${AGENCY_INFO.instagramHandle}   ·   Client IG: ${CLIENT_PROFILE.instagramHandle}`;

  recordText(sanitizePdfText(linkRow1));
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.8);
  doc.setTextColor(...PALETTE.brightRed);
  doc.text(sanitizePdfText(linkRow1), MARGIN + 6, cyBox);
  addExternalLink(MARGIN + 6, cyBox - 3.5, 62, 5, `mailto:${AGENCY_INFO.email}`);
  addExternalLink(MARGIN + 70, cyBox - 3.5, 60, 5, AGENCY_INFO.whatsappHref);

  cyBox += 5.5;
  recordText(sanitizePdfText(linkRow2));
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.6);
  doc.setTextColor(...PALETTE.white);
  doc.text(sanitizePdfText(linkRow2), MARGIN + 6, cyBox);
  addExternalLink(MARGIN + 6, cyBox - 3.5, 52, 5, AGENCY_INFO.websiteUrl);
  addExternalLink(MARGIN + 60, cyBox - 3.5, 48, 5, AGENCY_INFO.instagramUrl);
  addExternalLink(MARGIN + 110, cyBox - 3.5, 58, 5, CLIENT_PROFILE.instagramUrl);

  cursorY = closeTop + closeBoxH + 4;

  // Populate clickable TOC internal links + right-aligned target page numbers on Page 2
  doc.setPage(2);
  for (let i = 0; i < tocPositions.length; i++) {
    const pos = tocPositions[i];
    const targetPage = chapterPageMap[pos.id];
    if (targetPage) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.2);
      doc.setTextColor(...PALETTE.crimson);
      doc.text(`Page ${String(targetPage).padStart(2, '0')}`, PAGE_W - MARGIN - 6, pos.y + 9, { align: 'right' });
      doc.link(MARGIN, pos.y, CONTENT_W, 14.5, { pageNumber: targetPage });
    }
  }

  return {
    doc,
    pageCount: doc.getNumberOfPages(),
    externalLinks,
    extractedStrings,
  };
}

/**
 * Synchronous PDF download called directly inside click handler.
 * Zero async/await before doc.save so mobile browsers never block downloads.
 */
export function downloadProposalPdfSync(): void {
  const { doc } = buildProposalPdfDocument();
  doc.save('BreakingPointKarachi_RexMedia_GrowthProposal.pdf');
}
