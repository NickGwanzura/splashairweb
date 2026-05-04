export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}

export const navigation: NavItem[] = [
  {
    label: 'Air Conditioning',
    href: '/air-conditioning',
    children: [
      { label: 'All Air Conditioning', href: '/air-conditioning' },
      { label: 'Residential AC', href: '/air-conditioning/residential' },
      { label: 'Commercial AC', href: '/air-conditioning/commercial' },
      { label: 'Shop by Room Size', href: '/air-conditioning/by-room-size' },
      { label: 'LG Air Conditioners', href: '/air-conditioning/residential?brand=LG' },
      { label: 'Midea Air Conditioners', href: '/air-conditioning/residential?brand=Midea' },
      { label: 'Daikin Air Conditioners', href: '/air-conditioning/residential?brand=Daikin' },
      { label: 'Carrier Air Conditioners', href: '/air-conditioning/residential?brand=Carrier' },
    ],
  },
  {
    label: 'Refrigeration',
    href: '/refrigeration',
    children: [
      { label: 'All Refrigeration', href: '/refrigeration' },
      { label: 'Condensing Units', href: '/refrigeration#condensing-units' },
      { label: 'Evaporators', href: '/refrigeration#evaporators' },
      { label: 'Cold Room Packages', href: '/refrigeration#cold-room-packages' },
    ],
  },
  {
    label: 'Spares & Parts',
    href: '/spares-parts',
    children: [
      { label: 'All Spares & Parts', href: '/spares-parts' },
      { label: 'Compressors', href: '/spares-parts#compressors-scroll' },
      { label: 'Gas Refrigerants', href: '/spares-parts#gas-refrigerants' },
      { label: 'Copper Products', href: '/spares-parts#copper-fittings' },
      { label: 'Contractor Tools', href: '/spares-parts#contractor-tools' },
      { label: 'Condensate Pumps', href: '/spares-parts#condensate-pumps' },
      { label: 'Fan Motors', href: '/spares-parts#condenser-fan-motors' },
      { label: 'Filter Driers', href: '/spares-parts#driers' },
    ],
  },
  {
    label: 'Branches',
    href: '/branches',
  },
  {
    label: 'About Us',
    href: '/about',
  },
  {
    label: 'Retailers',
    href: '/wholesale-b2b',
    children: [
      { label: 'Wholesale & B2B', href: '/wholesale-b2b' },
      { label: 'Become a Retailer', href: '/wholesale-b2b#apply' },
    ],
  },
  {
    label: 'Contractors',
    href: '/contractors',
    children: [
      { label: 'Find an Installer', href: '/contractors#find' },
      { label: 'Become an Installer', href: '/contractors#apply' },
    ],
  },
  { label: 'FAQs', href: '/faqs' },
  { label: 'News', href: '/news' },
  { label: 'Contact', href: '/contact' },
]
