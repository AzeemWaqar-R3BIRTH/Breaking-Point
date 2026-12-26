export interface AgencyInfo {
  name: string;
  tagline: string;
  email: string;
  phone: string;
  telHref: string;
  whatsappHref: string;
  websiteUrl: string;
  websiteLabel: string;
  instagramHandle: string;
  instagramUrl: string;
}

export interface ClientProfile {
  brandName: string;
  shortName: string;
  industry: string;
  city: string;
  branchAddress: string;
  reservationPhone: string;
  instagramHandle: string;
  instagramUrl: string;
  mapsUrl: string;
  auditFollowers: number;
  auditPosts: number;
  baselineFollowersRef: number;
  tagline: string;
  subdomain: string;
}

export interface ChapterNavItem {
  id: string;
  number: string;
  shortLabel: string;
  fullTitle: string;
}

export interface OrbitalServiceItem {
  id: string;
  number: string;
  title: string;
  classification: string;
  category: 'demand' | 'trust' | 'conversion';
  problemSolved: string;
  execution: string;
  commercialOutcome: string;
  cadenceLabel: string;
}

export interface StrategyPillar {
  number: string;
  title: string;
  purpose: string;
  summary: string;
  items: string[];
  disclaimer?: string;
}

export interface CompetitorItem {
  number: string;
  name: string;
  positioning: string;
  whyTheyStealClients: string;
  counterStrategy: string;
}

export interface RoadmapPhase {
  phase: string;
  months: string;
  title: string;
  objective: string;
  focusItems: string[];
}

export interface GrowthMilestone {
  month: string;
  targetRange: string;
  midpoint: number;
}

export interface DeliverableLineItem {
  number: string;
  title: string;
  scopeSummary: string;
  deliverableDetail: string;
}

export const AGENCY_INFO: AgencyInfo = {
  name: 'Rex Media',
  tagline: 'Strategy. Creativity. Digital Growth.',
  email: 'contact@rexmedia.ae',
  phone: '+923102908090',
  telHref: 'tel:+923102908090',
  whatsappHref: 'https://wa.me/923102908090',
  websiteUrl: 'https://www.rexmedia.ae',
  websiteLabel: 'www.rexmedia.ae',
  instagramHandle: '@rexmedia',
  instagramUrl: 'https://www.instagram.com/rexmedia/',
};

export const CLIENT_PROFILE: ClientProfile = {
  brandName: 'Breaking Point Karachi',
  shortName: 'Breaking Point',
  industry: 'Controlled Destruction & Rage Room Entertainment',
  city: 'Karachi, Pakistan',
  branchAddress: 'Plot 98C, Zulfiqar Commercial, Street 3, DHA Phase 8, Karachi',
  reservationPhone: '03200809881',
  instagramHandle: '@breakingpointkhi',
  instagramUrl: 'https://www.instagram.com/breakingpointkhi/',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Breaking+Point+Karachi+Plot+98C+Zulfiqar+Commercial+DHA+Phase+8+Karachi',
  auditFollowers: 162,
  auditPosts: 26,
  baselineFollowersRef: 180,
  tagline: 'Less stress. More smash.',
  subdomain: 'breakingpoint.rexmedia.ae',
};

export const EDITORIAL_IMAGES = {
  rageRoomStage: '/src/assets/images/rage_room_editorial_stage_1797965806487.jpg',
  cinemaProduction: '/src/assets/images/cinema_reels_production_1797965807949.jpg',
  kineticShatter: '/src/assets/images/kinetic_shatter_macro_1797965808071.jpg',
};

export const CHAPTER_NAV: ChapterNavItem[] = [
  { id: 'chapter-01', number: '01', shortLabel: 'Wake Up', fullTitle: 'Chapter 01 · The Urgent Wake Up' },
  { id: 'chapter-02', number: '02', shortLabel: 'Audit', fullTitle: 'Chapter 02 · Brand Audit & The Revenue Leak' },
  { id: 'chapter-03', number: '03', shortLabel: 'Rivals', fullTitle: 'Chapter 03 · The Competitive Landscape' },
  { id: 'chapter-04', number: '04', shortLabel: 'System', fullTitle: 'Chapter 04 · Core Growth Architecture' },
  { id: 'chapter-05', number: '05', shortLabel: 'Maps & Brand', fullTitle: 'Chapter 05 · Local Maps, Reviews & Strategy' },
  { id: 'chapter-06', number: '06', shortLabel: 'Content', fullTitle: 'Chapter 06 · Buzz, Creators & Loyalty' },
  { id: 'chapter-07', number: '07', shortLabel: 'Roadmap', fullTitle: 'Chapter 07 · Growth Roadmap & KPIs' },
  { id: 'chapter-08', number: '08', shortLabel: 'Investment', fullTitle: 'Chapter 08 · Investment & Order Growth' },
];

