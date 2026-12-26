import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  DIVE_DURATION_SEC,
  evaluateDivePose,
  shouldBypassIntro,
  computeResponsiveIntroFraming,
} from './diveMath';
import { computeRelativeLuminance, resolveCursorThemeFromStack } from './cursorTheme';
import {
  buildOrbitalStations2DLayout,
  filterStationIdsByPreset,
  ORBITAL_CONDUIT_LINKS,
  STAGE_2D_WIDTH,
  STAGE_2D_HEIGHT,
} from './orbitalGraph';
import {
  BOOKING_SCOPE_OPTIONS,
  buildBookingMessage,
  buildBookingSubject,
  buildEmailProviderLinks,
} from './bookingLinks';
import { buildProposalPdfDocument } from './pdfGenerator';
import {
  AGENCY_INFO,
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
  ORBITAL_SERVICES,
  PERFORMANCE_DISCLAIMER,
  ROADMAP_PHASES,
  STRATEGY_PILLARS,
} from '../data/proposalData';

const HYPHEN_OR_DASH_RE = /[-–—]/;

function assertNoHyphensDeep(value: unknown, pathLabel: string): void {
  if (typeof value === 'string') {
    if (value.startsWith('http://') || value.startsWith('https://') || value.startsWith('mailto:') || value.startsWith('tel:') || value.startsWith('/src/')) {
      return;
    }
    if (value.startsWith('chapter-')) {
      return;
    }
    // Skip internal service/DOM IDs like 'content-production'
    if (/^[a-z0-9-]+$/.test(value) && value.includes('-') && !value.includes(' ')) {
      return;
    }
    assert.equal(
      HYPHEN_OR_DASH_RE.test(value),
      false,
      `Found prohibited hyphen or dash at ${pathLabel}: "${value}"`
    );
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, idx) => assertNoHyphensDeep(item, `${pathLabel}[${idx}]`));
    return;
  }
  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      if (k === 'id' || k === 'fromId' || k === 'toId' || k === 'mapsUrl' || k === 'instagramUrl' || k === 'websiteUrl' || k === 'whatsappHref' || k === 'telHref') {
        continue;
      }
      assertNoHyphensDeep(v, `${pathLabel}.${k}`);
    }
  }
}

test('Intro crate smash and dive timeline respects bounds, hammer strike, shatter, and plunge', () => {
  const pre = evaluateDivePose(-5);
  assert.equal(pre.progress, 0);
  assert.equal(pre.shatterProgress, 0);
  assert.equal(pre.shardBurstProgress, 0);
  assert.equal(pre.completed, false);

  const windup = evaluateDivePose(DIVE_DURATION_SEC * 0.12);
  assert.ok(windup.hammerSwingRad > 1.1, 'Hammer should wind up high before strike');
  assert.equal(windup.shatterProgress, 0, 'Lid should stay intact until strike impact');

  const strike = evaluateDivePose(DIVE_DURATION_SEC * 0.25);
  assert.ok(strike.impactFlash > 0.7, 'Impact flash should peak right on hammer strike');
  assert.ok(strike.shatterProgress > 0, 'Box seal begins shattering immediately upon strike');

  const openCore = evaluateDivePose(DIVE_DURATION_SEC * 0.62);
  assert.ok(openCore.shatterProgress > 0.98, 'Box top shards must clear open before camera plunge');
  assert.ok(openCore.interiorGlow > 0.95);

  const end = evaluateDivePose(DIVE_DURATION_SEC + 10);
  assert.equal(end.progress, 1);
  assert.equal(end.veilOpacity, 1);
  assert.equal(end.completed, true);
  assert.ok(end.fovOffsetDeg >= 33 && end.fovOffsetDeg <= 34.01);

  assert.equal(shouldBypassIntro('?autostart=1', false), true);
  assert.equal(shouldBypassIntro('?foo=bar', true), true);
  assert.equal(shouldBypassIntro('', false), false);

  const mobileFrame = computeResponsiveIntroFraming(390, 844);
  const desktopFrame = computeResponsiveIntroFraming(1440, 900);
  assert.ok(mobileFrame.fov > desktopFrame.fov);
});

test('Dynamic cursor luminance resolves dark vs light surfaces cleanly', () => {
  assert.ok(computeRelativeLuminance(9, 9, 11) < 0.05);
  assert.ok(computeRelativeLuminance(244, 244, 246) > 0.88);
  assert.ok(computeRelativeLuminance(255, 255, 255) > 0.99);

  assert.equal(
    resolveCursorThemeFromStack([{ explicitTheme: 'dark' }, { backgroundColor: 'rgb(255, 255, 255)' }]),
    'light'
  );
  assert.equal(
    resolveCursorThemeFromStack([{ backgroundColor: 'rgba(0, 0, 0, 0)' }, { backgroundColor: 'rgb(9, 9, 11)' }]),
    'light'
  );
  assert.equal(
    resolveCursorThemeFromStack([{ backgroundColor: 'rgb(244, 244, 246)' }]),
    'dark'
  );
});

