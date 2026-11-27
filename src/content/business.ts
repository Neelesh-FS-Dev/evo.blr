/**
 * Business facts for the EVO concept site.
 * Every value is either confirmed by two or more independent sources, or taken from the
 * supplied brief. Hours, prices and ratings are deliberately absent: they appear only in
 * third-party listings and are not confirmed by EVO. See BUSINESS_RESEARCH.md.
 */
export const business = {
  name: 'EVO',
  fullName: 'EVO, Elevated Vegetarian Options',
  locality: 'Jayanagar, Bengaluru',
  tagline: 'Elevated · Vegetarian · Options',
  address: {
    lines: ['244, 2nd Main Road', '7th Block, near City College', 'Jayanagar, Bengaluru, Karnataka 560070'],
    /** Used for the directions link. Search by address, not by third-party coordinates. */
    mapQuery: 'EVO 244 2nd Main Road 7th Block Jayanagar Bengaluru 560070',
  },
  /** Supplied brief; also shown on EVO's Instagram bio and third-party listings. */
  phone: { display: '+91 87920 63399', href: 'tel:+918792063399' },
  reservation: {
    /** Verified: resolves to the EVO listing (restaurant id 22131187) on District. Booking itself was not tested. */
    href: 'https://link.district.in/DSTRKT/haehohwx',
    label: 'Reserve a Table',
  },
  instagram: { href: 'https://www.instagram.com/evo.blr/', handle: '@evo.blr' },
  studio: 'Codevirel Studio',
} as const

export type Business = typeof business