export const FOUR_PILLAR_PHILOSOPHY = [
  {
    number: '01',
    statement: 'Entertainment gets them views.',
    pillar: 'Entertainment Content',
  },
  {
    number: '02',
    statement: 'Relatable content gets them shares.',
    pillar: 'Relatable Content',
  },
  {
    number: '03',
    statement: 'Educational content gives the brand differentiation.',
    pillar: 'Educational Content',
  },
  {
    number: '04',
    statement: 'Performance marketing gets them customers.',
    pillar: 'Performance Marketing',
  },
];

export const CHAPTER_01_COPY = {
  eyebrow: 'Chapter 01 · The Urgent Wake Up',
  headline:
    'Karachi craves an unforgettable way to blow off steam. Why are only 162 followers finding your DHA Phase 8 rooms while louder leisure venues take the weekend?',
  subheadline:
    'Breaking Point Karachi already holds the physical room, safety gear, and raw spectacle in Zulfiqar Commercial. What is missing is a consistent Karachi growth engine turning everyday frustration into booked sessions, group outings, and corporate slots.',
  waitingCosts: [
    {
      number: '01',
      title: 'Empty Weekday & Off Peak Bays',
      detail:
        'Without steady Karachi content and WhatsApp ad funnels, weekday capacity in DHA Phase 8 sits idle while overhead continues running.',
    },
    {
      number: '02',
      title: 'Low Discovery Beyond Word of Mouth',
      detail:
        'At 162 Instagram followers and 26 posts, thousands of Karachi students, couples, and teams searching for weekend plans never see Breaking Point.',
    },
    {
      number: '03',
      title: 'Lost High Value Group & Corporate Bookings',
      detail:
        'Birthday organizers and Karachi corporate HR planners book familiar venues because no structured group showcase or inquiry journey reaches them.',
    },
    {
      number: '04',
      title: 'Map Visibility & Profile Handoffs Lost',
      detail:
        'When local prospects check DHA Phase 8 maps or inspect @breakingpointkhi, incomplete social proof and unguided inquiry steps hand warm bookings to rivals.',
    },
  ],
  immediateGains: [
    {
      number: '01',
      title: 'Recognised Karachi Category Destination',
      detail:
        'Position Breaking Point beyond a novelty room into Karachi go to recreational venue for friends, couples, birthdays, and team events.',
    },
    {
      number: '02',
      title: 'Four Pillar Content Engine Built to Scale',
      detail:
        'Launch 10 to 12 original professionally produced reels monthly across Entertainment, Relatable Karachi humour, Science of Rage education, and Conversion.',
    },
    {
      number: '03',
      title: 'Cross Platform Reach Across Six Channels',
      detail:
        'Expand every shoot beyond Instagram to TikTok, Facebook Reels, YouTube, YouTube Shorts, and LinkedIn for maximum Karachi organic discovery.',
    },
    {
      number: '04',
      title: 'Structured Inquiries & Measurable Tracking',
      detail:
        'Connect Google Business Profile map signals, founder branding, creator collaborations, and Karachi paid campaigns directly to WhatsApp booking inquiries.',
    },
  ],
};

export const CHAPTER_02_AUDIT = {
  eyebrow: 'Chapter 02 · Brand Audit & The Revenue Leak',
  headline: 'You have already built the hardest part in DHA Phase 8. Now stop leaking digital demand.',
  intro:
    'Rex Media audited Breaking Point Karachi as a standalone Karachi leisure destination. You already own a bold physical experience with strong visual energy. Our mandate is to protect those foundations while sealing every leak between discovery and confirmed WhatsApp reservations.',
  strengths: [
    {
      title: 'Prime DHA Phase 8 Commercial Footprint',
      detail:
        'Located at Plot 98C, Zulfiqar Commercial, Street 3, DHA Phase 8, right inside one of Karachi highest intent youth, lifestyle, and corporate corridors.',
    },
    {
      title: 'Naturally Viral Sensory Format',
      detail:
        'Controlled smashing, safety visors, sledgehammers, and slow motion glass shatter create immediate visual magnetism that ordinary restaurants and lounges lack.',
    },
    {
      title: 'Clear Reservation Identity & Visual Edge',
      detail:
        'Existing brand tagline Less stress. More smash. and direct reservation line 03200809881 establish a focused, high energy industrial tone.',
    },
    {
      title: 'Versatile Multi Audience Appeal',
      detail:
        'Equally compelling for solo stress relief, university friend groups, couples outings, milestone birthdays, and corporate team building events.',
    },
  ],
  leaks: [
    {
      title: 'Single Channel Dependence & Small Footprint',
      detail:
        'Sitting at 162 followers and 26 posts on Instagram without active TikTok, YouTube Shorts, Facebook, or LinkedIn distribution leaves most of Karachi unaware.',
    },
    {
      title: 'No Relatable Karachi Storytelling Series',
      detail:
        'Posting occasional flyers misses viral shares. Audiences share content reflecting Karachi traffic, Monday work stress, exams, and group dynamics.',
    },
    {
      title: 'Missing Educational Brand Differentiation',
      detail:
        'Without a signature intellectual series like The Science of Rage, audiences view a rage room as a one time stunt rather than an iconic culture brand.',
    },
    {
      title: 'Unoptimised Maps, Proof & Booking Funnel',
      detail:
        'Absent Google Business Profile freshness, inconsistent guest review momentum, and unguided social to WhatsApp retargeting leak warm prospects before they message 03200809881.',
    },
  ],
  marketingObjectives: [
    'Build widespread brand awareness exclusively within Karachi.',
    'Establish Breaking Point as a premier recreational entertainment destination.',
    'Develop a consistent, recognisable dark industrial content identity.',
    'Increase non follower organic reach and meaningful engagement.',
    'Produce highly shareable Karachi relatable reels and cultural memes.',
    'Differentiate via The Science of Rage with responsible non clinical framing.',
    'Strengthen Google Business Profile completeness and authentic guest review velocity.',
    'Clarify room packages, safety highlights, and direct WhatsApp booking flows.',
    'Generate qualified WhatsApp inquiries and group booking leads via paid ads.',
    'Partner with Karachi lifestyle, comedy, university, and corporate creators.',
    'Unlock recurring corporate team building, birthday, and special event bookings.',
    'Amplify social proof through consent led customer UGC and review workflows.',
    'Elevate founder and leadership visibility via Personal Branding Consultancy.',
    'Maintain transparent data feedback loops tied to real inquiry cost.',
  ],
};