test('Chapter 04 2D growth graph presets, coordinates, and conduit layout integrity', () => {
  const layout0 = buildOrbitalStations2DLayout(0);
  const layout1 = buildOrbitalStations2DLayout(1);
  assert.equal(layout0.length, 8);
  assert.equal(layout1.length, 8);

  const cx = STAGE_2D_WIDTH / 2;
  const cy = STAGE_2D_HEIGHT / 2;
  assert.ok(
    Math.hypot(layout1[0].x - cx, layout1[0].y - cy) >
      Math.hypot(layout0[0].x - cx, layout0[0].y - cy),
    'Spread factor 1 should expand 2D station distance from center hub'
  );
  layout1.forEach((node) => {
    assert.ok(node.leftPct > 5 && node.leftPct < 95);
    assert.ok(node.topPct > 5 && node.topPct < 95);
  });

  assert.equal(filterStationIdsByPreset('all').length, 8);
  assert.equal(filterStationIdsByPreset('demand').length, 4);
  assert.equal(filterStationIdsByPreset('trust').length, 2);
  assert.equal(filterStationIdsByPreset('conversion').length, 2);
  assert.ok(ORBITAL_CONDUIT_LINKS.length >= 8);
});

test('Proposal integrity, Karachi exclusivity, zero upfront pricing, and zero hyphens/dashes', () => {
  assert.equal(CHAPTER_NAV.length, 8);
  assert.equal(CHAPTER_03_COMPETITORS.length, 5);
  assert.equal(ORBITAL_SERVICES.length, 8);
  assert.equal(CHAPTER_08_DELIVERABLES.length, 8);
  assert.equal(COMMERCIAL_INVESTMENT.monthlyFeeNumeric, 280000);
  assert.equal(COMMERCIAL_INVESTMENT.monthlyFeeFormatted, 'PKR 280,000');
  assert.equal(ENGAGEMENT_TERMS.length, 10);
  assert.equal(AGENCY_INFO.email, 'contact@rexmedia.ae');
  assert.equal(AGENCY_INFO.phone, '+923102908090');
  assert.equal(AGENCY_INFO.instagramHandle, '@rexmedia');

  // Verify CNAME and index.html metadata
  const cname = fs.readFileSync(path.resolve('public/CNAME'), 'utf8').trim();
  assert.equal(cname, 'breakingpoint.rexmedia.ae');
  assert.equal(CLIENT_PROFILE.subdomain, cname);

  const indexHtml = fs.readFileSync(path.resolve('index.html'), 'utf8');
  const titleMatch = indexHtml.match(/<title>([^<]+)<\/title>/);
  assert.ok(titleMatch && titleMatch[1]);
  assert.equal(HYPHEN_OR_DASH_RE.test(titleMatch[1]), false, 'HTML <title> must have zero hyphens/dashes');
  assert.ok(indexHtml.includes('https://breakingpoint.rexmedia.ae/'));

  // Verify zero Lahore / fiftyseven mentions and zero pricing in Chapters 01-07
  const earlyChaptersJson = JSON.stringify({
    CHAPTER_01_COPY,
    CHAPTER_02_AUDIT,
    CHAPTER_03_COMPETITORS,
    ORBITAL_SERVICES,
    STRATEGY_PILLARS,
    CHAPTER_05_PILLARS,
    CHAPTER_06_PILLARS,
    ROADMAP_PHASES,
    KPI_LIST,
    PERFORMANCE_DISCLAIMER,
  });
  assert.equal(/lahore|fiftyseven|byfiftyseven/i.test(earlyChaptersJson), false);
  assert.equal(/280,000|350,000|4,200,000|80,000|150,000|PKR/i.test(earlyChaptersJson), false, 'Chapters 01-07 must contain zero pricing');

  const allProposalCopyJson = JSON.stringify({
    CHAPTER_NAV,
    FOUR_PILLAR_PHILOSOPHY,
    CHAPTER_01_COPY,
    CHAPTER_02_AUDIT,
    CHAPTER_03_COMPETITORS,
    ORBITAL_SERVICES,
    STRATEGY_PILLARS,
    CHAPTER_05_PILLARS,
    CHAPTER_06_PILLARS,
    ROADMAP_PHASES,
    KPI_LIST,
    PERFORMANCE_DISCLAIMER,
    COMMERCIAL_INVESTMENT,
    CHAPTER_08_DELIVERABLES,
    EXCLUSIONS_LIST,
    CLIENT_RESPONSIBILITIES,
    ENGAGEMENT_TERMS,
    CLOSING_STATEMENT,
  });
  const BANNED_SCOPE_RE =
    /350,000|4,200,000|contract duration|payment terms|payable monthly in advance|annual fee|annual commitment|annual total|\b12 months?\b|optional custom add|custom quotation|\bseo\b|\baio\b|\bgeo\b|website|hosting|domain/i;
  assert.equal(
    BANNED_SCOPE_RE.test(allProposalCopyJson),
    false,
    'Proposal data must not contain removed pricing, contract duration, payment terms, add-ons, SEO/AIO/GEO, or website mentions'
  );
  assert.equal(BANNED_SCOPE_RE.test(titleMatch[1]), false, 'HTML <title> must not contain removed terms');

  // Verify zero hyphens/dashes across all user-facing proposal data
  assertNoHyphensDeep(
    {
      AGENCY_INFO,
      CLIENT_PROFILE,
      CHAPTER_NAV,
      FOUR_PILLAR_PHILOSOPHY,
      CHAPTER_01_COPY,
      CHAPTER_02_AUDIT,
      CHAPTER_03_COMPETITORS,
      ORBITAL_SERVICES,
      STRATEGY_PILLARS,
      CHAPTER_05_PILLARS,
      CHAPTER_06_PILLARS,
      ROADMAP_PHASES,
      KPI_LIST,
      PERFORMANCE_DISCLAIMER,
      COMMERCIAL_INVESTMENT,
      CHAPTER_08_DELIVERABLES,
      EXCLUSIONS_LIST,
      CLIENT_RESPONSIBILITIES,
      ENGAGEMENT_TERMS,
      CLOSING_STATEMENT,
    },
    'proposalData'
  );

  // Verify booking message templates have zero hyphens/dashes
  const subject = buildBookingSubject(BOOKING_SCOPE_OPTIONS[0]);
  const msg = buildBookingMessage({
    engagementScope: BOOKING_SCOPE_OPTIONS[0],
    contactName: 'Usman Tariq',
    contactPhone: '03200809881',
    notes: 'Launch next Monday',
  });
  assert.equal(HYPHEN_OR_DASH_RE.test(subject), false);
  assert.equal(HYPHEN_OR_DASH_RE.test(msg), false);
  assert.ok(msg.includes('@breakingpointkhi'));
  assert.ok(msg.includes('@rexmedia'));

  assert.ok(msg.includes('PKR 280,000'));
  assert.equal(/12 month|350,000|4,200,000|\bseo\b|\baio\b|\bgeo\b|website/i.test(msg), false);

  const links = buildEmailProviderLinks({
    engagementScope: BOOKING_SCOPE_OPTIONS[0],
    contactName: 'Usman',
    contactPhone: '03200809881',
    notes: '',
  });
  assert.ok(links.whatsapp.startsWith('https://wa.me/923102908090?text='));
  assert.ok(links.mailto.startsWith('mailto:contact@rexmedia.ae?'));
});

