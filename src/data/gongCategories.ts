/** Standardized Gong call categories, replacing free-text labels. */
export const GONG_CATEGORIES = [
  'OIE Upgrade',
  'SBR',
  'Phishing Resistance (FastPass)',
  'Cross-Functional Engagement',
  'LCM/Workflows',
  'OIG',
  'OCI',
  'SLED',
] as const

export type GongCategory = (typeof GONG_CATEGORIES)[number]

/**
 * Gold/Silver tier is a separate dimension from category — stored as a
 * reserved label value (not a new DB column) so it works immediately with
 * the 17 "Gold" and 28 "Silver" calls already tagged in production.
 */
export const GONG_TIERS = ['Gold', 'Silver'] as const

export type GongTier = (typeof GONG_TIERS)[number]