export const CHAPTER_03_COMPETITORS: CompetitorItem[] = [
  {
    number: '01',
    name: 'Trampoline & Indoor Adventure Parks (Clifton & DHA)',
    positioning: 'High energy family and teen group activity venues across Clifton and DHA corridors.',
    whyTheyStealClients:
      'High posting frequency, familiar group packages, and active local Google Maps review momentum across Clifton and DHA.',
    counterStrategy:
      'Own the 18 to 35 urban stress relief and adrenaline niche with cinematic slow motion reels, relatable office humor, and birthday group packages.',
  },
  {
    number: '02',
    name: 'Escape Rooms & Mystery Quest Venues (Karachi)',
    positioning: 'Structured team puzzle experiences marketed heavily to university squads and corporate HR.',
    whyTheyStealClients:
      'Clear corporate team building framing, strong review volume, and organised group booking messaging.',
    counterStrategy:
      'Position Breaking Point Corporate Sessions as the unmatched high energy team release with LinkedIn outreach, creator challenges, and direct WhatsApp booking.',
  },
  {
    number: '03',
    name: 'Paintball & Tactical Combat Arenas (Karachi)',
    positioning: 'Adrenaline outdoor and semi indoor group combat parks attracting friend circles on weekends.',
    whyTheyStealClients:
      'Heavy peer to peer tagging from action clips and competitive group tournament storylines.',
    counterStrategy:
      'Launch Bring Your Most Frustrated Friend and Who Needs a Break the Most creator duels right inside DHA Phase 8 with zero weather or commute friction.',
  },
  {
    number: '04',
    name: 'Go Karting & Motorsport Tracks (Karachi)',
    positioning: 'Iconic weekend speed and competition destinations backed by constant influencer vlogs.',
    whyTheyStealClients:
      'Strong creator visibility and aspirational POV video formats across TikTok, Instagram Reels, and YouTube Shorts.',
    counterStrategy:
      'Distribute 10 to 12 studio grade reels monthly across six platforms featuring ASMR shatter audio, first time reactions, and couples editions.',
  },
  {
    number: '05',
    name: 'VR Arcades & Indoor Gaming Lounges (DHA & Clifton)',
    positioning: 'Accessible climate controlled hangouts popular for casual evenings and couples dates.',
    whyTheyStealClients:
      'High convenience and strong weekend discovery among young crowds dining near DHA and Clifton.',
    counterStrategy:
      'Capture tactile physical satisfaction that screens cannot replicate, backed by Write It Before You Break It UGC and active Google Business Profile updates.',
  },
];

