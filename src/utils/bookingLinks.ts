import { AGENCY_INFO, CLIENT_PROFILE, COMMERCIAL_INVESTMENT } from '../data/proposalData';

export interface BookingBriefParams {
  engagementScope: string;
  contactName: string;
  contactPhone: string;
  notes: string;
}

export const BOOKING_SCOPE_OPTIONS = [
  'Full 12 Month Growth Retainer (PKR 350,000 Monthly)',
  'Retainer + Phase 3 Karachi Ad Budget Planning',
  'Retainer + Custom Add On Discovery Call',
] as const;

export function buildBookingSubject(scope: string): string {
  return `Breaking Point Karachi · ${scope} · Rex Media`;
}

export function buildBookingMessage(params: BookingBriefParams): string {
  const lines = [
    `Hello ${AGENCY_INFO.name} Team,`,
    '',
    `We are ready to proceed with the 12 Month Commercial Growth Proposal for ${CLIENT_PROFILE.brandName} (${CLIENT_PROFILE.branchAddress}).`,
    `Selected Scope: ${params.engagementScope}`,
    `Confirmed Monthly Service Fee: ${COMMERCIAL_INVESTMENT.monthlyFeeFormatted} (${COMMERCIAL_INVESTMENT.annualFeeFormatted} across ${COMMERCIAL_INVESTMENT.contractDuration})`,
  ];

  if (params.contactName.trim()) {
    lines.push(`Representative Name: ${params.contactName.trim()}`);
  }
  if (params.contactPhone.trim()) {
    lines.push(`Contact Phone: ${params.contactPhone.trim()}`);
  }
  if (params.notes.trim()) {
    lines.push(`Notes & Preferred Kickoff Window: ${params.notes.trim()}`);
  }

  lines.push('');
  lines.push(`Client Instagram: ${CLIENT_PROFILE.instagramHandle} · Agency Instagram: ${AGENCY_INFO.instagramHandle}`);
  lines.push(`Please share the formal service agreement and kickoff checklist.`);
  return lines.join('\n');
}

export function buildEmailProviderLinks(params: BookingBriefParams) {
  const to = AGENCY_INFO.email;
  const subject = encodeURIComponent(buildBookingSubject(params.engagementScope));
  const body = encodeURIComponent(buildBookingMessage(params));

  return {
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${subject}&body=${body}`,
    zoho: `https://mail.zoho.com/zm/#compose?to=${encodeURIComponent(to)}&subject=${subject}&body=${body}`,
    outlook: `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(to)}&subject=${subject}&body=${body}`,
    mailto: `mailto:${to}?subject=${subject}&body=${body}`,
    whatsapp: `${AGENCY_INFO.whatsappHref}?text=${body}`,
  };
}
