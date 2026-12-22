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

export interface AddonItem {
  number: string;
  title: string;
  summary: string;
  pricingNote: string;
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
  { id: 'chapter-05', number: '05', shortLabel: 'Search', fullTitle: 'Chapter 05 · Search, Reviews & Conversion' },
  { id: 'chapter-06', number: '06', shortLabel: 'Content', fullTitle: 'Chapter 06 · Buzz, Creators & Loyalty' },
  { id: 'chapter-07', number: '07', shortLabel: 'Roadmap', fullTitle: 'Chapter 07 · 12 Month Roadmap & KPIs' },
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
      title: 'Search & Map Visibility Surrendered',
      detail:
        'When residents search Rage room Karachi or Things to do in Karachi, incomplete digital signals hand high intent traffic to competing entertainment spots.',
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
        'Connect Google Business Profile, SEO, AIO, GEO, website pathways, and Phase 3 Karachi paid campaigns directly to WhatsApp and booking inquiries.',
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
      title: 'Unoptimised Search, Maps & Booking Funnel',
      detail:
        'Absent Google Business Profile signals, local SEO, AIO, GEO structure, and Karachi retargeting campaigns leak warm prospects before they message 03200809881.',
    },
  ],
  marketingObjectives: [
    'Build widespread brand awareness exclusively within Karachi.',
    'Establish Breaking Point as a premier recreational entertainment destination.',
    'Develop a consistent, recognisable dark industrial content identity.',
    'Increase non follower organic reach and meaningful engagement.',
    'Produce highly shareable Karachi relatable reels and cultural memes.',
    'Differentiate via The Science of Rage with responsible non clinical framing.',
    'Improve Google Search and Google Maps rankings across Karachi intent queries.',
    'Strengthen website discoverability, package clarity, and booking pathways.',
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
      'High posting frequency, familiar group packages, and strong Google Maps search presence for Things to do in Karachi.',
    counterStrategy:
      'Own the 18 to 35 urban stress relief and adrenaline niche with cinematic slow motion reels, relatable office humor, and birthday group packages.',
  },
  {
    number: '02',
    name: 'Escape Rooms & Mystery Quest Venues (Karachi)',
    positioning: 'Structured team puzzle experiences marketed heavily to university squads and corporate HR.',
    whyTheyStealClients:
      'Clear corporate team building landing copy, strong review volume, and organised group booking messaging.',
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
      'High convenience and low friction Google search discovery near DHA dining clusters.',
    counterStrategy:
      'Capture tactile physical satisfaction that screens cannot replicate, backed by Write It Before You Break It UGC and local Maps SEO.',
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
    classification: 'Trust & Search · Social Proof',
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
    classification: 'Conversion & Tracking · Months 5 to 12',
    category: 'conversion',
    problemSolved:
      'Converts organic views and profile curiosity into direct WhatsApp inquiries, birthday bookings, and corporate events.',
    execution:
      'Selective Karachi only Meta and social campaigns starting Month 5 covering awareness, video views, engagement, website traffic, WhatsApp inquiries, and retargeting.',
    commercialOutcome:
      'Measures real cost per inquiry and cost per confirmed booking where tracking is available so ad spend works commercially.',
    cadenceLabel: 'Months 5 to 12 Targeted Paid Activation',
  },
  {
    id: 'local-seo-aio-geo',
    number: '07',
    title: 'Google Maps, SEO, AIO & GEO',
    classification: 'Trust & Search · Local Discovery',
    category: 'trust',
    problemSolved:
      'Captures high intent Karachi searchers typing Rage room Karachi or Things to do in Karachi on Google and AI engines.',
    execution:
      'Google Business Profile audit, DHA Phase 8 map details, Karachi keyword strategy, technical and on page SEO, structured FAQ content for AIO, and GEO entity consistency.',
    commercialOutcome:
      'Positions Breaking Point cleanly across Google Maps, organic search results, and AI discovery tools across Karachi.',
    cadenceLabel: 'Maps + Technical SEO + AI Discovery',
  },
  {
    id: 'website-consultancy',
    number: '08',
    title: 'Website Care, Business & Personal Branding',
    classification: 'Conversion & Tracking · Strategic Advisory',
    category: 'conversion',
    problemSolved:
      'Aligns website booking flows, package framing, and founder authority with Breaking Point commercial targets.',
    execution:
      'Ongoing website package and image updates, mobile CRO improvements, Karachi business consultancy, plus Founder Personal Branding Consultancy and LinkedIn positioning.',
    commercialOutcome:
      'Eliminates booking friction on site while strengthening founder credibility for corporate partnerships and PR.',
    cadenceLabel: 'CRO Maintenance + Executive Advisory',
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
      'Months 1 to 4 build organic authority and proven creative winners. Starting Month 5, targeted Karachi paid campaigns convert warm and lookalike audiences into measurable bookings.',
    items: [
      'Karachi only geo and interest targeting',
      'Brand awareness and video view funnels',
      'Audience engagement and retargeting',
      'Website traffic and WhatsApp inquiry ads',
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
    title: 'Google Business Profile & Karachi Local Search',
    summary:
      'Capture high intent Karachi residents actively searching for unique group outings, stress release, and weekend activities around DHA Phase 8 and Clifton.',
    searchIntents: [
      'Rage room Karachi',
      'Things to do in Karachi',
      'Unique experiences in Karachi',
      'Group activities in Karachi',
      'Couples activities in Karachi',
      'Birthday activities in Karachi',
      'Corporate team building activities in Karachi',
      'Fun activities in Karachi',
      'Indoor entertainment in Karachi',
    ],
    scope: [
      'Full Google Business Profile audit and category optimisation',
      'Verified DHA Phase 8 address, hours, phone, and website links',
      'Structured experience and package descriptions',
      'Professional venue photography and regular Business updates',
      'Customer review generation strategy and feedback guidance',
      'Tracking direction requests, calls, and website clicks',
    ],
    note: 'Google rankings depend on relevance, distance, prominence, reviews, and Google systems. No specific ranking placement is guaranteed.',
  },
  {
    number: '02',
    title: 'Technical SEO, AIO & Generative Engine Optimisation',
    summary:
      'Structure Breaking Point Karachi web architecture so both classic search engines and modern AI assistants accurately understand, index, and surface your packages.',
    searchIntents: [
      'Karachi local keyword strategy',
      'On page and technical SEO audit',
      'Metadata and heading hierarchy',
      'Internal linking and image speed',
      'AI driven FAQ & entity clarity (AIO)',
      'Consistent brand entity citations (GEO)',
    ],
    scope: [
      'Karachi search intent analysis and location specific page guidance',
      'Clear, structured service and package descriptions for AI parsers',
      'Consistent brand terminology and Karachi address references',
      'Frequently asked questions addressing safety, age, and booking steps',
      'Organic visibility monitoring and iterative refinement',
    ],
    note: 'AIO and GEO strengthen information clarity and accessibility across emerging AI discovery surfaces without guaranteeing citations or placements.',
  },
  {
    number: '03',
    title: 'Website Care, Business Strategy & Founder Personal Branding',
    summary:
      'Keep your site fast, mobile ready, and conversion focused while equipping founders and venue representatives with executive positioning inside Karachi business circles.',
    searchIntents: [
      'Package presentation clarity',
      'Mobile booking & WhatsApp CRO',
      'Birthday & corporate funnel design',
      'LinkedIn founder positioning',
      'Thought leadership storytelling',
      'Commercial package consultancy',
    ],
    scope: [
      'Updating experience details, packages, and media within agreed maintenance',
      'Mobile usability recommendations and booking pathway friction removal',
      'Karachi market segmentation and seasonal campaign planning',
      'Personal Branding Consultancy for founders and brand representatives included in scope',
      'LinkedIn profile optimisation and executive narrative alignment',
    ],
    note: 'Major website redesigns, new complex software builds, hosting, domains, dedicated personal shoots, and separate personal account management require separate scope approval.',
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
      detail: 'Google Maps, website packages, and Karachi retargeting drive direct inquiries to 03200809881.',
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
    months: 'Months 1 to 2',
    title: 'Brand Foundation',
    objective: 'Establish the marketing foundation and create a consistent digital identity for Breaking Point Karachi.',
    focusItems: [
      'Initial brand, website, and Google Business Profile audit',
      'Karachi market, competitor, and audience research',
      'Four pillar content strategy and identity alignment',
      'Social profile and highlight architecture optimisation',
      'Initial 10 to 12 monthly original reels and organic production',
    ],
  },
  {
    phase: 'Phase 02',
    months: 'Months 3 to 4',
    title: 'Organic Growth & Brand Differentiation',
    objective: 'Strengthen organic visibility, audience familiarity, and differentiation before paid ad activation.',
    focusItems: [
      'Consistent entertainment and relatable Karachi reels',
      'Launch of The Science of Rage educational series',
      'Customer UGC and Write It Before You Break It pilots',
      'Karachi based organic collaborations and local SEO rollout',
      'Engagement analysis and pre ad creative validation',
    ],
  },
  {
    phase: 'Phase 03',
    months: 'Months 5 to 8',
    title: 'Performance Marketing & Customer Acquisition',
    objective: 'Use proven content and audience insights to drive measurable Karachi inquiries and bookings.',
    focusItems: [
      'Selective paid ad activation in Karachi upon client approval',
      'Awareness, video view, and engagement funnel layers',
      'WhatsApp inquiry, birthday, and booking focused campaigns',
      'Retargeting warm video viewers and site visitors',
      'Influencer campaigns and cost per inquiry tracking',
    ],
  },
  {
    phase: 'Phase 04',
    months: 'Months 9 to 12',
    title: 'Optimisation & Long Term Development',
    objective: 'Improve acquisition efficiency and cement Breaking Point Karachi as a lasting city staple.',
    focusItems: [
      'Audience segmentation and seasonal Karachi promotions',
      'Dedicated corporate and group team building campaigns',
      'Expanded cross platform distribution and reputation growth',
      'Local SEO, AIO, GEO, and website conversion tuning',
      'Annual performance review and Year 2 scaling blueprint',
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
  'Website traffic and session depth',
  'WhatsApp inquiries initiated',
  'Qualified group and corporate leads',
  'Confirmed bookings where trackable',
  'Cost per inquiry across ad sets',
  'Cost per booking where measurable',
  'Google Business Profile calls and directions',
  'Karachi local search visibility',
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
    metrics: 'Google Maps Actions · Karachi SEO · AIO & GEO',
    detail: 'Measures calls, direction taps to DHA Phase 8, and search visibility when Karachi residents actively look for experiences.',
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
  body: 'Rex Media commits to delivering every agreed production deliverable, strategy, campaign execution, optimisation cycle, and transparent report to the highest professional standard. However, digital marketing outcomes depend on social platform algorithms, ad auction dynamics, audience behaviour, market competition, creative response, seasonality, pricing and promotional offers, customer service response times, slot availability, operational capacity, website speed, and search engine systems. No specific number of followers, views, leads, bookings, search rankings, or revenue is guaranteed. Growth figures shown in this proposal are aspirational planning benchmarks only.',
};

export const COMMERCIAL_INVESTMENT = {
  monthlyFeeFormatted: 'PKR 350,000',
  monthlyFeeNumeric: 350000,
  contractDuration: '12 Months',
  annualFeeFormatted: 'PKR 4,200,000',
  annualFeeNumeric: 4200000,
  paymentTerms: 'Monthly payments in advance',
  adBudgetRangeFormatted: 'PKR 80,000 to 150,000',
  adBudgetNote: 'Separate from agency fee · Activated selectively during Months 5 to 12 upon client approval',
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
    title: 'Karachi Performance Marketing Management',
    scopeSummary: 'Months 5 to 12 Paid Activation · Karachi Only Targeting',
    deliverableDetail:
      'Campaign setup, retargeting, birthday and corporate lead ads, and cost per inquiry reporting. Platform ad spend funded separately by client.',
  },
  {
    number: '06',
    title: 'Google Business Profile, SEO, AIO & GEO',
    scopeSummary: 'Local Maps Visibility · Technical SEO · AI Discovery Clarity',
    deliverableDetail:
      'DHA Phase 8 Maps optimisation, review strategy, Karachi keyword research, on page and metadata tuning, structured FAQs, and entity consistency.',
  },
  {
    number: '07',
    title: 'Website Maintenance & Conversion Optimisation',
    scopeSummary: 'Package Updates · Mobile UX · Booking Pathway Review',
    deliverableDetail:
      'Routine updates to packages and imagery, contact and WhatsApp journey optimisation, and performance checks within agreed maintenance scope.',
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
  'Website hosting, domain renewals, and paid third party software subscriptions',
  'Major website redesign, redevelopment, or custom software functionality',
  'Dedicated individual personal branding shoots outside monthly brand shoots',
  'Additional individual content shoots or separately managed personal accounts',
];

export const OPTIONAL_ADDONS: AddonItem[] = [
  {
    number: '01',
    title: 'Complete Website Redesign & Custom Booking Engine',
    summary: 'Full architectural rebuild with custom slot reservation flows beyond standard website maintenance.',
    pricingNote: 'Custom quotation required',
  },
  {
    number: '02',
    title: 'Dedicated Founder Production & Personal Account Management',
    summary: 'Standalone studio shoot days and daily management of individual executive social handles.',
    pricingNote: 'Custom quotation required',
  },
  {
    number: '03',
    title: 'Large Scale Creator Takeovers & Special Event Coverage',
    summary: 'Multi crew coverage for major Karachi tournaments, pop ups, or large corporate takeovers.',
    pricingNote: 'Custom quotation required',
  },
];

export const CLIENT_RESPONSIBILITIES: string[] = [
  'Provide timely access to social accounts, ad managers, Google Business Profile, website, and venue schedules.',
  'Confirm accuracy of all package pricing, operating hours, safety rules, and slot availability supplied to Rex Media.',
  'Review and approve monthly content calendars, shoots, and paid campaign launches promptly so schedules stay on track.',
  'Approve any third party creator fees, gifted bookings, or paid media budgets prior to activation.',
];

export const ENGAGEMENT_TERMS: string[] = [
  'Proposed engagement duration is 12 Months.',
  'Monthly professional service fee is PKR 350,000, payable monthly in advance.',
  'Total annual professional service fee across 12 Months is PKR 4,200,000.',
  'Advertising platform expenditure is separate from the Rex Media agency fee.',
  'Months 1 to 4 focus primarily on organic brand foundation and differentiation.',
  'Months 5 to 12 form the planned performance marketing phase, activated selectively upon client approval.',
  'Organic content production (10 to 12 original reels plus supporting statics and carousels) and social management continue across all 12 Months.',
  'Deliverables outside the agreed scope require separate written discussion and approval.',
  'Publishing schedules and campaign timelines depend on timely client approvals, venue access, and operational readiness.',
  'Third party expenses are excluded unless expressly approved in writing.',
  'Digital marketing results are not guaranteed; performance is reviewed and refined continuously against real data.',
  'Final legal provisions and operational specifics will be formalised inside a separate signed service agreement.',
];

export const CLOSING_STATEMENT = {
  headline: "Let's Build a Brand People Don't Just Notice. They Remember.",
  body: 'Breaking Point Karachi already delivers an unforgettable physical release in DHA Phase 8. Our 12 Month partnership translates that raw energy into unmistakable digital identity, shareable Karachi culture, educational authority, and measurable booking demand.',
};