export const ORBITAL_SERVICES: OrbitalServiceItem[] = [
  {
    id: 'content-production',
    number: '01',
    title: 'Professional Content Production',
    classification: 'Demand & Content · Contractual Core',
    category: 'demand',
    problemSolved:
      'Eliminates sporadic low quality phone flyers that fail to capture the adrenaline and visual drama of Breaking Point.',
    execution:
      '10 to 12 original professionally produced reels every month plus supporting static and carousel graphics, scripting, creative direction, shoots, photography, and editing.',
    commercialOutcome:
      'Builds an unmistakable dark industrial content library engineered for scroll stopping views and Karachi brand authority.',
    cadenceLabel: '10 to 12 Original Reels Monthly + Carousels',
  },
  {
    id: 'cross-platform',
    number: '02',
    title: 'Cross Platform Distribution',
    classification: 'Demand & Content · Multi Channel',
    category: 'demand',
    problemSolved:
      'Ends single channel reliance on Instagram where reach ceilings limit discovery across Karachi demographics.',
    execution:
      'Adapt, format, caption, and publish assets natively across Instagram, Facebook, TikTok, YouTube, YouTube Shorts, and LinkedIn.',
    commercialOutcome:
      'Multiplies organic surface area from every single shoot across youth, couples, and corporate decision makers in Karachi.',
    cadenceLabel: '6 Synchronised Platforms',
  },
  {
    id: 'social-management',
    number: '03',
    title: 'Complete Social Media Management',
    classification: 'Demand & Content · Daily Presence',
    category: 'demand',
    problemSolved:
      'Fixes irregular posting, cluttered highlights, and unguided comment or DM responses that lose warm inquiries.',
    execution:
      'Monthly content calendar, scheduled publishing, highlight architecture, profile optimisation, daily stories where assets permit, and inquiry coordination.',
    commercialOutcome:
      'Presents a cohesive, credible venue profile whenever Karachi customers check @breakingpointkhi before booking.',
    cadenceLabel: 'Monthly Calendar, Scheduling & Daily Stories',
  },
  {
    id: 'influencer-collabs',
    number: '04',
    title: 'Influencer & Creator Collaborations',
    classification: 'Demand & Content · Karachi Creators',
    category: 'demand',
    problemSolved:
      'Overcomes the cold start problem of 162 followers by borrowing established trust inside Karachi communities.',
    execution:
      'Shortlist Karachi lifestyle, comedy, food, student, couples, and workplace creators for Bring Your Most Frustrated Friend and Creator Challenge campaigns.',
    commercialOutcome:
      'Drives rapid local social proof and peer referrals while keeping creator fees transparent and client approved.',
    cadenceLabel: 'Curated Karachi Creator Campaigns',
  },
  {
    id: 'ugc-reputation',
    number: '05',
    title: 'Customer UGC & Brand Reputation',
    classification: 'Trust & Maps · Social Proof',
    category: 'trust',
    problemSolved:
      'Turns private guest excitement inside the room into public proof that persuades sceptical first time visitors.',
    execution:
      'Consent led customer reaction captures, testimonials, review generation, WhatsApp journey guidance, and Write It Before You Break It story campaigns.',
    commercialOutcome:
      'Creates authentic peer validation and stronger referral momentum without fabricated claims.',
    cadenceLabel: 'Consent Based UGC & Review Engine',
  },
  {
    id: 'performance-ads',
    number: '06',
    title: 'Karachi Performance Marketing',
    classification: 'Conversion & Strategy · Paid Scaling',
    category: 'conversion',
    problemSolved:
      'Converts organic views and profile curiosity into direct WhatsApp inquiries, birthday bookings, and corporate events.',
    execution:
      'Selective Karachi only Meta and social campaigns activated upon client approval covering awareness, video views, engagement, WhatsApp inquiries, and retargeting.',
    commercialOutcome:
      'Measures real cost per inquiry and cost per confirmed booking where tracking is available so ad spend works commercially.',
    cadenceLabel: 'Targeted Paid Activation & Retargeting',
  },
  {
    id: 'maps-reputation',
    number: '07',
    title: 'Google Business Profile & Maps Presence',
    classification: 'Trust & Maps · Local Discovery',
    category: 'trust',
    problemSolved:
      'Eliminates stale map pin details and low review density when Karachi residents check DHA Phase 8 directions or nearby leisure spots.',
    execution:
      'Google Business Profile completeness, verified DHA Phase 8 hours and contact sync, authentic venue photography updates, and systematic post session review velocity.',
    commercialOutcome:
      'Builds instant map pin trust so nearby friend groups, couples, and corporate organisers tap directions or call 03200809881 with confidence.',
    cadenceLabel: 'Maps Pin Care + Review Velocity',
  },
  {
    id: 'consultancy-branding',
    number: '08',
    title: 'Business Consultancy & Personal Branding',
    classification: 'Conversion & Strategy · Executive Advisory',
    category: 'conversion',
    problemSolved:
      'Aligns room package framing, WhatsApp inquiry conversion, and founder authority directly with Breaking Point commercial goals.',
    execution:
      'Ongoing Karachi market and pricing package consultancy, corporate and birthday funnel strategy, WhatsApp DM response scripts, plus Founder Personal Branding Consultancy.',
    commercialOutcome:
      'Removes booking friction inside DMs and WhatsApp while building founder credibility for corporate partnerships and PR.',
    cadenceLabel: 'Commercial Strategy + Founder Advisory',
  },
];

