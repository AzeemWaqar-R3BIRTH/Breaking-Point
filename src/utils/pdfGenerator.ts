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

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN = 18;
const CONTENT_W = PAGE_W - MARGIN * 2;

const COLORS = {
  forest: [9, 9, 11] as [number, number, number],
  ivory: [255, 255, 255] as [number, number, number],
  stone: [244, 244, 246] as [number, number, number],
  gold: [239, 68, 68] as [number, number, number],
  bronze: [220, 38, 38] as [number, number, number],
  terracotta: [153, 27, 27] as [number, number, number],
  obsidian: [9, 9, 11] as [number, number, number],
  muted: [82, 82, 91] as [number, number, number],
};

function sanitizePdfText(text: string): string {
  return text.replace(/[\u2013\u2014-]/g, ' ');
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

  const drawPageChrome = (chapterLabel: string) => {
    doc.setFillColor(...COLORS.ivory);
    doc.rect(0, 0, PAGE_W, PAGE_H, 'F');

    // Header strip
    const logoH = 6.2;
    const logoW = (REX_LOGO_WIDTH / REX_LOGO_HEIGHT) * logoH;
    doc.addImage(REX_LOGO_DARK_DATA_URI, 'PNG', MARGIN, 10, logoW, logoH);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.bronze);
    const headerRight = sanitizePdfText(`${CLIENT_PROFILE.brandName} · ${chapterLabel}`);
    recordText(headerRight);
    doc.text(headerRight, PAGE_W - MARGIN, 14.2, { align: 'right' });

    doc.setDrawColor(9, 9, 11);
    doc.setLineWidth(0.35);
    doc.line(MARGIN, 18.5, PAGE_W - MARGIN, 18.5);

    // Footer bar
    doc.line(MARGIN, PAGE_H - 16, PAGE_W - MARGIN, PAGE_H - 16);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.muted);
    const footerLeft = sanitizePdfText(`${AGENCY_INFO.name} · ${AGENCY_INFO.email} · ${AGENCY_INFO.phone}`);
    recordText(footerLeft);
    doc.text(footerLeft, MARGIN, PAGE_H - 11);

    const pageNum = doc.getNumberOfPages();
    const footerRight = `Page ${pageNum}`;
    doc.text(footerRight, PAGE_W - MARGIN, PAGE_H - 11, { align: 'right' });
  };

  let cursorY = 26;

  const ensureSpace = (neededMm: number, chapterLabel: string) => {
    if (cursorY + neededMm > PAGE_H - 22) {
      doc.addPage();
      drawPageChrome(chapterLabel);
      cursorY = 26;
    }
  };

  const writeWrapped = (
    text: string,
    x: number,
    maxW: number,
    lineHeightMm: number,
    chapterLabel: string,
    fontSize = 9.5,
    fontStyle: 'normal' | 'bold' = 'normal',
    color = COLORS.obsidian
  ) => {
    const clean = sanitizePdfText(text);
    recordText(clean);
    doc.setFont('helvetica', fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(clean, maxW) as string[];
    for (const line of lines) {
      ensureSpace(lineHeightMm + 2, chapterLabel);
      doc.text(line, x, cursorY);
      cursorY += lineHeightMm;
    }
  };

  const startChapterPage = (chapterId: string, eyebrow: string, title: string) => {
    doc.addPage();
    const pNum = doc.getNumberOfPages();
    chapterPageMap[chapterId] = pNum;
    drawPageChrome(eyebrow);
    cursorY = 28;
    writeWrapped(eyebrow.toUpperCase(), MARGIN, CONTENT_W, 5, eyebrow, 8, 'bold', COLORS.bronze);
    cursorY += 1;
    writeWrapped(title, MARGIN, CONTENT_W, 7.5, eyebrow, 16, 'bold', COLORS.forest);
    cursorY += 3;
  };

  // ==================== PAGE 1: COVER ====================
  doc.setFillColor(...COLORS.forest);
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F');

  const coverLogoH = 14;
  const coverLogoW = (REX_LOGO_WIDTH / REX_LOGO_HEIGHT) * coverLogoH;
  doc.addImage(REX_LOGO_LIGHT_DATA_URI, 'PNG', MARGIN, 24, coverLogoW, coverLogoH);

  doc.setDrawColor(...COLORS.gold);
  doc.setLineWidth(0.6);
  doc.line(MARGIN, 48, MARGIN + 38, 48);

  const coverEyebrow = '12 MONTH DIGITAL MARKETING & COMMERCIAL GROWTH PROPOSAL';
  recordText(coverEyebrow);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.gold);
  doc.text(coverEyebrow, MARGIN, 60);

  const coverTitle = sanitizePdfText(CLIENT_PROFILE.brandName);
  recordText(coverTitle);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(30);
  doc.setTextColor(...COLORS.ivory);
  doc.text(coverTitle, MARGIN, 76);

  const coverSub = sanitizePdfText(
    `${CLIENT_PROFILE.industry} · ${CLIENT_PROFILE.branchAddress}`
  );
  recordText(coverSub);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(212, 212, 216);
  const subLines = doc.splitTextToSize(coverSub, CONTENT_W) as string[];
  doc.text(subLines, MARGIN, 87);

  // 4-Pillar Philosophy card on cover
  doc.setFillColor(20, 20, 24);
  doc.roundedRect(MARGIN, 118, CONTENT_W, 72, 1.5, 1.5, 'F');
  doc.setDrawColor(220, 38, 38);
  doc.setLineWidth(0.6);
  doc.roundedRect(MARGIN, 118, CONTENT_W, 72, 1.5, 1.5, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLORS.gold);
  const philTitle = 'CENTRAL FOUR PILLAR GROWTH PHILOSOPHY';
  recordText(philTitle);
  doc.text(philTitle, MARGIN + 8, 130);

  let py = 141;
  for (const item of FOUR_PILLAR_PHILOSOPHY) {
    const line = sanitizePdfText(`${item.number} · ${item.statement}`);
    recordText(line);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(...COLORS.ivory);
    doc.text(line, MARGIN + 8, py);
    py += 11;
  }

  // Agency Contact Links on Cover
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.gold);
  const preparedLabel = sanitizePdfText(`Prepared by ${AGENCY_INFO.name} · ${AGENCY_INFO.tagline}`);
  recordText(preparedLabel);
  doc.text(preparedLabel, MARGIN, 224);

  const contactItems = [
    { label: `Email: ${AGENCY_INFO.email}`, url: `mailto:${AGENCY_INFO.email}` },
    { label: `WhatsApp & Call: ${AGENCY_INFO.phone}`, url: AGENCY_INFO.whatsappHref },
    { label: `Direct Call: ${AGENCY_INFO.phone}`, url: AGENCY_INFO.telHref },
    { label: `Website: ${AGENCY_INFO.websiteLabel}`, url: AGENCY_INFO.websiteUrl },
    { label: `Agency Instagram: ${AGENCY_INFO.instagramHandle}`, url: AGENCY_INFO.instagramUrl },
    { label: `Client Instagram: ${CLIENT_PROFILE.instagramHandle}`, url: CLIENT_PROFILE.instagramUrl },
  ];

  let cy = 234;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.ivory);
  for (const linkItem of contactItems) {
    const txt = sanitizePdfText(linkItem.label);
    recordText(txt);
    doc.text(txt, MARGIN, cy);
    addExternalLink(MARGIN, cy - 4, 110, 5.5, linkItem.url);
    cy += 7.5;
  }

  // ==================== PAGE 2: TABLE OF CONTENTS ====================
  doc.addPage();
  drawPageChrome('Proposal Index');
  cursorY = 30;
  writeWrapped('PROPOSAL ARCHITECTURE', MARGIN, CONTENT_W, 5, 'Index', 8.5, 'bold', COLORS.bronze);
  writeWrapped('Eight Chapters to Market Leadership in Karachi', MARGIN, CONTENT_W, 8, 'Index', 18, 'bold', COLORS.forest);
  cursorY += 4;

  const tocTopY = cursorY;
  const tocPositions: Array<{ id: string; y: number }> = [];
  for (const ch of CHAPTER_NAV) {
    tocPositions.push({ id: ch.id, y: cursorY });
    doc.setFillColor(...COLORS.stone);
    doc.roundedRect(MARGIN, cursorY - 5, CONTENT_W, 13, 1.5, 1.5, 'F');
    const titleStr = sanitizePdfText(ch.fullTitle);
    recordText(titleStr);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...COLORS.forest);
    doc.text(titleStr, MARGIN + 5, cursorY + 2.5);
    cursorY += 16;
  }
  if (tocTopY > 0) {
    cursorY += 6;
  }

  writeWrapped(
    'Click any chapter row above to jump directly inside this PDF, or verify Breaking Point Karachi live references below.',
    MARGIN,
    CONTENT_W,
    5,
    'Index',
    9,
    'normal',
    COLORS.muted
  );
  cursorY += 4;

  const mapsLabel = `Open Breaking Point Karachi on Google Maps (${CLIENT_PROFILE.branchAddress})`;
  recordText(sanitizePdfText(mapsLabel));
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.forest);
  doc.text(sanitizePdfText(mapsLabel), MARGIN, cursorY);
  addExternalLink(MARGIN, cursorY - 4, CONTENT_W, 6, CLIENT_PROFILE.mapsUrl);

  // ==================== CHAPTER 01 ====================
  startChapterPage('chapter-01', CHAPTER_01_COPY.eyebrow, CHAPTER_01_COPY.headline);
  writeWrapped(CHAPTER_01_COPY.subheadline, MARGIN, CONTENT_W, 5.2, 'Chapter 01', 10, 'normal', COLORS.muted);
  cursorY += 4;

  writeWrapped('VERIFIED CLIENT SNAPSHOT', MARGIN, CONTENT_W, 5, 'Chapter 01', 8.5, 'bold', COLORS.bronze);
  writeWrapped(
    `${CLIENT_PROFILE.brandName} · ${CLIENT_PROFILE.branchAddress} · Reservation: ${CLIENT_PROFILE.reservationPhone} · Client Instagram: ${CLIENT_PROFILE.instagramHandle} (${CLIENT_PROFILE.auditFollowers} followers, ${CLIENT_PROFILE.auditPosts} posts at audit; ${CLIENT_PROFILE.baselineFollowersRef} starting reference) · Prepared by ${AGENCY_INFO.name} (${AGENCY_INFO.instagramHandle})`,
    MARGIN,
    CONTENT_W,
    5,
    'Chapter 01',
    9.5,
    'normal',
    COLORS.obsidian
  );
  cursorY += 5;

  writeWrapped('WHAT WAITING COSTS YOU EVERY DAY', MARGIN, CONTENT_W, 5, 'Chapter 01', 8.5, 'bold', COLORS.terracotta);
  for (const item of CHAPTER_01_COPY.waitingCosts) {
    writeWrapped(`${item.number}. ${item.title}: ${item.detail}`, MARGIN, CONTENT_W, 4.8, 'Chapter 01', 9.2, 'normal');
    cursorY += 2;
  }

  cursorY += 3;
  writeWrapped('IMMEDIATE BUSINESS GAINS', MARGIN, CONTENT_W, 5, 'Chapter 01', 8.5, 'bold', COLORS.forest);
  for (const item of CHAPTER_01_COPY.immediateGains) {
    writeWrapped(`${item.number}. ${item.title}: ${item.detail}`, MARGIN, CONTENT_W, 4.8, 'Chapter 01', 9.2, 'normal');
    cursorY += 2;
  }

  // ==================== CHAPTER 02 ====================
  startChapterPage('chapter-02', CHAPTER_02_AUDIT.eyebrow, CHAPTER_02_AUDIT.headline);
  writeWrapped(CHAPTER_02_AUDIT.intro, MARGIN, CONTENT_W, 5.2, 'Chapter 02', 9.8, 'normal', COLORS.muted);
  cursorY += 4;

  writeWrapped('ASSETS ALREADY PAID FOR (STRENGTHS TO PROTECT)', MARGIN, CONTENT_W, 5, 'Chapter 02', 8.5, 'bold', COLORS.forest);
  for (const s of CHAPTER_02_AUDIT.strengths) {
    writeWrapped(`${s.title}: ${s.detail}`, MARGIN, CONTENT_W, 4.8, 'Chapter 02', 9.2, 'normal');
    cursorY += 1.5;
  }

  cursorY += 3;
  writeWrapped('SPECIFIC STRATEGIC LEAKS FIXED', MARGIN, CONTENT_W, 5, 'Chapter 02', 8.5, 'bold', COLORS.terracotta);
  for (const l of CHAPTER_02_AUDIT.leaks) {
    writeWrapped(`${l.title}: ${l.detail}`, MARGIN, CONTENT_W, 4.8, 'Chapter 02', 9.2, 'normal');
    cursorY += 1.5;
  }

  // ==================== CHAPTER 03 ====================
  startChapterPage(
    'chapter-03',
    'Chapter 03 · The Competitive Landscape',
    'How Karachi leisure venues capture weekend budgets and how Breaking Point wins them back.'
  );
  for (const comp of CHAPTER_03_COMPETITORS) {
    ensureSpace(26, 'Chapter 03');
    writeWrapped(`${comp.number}. ${comp.name}`, MARGIN, CONTENT_W, 5.2, 'Chapter 03', 10.5, 'bold', COLORS.forest);
    writeWrapped(`Positioning: ${comp.positioning}`, MARGIN + 3, CONTENT_W - 3, 4.6, 'Chapter 03', 9, 'normal', COLORS.muted);
    writeWrapped(`Why They Steal Clients: ${comp.whyTheyStealClients}`, MARGIN + 3, CONTENT_W - 3, 4.6, 'Chapter 03', 9, 'normal', COLORS.terracotta);
    writeWrapped(`Counter Strategy: ${comp.counterStrategy}`, MARGIN + 3, CONTENT_W - 3, 4.6, 'Chapter 03', 9, 'normal', COLORS.obsidian);
    cursorY += 3;
  }

  // ==================== CHAPTER 04 ====================
  startChapterPage(
    'chapter-04',
    'Chapter 04 · Core Growth Architecture',
    'Eight connected growth stations anchored by the Four Pillar Strategy.'
  );
  for (const svc of ORBITAL_SERVICES) {
    ensureSpace(22, 'Chapter 04');
    writeWrapped(`${svc.number}. ${svc.title} · ${svc.cadenceLabel}`, MARGIN, CONTENT_W, 5, 'Chapter 04', 10, 'bold', COLORS.forest);
    writeWrapped(`Problem Solved: ${svc.problemSolved}`, MARGIN + 3, CONTENT_W - 3, 4.6, 'Chapter 04', 8.8, 'normal', COLORS.muted);
    writeWrapped(`Execution: ${svc.execution}`, MARGIN + 3, CONTENT_W - 3, 4.6, 'Chapter 04', 8.8, 'normal', COLORS.obsidian);
    cursorY += 2.5;
  }

  cursorY += 3;
  writeWrapped('THE FOUR PILLAR STRATEGY BREAKDOWN', MARGIN, CONTENT_W, 5, 'Chapter 04', 9, 'bold', COLORS.bronze);
  for (const pillar of STRATEGY_PILLARS) {
    ensureSpace(20, 'Chapter 04');
    writeWrapped(`Pillar ${pillar.number}: ${pillar.title} (${pillar.purpose})`, MARGIN, CONTENT_W, 5, 'Chapter 04', 9.8, 'bold', COLORS.forest);
    writeWrapped(`${pillar.summary} Highlights: ${pillar.items.join(' · ')}`, MARGIN + 3, CONTENT_W - 3, 4.5, 'Chapter 04', 8.6, 'normal', COLORS.obsidian);
    if (pillar.disclaimer) {
      writeWrapped(pillar.disclaimer, MARGIN + 3, CONTENT_W - 3, 4.5, 'Chapter 04', 8.4, 'bold', COLORS.terracotta);
    }
    cursorY += 2.5;
  }

  // ==================== CHAPTER 05 ====================
  startChapterPage(
    'chapter-05',
    'Chapter 05 · Search, Reviews & Direct Website Conversion',
    'Capture high intent Karachi searches across Google Maps, Technical SEO, AIO, GEO, and site conversion.'
  );
  for (const p of CHAPTER_05_PILLARS) {
    ensureSpace(24, 'Chapter 05');
    writeWrapped(`${p.number}. ${p.title}`, MARGIN, CONTENT_W, 5.2, 'Chapter 05', 10.5, 'bold', COLORS.forest);
    writeWrapped(p.summary, MARGIN + 3, CONTENT_W - 3, 4.6, 'Chapter 05', 9, 'normal', COLORS.muted);
    writeWrapped(`Focus Queries & Scope: ${p.searchIntents.join(' · ')}`, MARGIN + 3, CONTENT_W - 3, 4.5, 'Chapter 05', 8.8, 'normal', COLORS.obsidian);
    writeWrapped(`Execution: ${p.scope.join(' · ')}`, MARGIN + 3, CONTENT_W - 3, 4.5, 'Chapter 05', 8.8, 'normal', COLORS.obsidian);
    writeWrapped(`Note: ${p.note}`, MARGIN + 3, CONTENT_W - 3, 4.4, 'Chapter 05', 8.3, 'bold', COLORS.bronze);
    cursorY += 3;
  }

  // ==================== CHAPTER 06 ====================
  startChapterPage(
    'chapter-06',
    'Chapter 06 · Local Buzz, Campaigns & Repeat Loyalty',
    'Turn controlled destruction into Karachi social currency across six platforms and creator communities.'
  );
  writeWrapped(CHAPTER_06_PILLARS.productionCommitment.title, MARGIN, CONTENT_W, 5.2, 'Chapter 06', 10.5, 'bold', COLORS.forest);
  writeWrapped(CHAPTER_06_PILLARS.productionCommitment.description, MARGIN, CONTENT_W, 4.8, 'Chapter 06', 9, 'normal');
  writeWrapped(`Platforms: ${CHAPTER_06_PILLARS.productionCommitment.platforms.join(' · ')}`, MARGIN, CONTENT_W, 4.6, 'Chapter 06', 9, 'bold', COLORS.bronze);
  cursorY += 3;

  writeWrapped(CHAPTER_06_PILLARS.influencerEcosystem.title, MARGIN, CONTENT_W, 5.2, 'Chapter 06', 10.5, 'bold', COLORS.forest);
  writeWrapped(
    `Campaign Concepts: ${CHAPTER_06_PILLARS.influencerEcosystem.campaigns.join(' · ')}. ${CHAPTER_06_PILLARS.influencerEcosystem.note}`,
    MARGIN,
    CONTENT_W,
    4.8,
    'Chapter 06',
    9,
    'normal'
  );
  cursorY += 3;

  writeWrapped(CHAPTER_06_PILLARS.ugcCampaign.title, MARGIN, CONTENT_W, 5.2, 'Chapter 06', 10.5, 'bold', COLORS.forest);
  writeWrapped(CHAPTER_06_PILLARS.ugcCampaign.description, MARGIN, CONTENT_W, 4.8, 'Chapter 06', 9, 'normal');
  cursorY += 3;

  writeWrapped('FOUR STAGE PERFORMANCE FUNNEL', MARGIN, CONTENT_W, 5, 'Chapter 06', 9, 'bold', COLORS.bronze);
  for (const stage of CHAPTER_06_PILLARS.performanceFunnel) {
    writeWrapped(`${stage.stage}. ${stage.name} (${stage.metricFocus}): ${stage.detail}`, MARGIN, CONTENT_W, 4.7, 'Chapter 06', 8.9, 'normal');
    cursorY += 1.5;
  }

  // ==================== CHAPTER 07 ====================
  startChapterPage(
    'chapter-07',
    'Chapter 07 · 12 Month Roadmap & Commercial Accountability',
    'Four phased execution milestones paired with transparent Karachi KPI tracking.'
  );
  for (const ph of ROADMAP_PHASES) {
    ensureSpace(22, 'Chapter 07');
    writeWrapped(`${ph.phase} · ${ph.months} · ${ph.title}`, MARGIN, CONTENT_W, 5.2, 'Chapter 07', 10.2, 'bold', COLORS.forest);
    writeWrapped(`Objective: ${ph.objective}`, MARGIN + 3, CONTENT_W - 3, 4.6, 'Chapter 07', 8.9, 'normal', COLORS.muted);
    writeWrapped(`Focus: ${ph.focusItems.join(' · ')}`, MARGIN + 3, CONTENT_W - 3, 4.6, 'Chapter 07', 8.8, 'normal', COLORS.obsidian);
    cursorY += 2.5;
  }

  cursorY += 2;
  writeWrapped('ASPIRATIONAL 6 MONTH GROWTH BENCHMARKS (ILLUSTRATIVE ONLY)', MARGIN, CONTENT_W, 5, 'Chapter 07', 8.8, 'bold', COLORS.bronze);
  writeWrapped(
    ASPIRATIONAL_MILESTONES.map((m) => `${m.month}: ${m.targetRange} followers`).join(' · '),
    MARGIN,
    CONTENT_W,
    4.8,
    'Chapter 07',
    8.9,
    'normal'
  );
  cursorY += 2;

  writeWrapped('THREE PILLAR ACCOUNTABILITY & KPI SCOPE', MARGIN, CONTENT_W, 5, 'Chapter 07', 8.8, 'bold', COLORS.forest);
  for (const acc of ACCOUNTABILITY_PILLARS) {
    writeWrapped(`${acc.number}. ${acc.title} (${acc.metrics}): ${acc.detail}`, MARGIN, CONTENT_W, 4.7, 'Chapter 07', 8.9, 'normal');
  }
  cursorY += 2;
  writeWrapped(`Tracked KPIs: ${KPI_LIST.join(' · ')}`, MARGIN, CONTENT_W, 4.6, 'Chapter 07', 8.6, 'normal', COLORS.muted);
  cursorY += 3;
  writeWrapped(
    `Disclaimer: ${PERFORMANCE_DISCLAIMER.headline} ${PERFORMANCE_DISCLAIMER.body}`,
    MARGIN,
    CONTENT_W,
    4.5,
    'Chapter 07',
    8.4,
    'bold',
    COLORS.terracotta
  );

  // ==================== CHAPTER 08 (ONLY PRICE SECTION) ====================
  startChapterPage(
    'chapter-08',
    'Chapter 08 · Investment, Monthly Deliverables & Order Your Growth',
    'Confirmed 12 Month Partnership Investment & Single Column Deliverables Breakdown.'
  );

  // Investment Banner Box
  doc.setFillColor(...COLORS.forest);
  doc.roundedRect(MARGIN, cursorY, CONTENT_W, 28, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLORS.gold);
  const invHeader = sanitizePdfText(
    `MONTHLY PROFESSIONAL SERVICE FEE: ${COMMERCIAL_INVESTMENT.monthlyFeeFormatted} · CONTRACT: ${COMMERCIAL_INVESTMENT.contractDuration}`
  );
  recordText(invHeader);
  doc.text(invHeader, MARGIN + 6, cursorY + 8);

  doc.setFontSize(14);
  doc.setTextColor(...COLORS.ivory);
  const invMain = sanitizePdfText(
    `Total Annual Fee: ${COMMERCIAL_INVESTMENT.annualFeeFormatted} · ${COMMERCIAL_INVESTMENT.paymentTerms}`
  );
  recordText(invMain);
  doc.text(invMain, MARGIN + 6, cursorY + 18);
  cursorY += 34;

  // Mandatory Single-Column Deliverables List (01..08 stacked vertically)
  writeWrapped('MONTHLY CONTRACTUAL DELIVERABLES (ITEMS 01 TO 08)', MARGIN, CONTENT_W, 5, 'Chapter 08', 9, 'bold', COLORS.bronze);
  for (const item of CHAPTER_08_DELIVERABLES) {
    ensureSpace(16, 'Chapter 08');
    doc.setDrawColor(9, 9, 11);
    doc.setLineWidth(0.2);
    doc.line(MARGIN, cursorY - 2, PAGE_W - MARGIN, cursorY - 2);
    writeWrapped(`${item.number} · ${item.title} (${item.scopeSummary})`, MARGIN, CONTENT_W, 4.8, 'Chapter 08', 9.5, 'bold', COLORS.forest);
    writeWrapped(item.deliverableDetail, MARGIN + 4, CONTENT_W - 4, 4.5, 'Chapter 08', 8.7, 'normal', COLORS.obsidian);
    cursorY += 2.5;
  }

  // Separate Ad Budget
  cursorY += 2;
  writeWrapped(
    `SEPARATE ADVERTISING BUDGET: ${COMMERCIAL_INVESTMENT.adBudgetRangeFormatted} per active month`,
    MARGIN,
    CONTENT_W,
    5,
    'Chapter 08',
    9.2,
    'bold',
    COLORS.terracotta
  );
  writeWrapped(
    `Illustrative ${COMMERCIAL_INVESTMENT.adBudgetExampleTotal} starter split: ${COMMERCIAL_INVESTMENT.adBudgetSplit.map((s) => `${s.label}: ${s.amount}`).join(' · ')}. ${COMMERCIAL_INVESTMENT.adBudgetNote}.`,
    MARGIN,
    CONTENT_W,
    4.6,
    'Chapter 08',
    8.7,
    'normal'
  );

  // Exclusions & Add-ons
  cursorY += 3;
  writeWrapped('EXCLUSIONS & OPTIONAL CUSTOM ADD ONS', MARGIN, CONTENT_W, 5, 'Chapter 08', 8.8, 'bold', COLORS.bronze);
  writeWrapped(`Excluded Third Party Costs: ${EXCLUSIONS_LIST.join(' · ')}`, MARGIN, CONTENT_W, 4.5, 'Chapter 08', 8.6, 'normal');
  for (const addon of OPTIONAL_ADDONS) {
    writeWrapped(`Add On ${addon.number}: ${addon.title} (${addon.pricingNote}) · ${addon.summary}`, MARGIN, CONTENT_W, 4.5, 'Chapter 08', 8.6, 'normal', COLORS.muted);
  }

  // Responsibilities & Terms
  cursorY += 3;
  writeWrapped('CLIENT RESPONSIBILITIES & TERMS OF ENGAGEMENT', MARGIN, CONTENT_W, 5, 'Chapter 08', 8.8, 'bold', COLORS.forest);
  writeWrapped(CLIENT_RESPONSIBILITIES.join(' · '), MARGIN, CONTENT_W, 4.5, 'Chapter 08', 8.6, 'normal');
  cursorY += 2;
  writeWrapped(ENGAGEMENT_TERMS.map((t, idx) => `${idx + 1}. ${t}`).join(' '), MARGIN, CONTENT_W, 4.4, 'Chapter 08', 8.3, 'normal', COLORS.muted);

  // Closing & Direct Action Links
  cursorY += 4;
  ensureSpace(28, 'Chapter 08');
  writeWrapped(CLOSING_STATEMENT.headline, MARGIN, CONTENT_W, 5.5, 'Chapter 08', 11, 'bold', COLORS.forest);
  writeWrapped(CLOSING_STATEMENT.body, MARGIN, CONTENT_W, 4.6, 'Chapter 08', 8.9, 'normal');
  cursorY += 2;

  const ctaLine = `Order Your Growth · Email ${AGENCY_INFO.email} · WhatsApp ${AGENCY_INFO.phone} · ${AGENCY_INFO.websiteLabel}`;
  recordText(sanitizePdfText(ctaLine));
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.forest);
  doc.text(sanitizePdfText(ctaLine), MARGIN, cursorY);
  addExternalLink(MARGIN, cursorY - 4, 68, 5.5, `mailto:${AGENCY_INFO.email}`);
  addExternalLink(MARGIN + 69, cursorY - 4, 55, 5.5, AGENCY_INFO.whatsappHref);
  addExternalLink(MARGIN + 125, cursorY - 4, 48, 5.5, AGENCY_INFO.websiteUrl);

  // Populate clickable TOC internal links on Page 2
  doc.setPage(2);
  for (const pos of tocPositions) {
    const targetPage = chapterPageMap[pos.id];
    if (targetPage) {
      doc.link(MARGIN, pos.y - 5, CONTENT_W, 13, { pageNumber: targetPage });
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