test('Synchronous branded PDF output includes balanced pages, logo, links, Chapter 01 hook & Chapter 08 pricing without hyphens/dashes', () => {
  const result = buildProposalPdfDocument();
  assert.ok(result.pageCount >= 9 && result.pageCount <= 16, `Expected 9-16 PDF pages, got ${result.pageCount}`);

  const allText = result.extractedStrings.join('\n');
  assert.ok(allText.includes(CHAPTER_01_COPY.headline));
  assert.ok(allText.includes('PKR 280,000'));
  assert.ok(allText.includes('contact@rexmedia.ae'));
  assert.ok(allText.includes('+923102908090'));
  assert.ok(allText.includes('@rexmedia'));
  assert.ok(allText.includes('@breakingpointkhi'));
  assert.equal(/lahore|fiftyseven/i.test(allText), false);
  assert.equal(
    /350,000|4,200,000|contract duration|payment terms|payable monthly in advance|annual total|\b12 months?\b|optional custom add|custom quotation|\bseo\b|\baio\b|\bgeo\b/i.test(
      allText
    ),
    false,
    'PDF text must not contain removed pricing, contract duration, payment terms, add-ons, or SEO/AIO/GEO mentions'
  );
  // Allow only the agency URL label ("Website: www.rexmedia.ae") and disallow website-service copy
  assert.equal(/website care|website maintenance|website redesign|website traffic|site conversion/i.test(allText), false);

  for (const s of result.extractedStrings) {
    assert.equal(HYPHEN_OR_DASH_RE.test(s), false, `PDF string contains hyphen or dash: "${s}"`);
  }

  assert.ok(result.externalLinks.includes('mailto:contact@rexmedia.ae'));
  assert.ok(result.externalLinks.includes('https://wa.me/923102908090'));
  assert.ok(result.externalLinks.includes('tel:+923102908090'));
  assert.ok(result.externalLinks.includes('https://www.rexmedia.ae'));
  assert.ok(result.externalLinks.includes(AGENCY_INFO.instagramUrl));
  assert.ok(result.externalLinks.includes(CLIENT_PROFILE.instagramUrl));

  const pdfBytes = result.doc.output('arraybuffer');
  assert.ok(pdfBytes.byteLength > 15000, 'PDF output must contain substantial content and embedded logo');
});