export const STRATEGY_PILLARS: StrategyPillar[] = [
  {
    number: '01',
    title: 'Entertainment Content',
    purpose: 'Capture attention and increase visibility across Karachi feeds.',
    summary:
      'Breaking Point possesses an inherently kinetic visual product. We frame every swing, slow motion glass burst, and visceral room setup to stop the scroll within the first two seconds.',
    items: [
      'Slow motion destruction sequences',
      'Satisfying smashing compilations',
      'ASMR destruction sound design',
      'Customers choosing objects to break',
      'Creative timed room challenges',
      'First time visitor reactions',
      'Friends competing head to head',
      'Couples and group experience highlights',
      'Cinematic brand experience reels',
      'Behind the scenes prep and safety',
      'Room and package showcases',
    ],
  },
  {
    number: '02',
    title: 'Relatable Content',
    purpose: 'Increase shares, comments, tags, and cultural connection in Karachi.',
    summary:
      'Views bring eyeballs, but shared cultural humour brings friend groups through the door. Every relatable concept taps directly into daily Karachi life, work pressure, and student banter.',
    items: [
      'POV: Your last five days at work',
      'Things we wish we could break but legally cannot',
      'Karachi traffic edition',
      'University assignment edition',
      'Monday morning edition',
      'When your manager says We need to talk',
      'Bring your most frustrated friend',
      'Breakup? Break something.',
      'When your salary disappears',
      'When someone says Calm down',
      'Couples edition',
      'Things that test your patience',
      'Karachi daily struggles',
      'Office life versus weekend plans',
    ],
  },
  {
    number: '03',
    title: 'Educational Content · The Science of Rage',
    purpose: 'Differentiate Breaking Point from ordinary entertainment venues.',
    summary:
      'Our signature editorial series explores human stress, triggers, and emotional awareness through credible research, elevating Breaking Point into a thoughtful cultural brand.',
    items: [
      'What happens in the body when someone experiences anger',
      'Understanding everyday anger triggers',
      'Anger expression versus emotional regulation',
      'Why certain destruction visuals feel satisfying',
      'How accumulated daily stress affects behaviour',
      'Healthy ways to recognise and manage frustration',
      'Why communication and emotional awareness matter',
      'Insights grounded with qualified voices where appropriate',
    ],
    disclaimer:
      'Important Positioning Note: Breaking Point Karachi is strictly a recreational entertainment experience, never a clinical treatment, psychological therapy, or mental health remedy.',
  },
  {
    number: '04',
    title: 'Performance Marketing',
    purpose: 'Convert awareness and interest into Karachi WhatsApp inquiries and bookings.',
    summary:
      'Organic content validates winning hooks and builds local affinity first, then targeted Karachi paid campaigns convert warm and lookalike audiences into measurable WhatsApp bookings.',
    items: [
      'Karachi only location and interest targeting',
      'Brand awareness and video view funnels',
      'Audience engagement and retargeting',
      'Direct WhatsApp inquiry and DM ads',
      'Direct booking focused campaigns',
      'Seasonal Karachi promotions',
      'Birthday and group celebration packages',
      'Corporate and team building outreach',
      'Evaluation by cost per inquiry and booking',
    ],
  },
];

export const CHAPTER_05_PILLARS = [
  {
    number: '01',
    title: 'Google Business Profile & Guest Reviews',
    summary:
      'Maintain a complete, active DHA Phase 8 pin with authentic venue photography and post session review momentum so nearby Karachi prospects choose Breaking Point immediately.',
    searchIntents: [
      'Verified DHA Phase 8 map pin & hours',
      'Direct 03200809881 reservation call action',
      'Post session WhatsApp review prompts',
      'Frequent room & gear photo updates',
      'Package & safety highlights on profile',
      'Group & corporate outing credibility',
    ],
    scope: [
      'Complete Google Business Profile audit and category optimisation',
      'Accurate DHA Phase 8 address, hours, and phone link alignment',
      'Professional venue photography and regular profile updates',
      'Customer review generation strategy and feedback guidance',
      'Tracking direction taps and phone call actions',
    ],
    note: 'Maps visibility and prominence reflect location proximity, guest activity, and review consistency without artificial promises.',
  },
  {
    number: '02',
    title: 'WhatsApp Booking Funnel & Offer Architecture',
    summary:
      'Eliminate inquiry drop off inside Instagram and WhatsApp DMs with clear highlight structures, birthday and couples tiers, and rapid slot confirmation scripts.',
    searchIntents: [
      'Highlight package menu architecture',
      'Direct WhatsApp booking click flows',
      'Birthday & squad group bundles',
      'Corporate HR team release packages',
      'Peak vs off peak slot packaging',
      'Rapid inquiry response templates',
    ],
    scope: [
      'Organising Instagram highlights around Packages, Safety, Location, and Group Bookings',
      'Clarifying add on smash item tiers to increase average ticket size',
      'Structured WhatsApp welcome prompts and slot confirmation flows',
      'Retargeting video viewers straight into WhatsApp inquiry conversations',
      'Monthly review of inquiry volume and response speed',
    ],
    note: 'Operational booking capacity, slot pricing, and guest service response times remain managed by Breaking Point Karachi.',
  },
  {
    number: '03',
    title: 'Commercial Strategy & Founder Personal Branding',
    summary:
      'Equip founders and venue leadership with executive positioning across Karachi business circles while continuously refining offer positioning and growth priorities.',
    searchIntents: [
      'Karachi audience segmentation',
      'LinkedIn founder positioning',
      'Thought leadership storytelling',
      'Corporate HR partnership outreach',
      'Seasonal Karachi calendar planning',
      'Commercial package consultancy',
    ],
    scope: [
      'Monthly Karachi commercial strategy and campaign advisory',
      'Corporate team building and campus activation planning',
      'Personal Branding Consultancy for founders and brand representatives included in scope',
      'LinkedIn profile optimisation and executive narrative alignment',
      'Consistent brand voice across B2C social feeds and B2B outreach',
    ],
    note: 'Dedicated individual studio production shoots and separately managed personal executive accounts require separate scope agreement.',
  },
];

