export interface AchievementItem {
  id: string;
  orderNumber: string;
  year: string;
  awardTitle: string;
  event: string;
  issuer: string;
  recipient: string;
  category: string;
  badge: string;
  image: string;
  imageFull: string;
  description: string;
  highlights: string[];
}

export const OEM_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'agility-award-2024',
    orderNumber: '01',
    year: '2024',
    awardTitle: 'Silver Award: Superlative Performance in Agility',
    event: 'Ashok Leyland Supplier Summit',
    issuer: 'Ashok Leyland',
    recipient: 'Qualitech Industries',
    category: 'Operational Agility & Responsiveness',
    badge: 'Silver Award Winner',
    image: '/images/achievements/01-agility-award-2024.webp',
    imageFull: '/images/achievements/01-agility-award-2024.png',
    description:
      'Conferred to Qualitech Industries at the Ashok Leyland Supplier Summit in recognition of superlative manufacturing agility, rapid schedule adaptation, and unmatched responsiveness across high-precision automotive components.',
    highlights: [
      'Rapid turnaround time for emergency and fluctuating schedules',
      'Consistent 100% on-time delivery metric across OEM production lines',
      'Multi-machine agility and quick changeover capabilities',
    ],
  },
  {
    id: 'best-bps-2025',
    orderNumber: '02',
    year: '2025',
    awardTitle: 'Best BPS: Supplier Quality Excellence Award',
    event: 'Supplier Quality Excellence Awards Ceremony',
    issuer: 'Ashok Leyland (Hinduja Group)',
    recipient: 'Qualitech Industries',
    category: 'Zero-Defect Quality Standards',
    badge: 'Best BPS Winner',
    image: '/images/achievements/02-best-bps-2025.webp',
    imageFull: '/images/achievements/02-best-bps-2025.png',
    description:
      'Celebrated under the theme "Nurturing Quality Culture" for outstanding Breakthrough Performance System (BPS) achievements, validating Qualitech\'s institutionalized process controls and zero-defect manufacturing discipline.',
    highlights: [
      'Recognized for exceptional quality adherence and minimal PPM rates',
      'Robust implementation of Pokayoke and statistical process control',
      'Exemplary audit performance during Ashok Leyland quality assessments',
    ],
  },
  {
    id: 'best-bps-2026',
    orderNumber: '03',
    year: '2025 - 2026',
    awardTitle: 'Best BPS Recognition: ALPS Competitiveness Enhancement',
    event: 'Ashok Leyland Production System (ALPS) Propeller Ceremony',
    issuer: 'Ashok Leyland',
    recipient: 'Qualitech Industries',
    category: 'Lean Manufacturing & ALPS Excellence',
    badge: 'BPS Merit Award',
    image: '/images/achievements/03-best-bps-2026.webp',
    imageFull: '/images/achievements/03-best-bps-2026.png',
    description:
      'Awarded during the Ashok Leyland Production System (ALPS) Propeller Competitiveness Enhancement Ceremony, recognizing Qualitech for driving continuous shop-floor kaizens, lean workflows, and world-class productivity.',
    highlights: [
      'Active participation and benchmark scoring in ALPS frameworks',
      'Systematic waste elimination and cycle-time compression',
      'Continuous employee empowerment and lean manufacturing standards',
    ],
  },
  {
    id: 'supplier-samrat-fy26',
    orderNumber: '04',
    year: 'FY 2025 - 2026',
    awardTitle: 'Supplier Samrat FY26: Hosur Region Runner-Up (MSME)',
    event: 'Supplier Samrat Annual Evaluation',
    issuer: 'Ashok Leyland',
    recipient: 'M/s. Qualitech Industries',
    category: 'Regional MSME Industry Benchmark',
    badge: 'Runner-Up MSME • Hosur Region',
    image: '/images/achievements/04-supplier-samrat-2025.webp',
    imageFull: '/images/achievements/04-supplier-samrat-2025.png',
    description:
      'Honored as the Runner-Up in the MSME category across the entire Hosur Industrial Region at Ashok Leyland\'s prestigious Supplier Samrat event, distinguishing Qualitech as a premier manufacturing partner in the region.',
    highlights: [
      'Top-tier ranking among regional precision engineering suppliers',
      'Evaluated comprehensively on quality, delivery, safety, and ESG',
      'Demonstrated high customer satisfaction and long-term trust',
    ],
  },
  {
    id: 'elevate-winner-fy26',
    orderNumber: '05',
    year: 'FY 2026',
    awardTitle: 'ELEVATE Strategic Growth Programme: Winner Award',
    event: 'Ashok Leyland ELEVATE Enterprise Initiative',
    issuer: 'Ashok Leyland',
    recipient: 'Qualitech Industries Team',
    category: 'Strategic Transformation & Capability',
    badge: 'ELEVATE Winner',
    image: '/images/achievements/05-elevate-winner-2026.webp',
    imageFull: '/images/achievements/05-elevate-winner-2026.png',
    description:
      'Crowned top winner in Ashok Leyland\'s flagship ELEVATE initiative, commending Qualitech\'s organizational growth, advanced machine investments, cross-functional collaboration, and strategic scalability.',
    highlights: [
      'Advanced capability scaling to meet next-generation OEM requirements',
      'Cross-functional team synergy and technological modernization',
      'Strengthened foundation for long-term Tier-1 supply partnership',
    ],
  },
];