export const CHAPTER_06_PILLARS = {
  productionCommitment: {
    title: '10 to 12 Original Monthly Reels & Cross Platform Reach',
    description:
      'Every month, Rex Media handles creative direction, scripting, pre production, on site Karachi shoots, photography, editing, and tailored captions. Influencer and customer clips supplement this output without ever replacing your 10 to 12 contractual reels.',
    platforms: ['Instagram', 'Facebook', 'TikTok', 'YouTube', 'YouTube Shorts', 'LinkedIn'],
    deliverables: [
      '10 to 12 original professionally produced reels per month',
      'Supporting static graphics and multi slide carousels',
      'Monthly content calendar and scheduled publishing',
      'Highlight organisation and daily supplementary stories',
      'Platform specific formatting and repurposing',
      'Consistent dark industrial brand presentation',
    ],
  },
  influencerEcosystem: {
    title: 'Karachi Creator & Community Collaborations',
    description:
      'Borrow trust across Karachi campuses, foodie circles, comedy feeds, and corporate networks through structured collaboration campaigns rather than random shoutouts.',
    categories: [
      'Karachi lifestyle creators',
      'Entertainment and comedy creators',
      'Karachi food and hangout creators',
      'University and student communities',
      'Couples and lifestyle influencers',
      'Corporate and workplace voices',
    ],
    campaigns: [
      'Bring Your Most Frustrated Friend',
      'Who Needs a Break the Most?',
      'Couples Edition',
      'First Time Experience',
      'Creator Challenge',
      'Group Experience',
      'Corporate Breaking Point',
    ],
    note: 'Influencer fees, creator compensation, and complimentary sessions are third party expenses requiring separate client approval.',
  },
  ugcCampaign: {
    title: 'Write It Before You Break It · UGC & Reputation Engine',
    description:
      'Turn guest emotion into organic social proof without eroding margins through deep discounting. Invite guests to write down what they want to leave behind before gearing up, then capture their reaction with consent.',
    activities: [
      'Consent led customer reaction videos',
      'Authentic post session video testimonials',
      'Google review and social proof workflows',
      'Referral triggers for friend groups',
      'WhatsApp inquiry response optimisation',
      'Customer feedback loop analysis',
    ],
  },
  performanceFunnel: [
    {
      stage: '01',
      name: 'Discover',
      metricFocus: 'Non Follower Reach & Video Views',
      detail: 'High energy Entertainment and Science of Rage reels stop Karachi scrollers across Reels, TikTok, and Shorts.',
    },
    {
      stage: '02',
      name: 'Consider',
      metricFocus: 'Shares, Saves & Profile Visits',
      detail: 'Relatable Karachi humor and creator challenges trigger peer tagging, group chats, and highlight exploration.',
    },
    {
      stage: '03',
      name: 'Visit or Enquire',
      metricFocus: 'WhatsApp Messages, Calls & Map Clicks',
      detail: 'Google Maps directions, highlight package menus, and Karachi retargeting drive direct inquiries to 03200809881.',
    },
    {
      stage: '04',
      name: 'Measure & Optimise',
      metricFocus: 'Cost Per Inquiry & Cost Per Booking',
      detail: 'Paid and organic data guide creative refreshes, audience segmentation, and corporate campaign scaling.',
    },
  ],
};

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 'Phase 01',
    months: 'Foundation Sprint',
    title: 'Brand Foundation',
    objective: 'Establish the marketing foundation and create a consistent digital identity for Breaking Point Karachi.',
    focusItems: [
      'Initial brand, social, and Google Business Profile audit',
      'Karachi market, competitor, and audience research',
      'Four pillar content strategy and identity alignment',
      'Social profile and highlight architecture optimisation',
      'Initial 10 to 12 monthly original reels and organic production',
    ],
  },
  {
    phase: 'Phase 02',
    months: 'Content & Authority',
    title: 'Organic Growth & Differentiation',
    objective: 'Strengthen organic visibility, audience familiarity, and differentiation before scaling paid activation.',
    focusItems: [
      'Consistent entertainment and relatable Karachi reels',
      'Launch of The Science of Rage educational series',
      'Customer UGC and Write It Before You Break It pilots',
      'Karachi based creator collaborations and review workflows',
      'Engagement analysis and pre ad creative validation',
    ],
  },
  {
    phase: 'Phase 03',
    months: 'Paid Activation',
    title: 'Performance Marketing & Acquisition',
    objective: 'Use proven content and audience insights to drive measurable Karachi inquiries and bookings.',
    focusItems: [
      'Selective paid ad activation in Karachi upon client approval',
      'Awareness, video view, and engagement funnel layers',
      'WhatsApp inquiry, birthday, and booking focused campaigns',
      'Retargeting warm video viewers and social engagers',
      'Influencer campaigns and cost per inquiry tracking',
    ],
  },
  {
    phase: 'Phase 04',
    months: 'Compounding Phase',
    title: 'Optimisation & Category Leadership',
    objective: 'Improve acquisition efficiency and cement Breaking Point Karachi as a lasting city staple.',
    focusItems: [
      'Audience segmentation and seasonal Karachi promotions',
      'Dedicated corporate and group team building campaigns',
      'Expanded cross platform distribution and reputation growth',
      'Ongoing Google Business Profile and WhatsApp funnel tuning',
      'Continuous KPI benchmarking and scaling advisory',
    ],
  },
];

export const ASPIRATIONAL_MILESTONES: GrowthMilestone[] = [
  { month: 'Baseline', targetRange: '162 to 180', midpoint: 180 },
  { month: 'Month 1', targetRange: '500 to 1,000', midpoint: 750 },
  { month: 'Month 2', targetRange: '1,500 to 2,500', midpoint: 2000 },
  { month: 'Month 3', targetRange: '3,000 to 5,000', midpoint: 4000 },
  { month: 'Month 4', targetRange: '5,000 to 7,500', midpoint: 6250 },
  { month: 'Month 5', targetRange: '7,500 to 11,000', midpoint: 9250 },
  { month: 'Month 6', targetRange: '10,000 to 15,000', midpoint: 12500 },
];

export const KPI_LIST: string[] = [
  'Follower growth trajectory',
  'Non follower organic reach',
  'Reel and short form video views',
  'Average watch time and retention',
  'Organic shares and saves',
  'Meaningful comment engagement',
  'Instagram and social profile visits',
  'Profile bio & DM link actions',
  'WhatsApp inquiries initiated',
  'Qualified group and corporate leads',
  'Confirmed bookings where trackable',
  'Cost per inquiry across ad sets',
  'Cost per booking where measurable',
  'Google Business Profile calls and directions',
  'Guest review volume and rating',
  'Overall campaign efficiency',
];

export const ACCOUNTABILITY_PILLARS = [
  {
    number: '01',
    title: 'Attention',
    metrics: 'Non Follower Reach · Watch Time · Shares',
    detail: 'Tracks whether Entertainment and Relatable Karachi reels earn genuine local attention rather than empty vanity impressions.',
  },
  {
    number: '02',
    title: 'Discovery',
    metrics: 'Google Maps Actions · Profile Visits · Local Reach',
    detail: 'Measures direction taps to DHA Phase 8, profile actions, and non follower discovery when Karachi residents explore weekend plans.',
  },
  {
    number: '03',
    title: 'Commercial Outcomes Tied to Real Sales',
    metrics: 'WhatsApp Inquiries · Corporate Leads · Cost Per Booking',
    detail: 'Evaluates paid and organic momentum by actual inquiry flow and booking efficiency wherever tracking is enabled.',
  },
];

export const PERFORMANCE_DISCLAIMER = {
  headline: 'Marketing is a strategic investment, not a fixed result guarantee.',
  body: 'Rex Media commits to delivering every agreed production deliverable, strategy, campaign execution, optimisation cycle, and transparent report to the highest professional standard. However, digital marketing outcomes depend on social platform algorithms, ad auction dynamics, audience behaviour, market competition, creative response, seasonality, pricing and promotional offers, customer service response times, slot availability, and operational capacity. No specific number of followers, views, leads, bookings, or revenue is guaranteed. Growth figures shown in this proposal are aspirational planning benchmarks only.',
};

export const COMMERCIAL_INVESTMENT = {
  monthlyFeeFormatted: 'PKR 280,000',
  monthlyFeeNumeric: 280000,
  adBudgetRangeFormatted: 'PKR 80,000 to 150,000',
  adBudgetNote: 'Separate from agency fee · Activated selectively upon client approval once organic creative winners are validated',
  adBudgetExampleTotal: 'PKR 80,000',
  adBudgetSplit: [
    { label: 'Awareness & Video Views (50%)', amount: 'PKR 40,000' },
    { label: 'Engagement & Audience Development (30%)', amount: 'PKR 24,000' },
    { label: 'WhatsApp Inquiries & Booking Campaigns (20%)', amount: 'PKR 16,000' },
  ],
};

export const CHAPTER_08_DELIVERABLES: DeliverableLineItem[] = [
  {
    number: '01',
    title: 'Original Monthly Video & Photo Production',
    scopeSummary: '10 to 12 Original Reels + Supporting Carousels & Statics',
    deliverableDetail:
      'Includes creative direction, scriptwriting, concept development, pre production, professional photography and videography, production direction, editing, captions, and platform preparation.',
  },
  {
    number: '02',
    title: 'Cross Platform Content Distribution',
    scopeSummary: 'Instagram · Facebook · TikTok · YouTube · Shorts · LinkedIn',
    deliverableDetail:
      'Native adaptation, platform specific captions, repurposing, highlight snippets, and consistent brand presentation across six platforms.',
  },
  {
    number: '03',
    title: 'Complete Social Media Management',
    scopeSummary: 'Monthly Calendar · Scheduling · Stories · Inquiry Coordination',
    deliverableDetail:
      'End to end scheduling, profile and highlight optimisation, daily supplementary stories where assets exist, basic comment and DM coordination, and monthly review.',
  },
  {
    number: '04',
    title: 'Influencer & Creator Collaboration Management',
    scopeSummary: 'Karachi Lifestyle · Comedy · University · Couples · Corporate',
    deliverableDetail:
      'Creator research, shortlisting, campaign concepts, outreach, shoot coordination, and review. Creator fees and gifted experiences excluded.',
  },
  {
    number: '05',
    title: 'Customer UGC & Reputation Workflow',
    scopeSummary: 'Write It Before You Break It · Testimonials · Review Velocity',
    deliverableDetail:
      'Consent led guest reaction prompts, post session review guidance, peer referral concepts, and authentic customer story distribution.',
  },
  {
    number: '06',
    title: 'Karachi Performance Marketing Management',
    scopeSummary: 'Selective Paid Activation · Karachi Only Targeting',
    deliverableDetail:
      'Campaign setup, retargeting, birthday and corporate lead ads, and cost per inquiry reporting. Platform ad spend funded separately by client.',
  },
  {
    number: '07',
    title: 'Google Business Profile & WhatsApp Booking Funnel',
    scopeSummary: 'DHA Phase 8 Maps Pin · Package Highlights · Inquiry Flow',
    deliverableDetail:
      'Maintaining verified Google Maps listing accuracy, photo updates, social package highlight architecture, and direct WhatsApp booking conversion flows.',
  },
  {
    number: '08',
    title: 'Business Consultancy, Personal Branding & Reporting',
    scopeSummary: 'Commercial Growth Strategy · Founder Positioning · Monthly Analytics',
    deliverableDetail:
      'Ongoing Karachi market consultancy, corporate and birthday funnel strategy, Founder Personal Branding and LinkedIn consultancy, plus monthly KPI analytics.',
  },
];

export const EXCLUSIONS_LIST: string[] = [
  'Meta, Google, TikTok, or other paid advertising platform spend',
  'Influencer and creator fees, talent charges, and external production costs',
  'Complimentary or gifted rage room customer experiences',
  'Dedicated individual personal branding shoots outside monthly brand shoots',
  'Additional individual content shoots or separately managed personal accounts',
];

export const CLIENT_RESPONSIBILITIES: string[] = [
  'Provide timely access to social accounts, ad managers, Google Business Profile, and venue schedules.',
  'Confirm accuracy of all package pricing, operating hours, safety rules, and slot availability supplied to Rex Media.',
  'Review and approve monthly content calendars, shoots, and paid campaign launches promptly so schedules stay on track.',
  'Approve any third party creator fees, gifted bookings, or paid media budgets prior to activation.',
];

export const ENGAGEMENT_TERMS: string[] = [
  'Monthly professional service fee is PKR 280,000.',
  'Advertising platform expenditure is separate from the Rex Media agency fee.',
  'Opening phases focus primarily on organic brand foundation, production, and creative differentiation.',
  'Paid performance marketing campaigns activate selectively upon client approval.',
  'Organic content production (10 to 12 original reels plus supporting statics and carousels) and social media management continue every active month.',
  'Deliverables outside the agreed scope require separate written discussion and approval.',
  'Publishing schedules and campaign timelines depend on timely client approvals, venue access, and operational readiness.',
  'Third party expenses are excluded unless expressly approved in writing.',
  'Digital marketing results are not guaranteed; performance is reviewed and refined continuously against real data.',
  'Final legal provisions and operational specifics will be formalised inside a separate signed service agreement.',
];

export const CLOSING_STATEMENT = {
  headline: "Let's Build a Brand People Don't Just Notice. They Remember.",
  body: 'Breaking Point Karachi already delivers an unforgettable physical release in DHA Phase 8. Our growth partnership translates that raw energy into unmistakable digital identity, shareable Karachi culture, educational authority, and measurable booking demand.',
};
