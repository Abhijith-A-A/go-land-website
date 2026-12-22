// Editable site-wide configuration for GO.Land.
// Update phone, email, opening banner, socials, and placeholders here without touching any layout code.

export const siteConfig = {
  brandName: 'GO.Land', // Always Latin letters, even inside Hebrew RTL text
  tagline: {
    en: 'Where Golanis Get Together',
    he: 'איפה הגולנים נפגשים',
  },
  openingBanner: {
    enabled: true,
    targetDateISO: '2028-07-01T10:00:00+03:00',
    headline: {
      en: 'Opening Summer, 2028.',
      he: 'פותחים בקיץ 2028.',
    },
    subtext: {
      en: 'Join our list for opening news and offers.',
      he: 'הצטרפו לרשימה שלנו לחדשות פתיחה והטבות.',
    },
  },
  contact: {
    address: {
      en: 'GO.Land, Delek Mall, Katzrin',
      he: 'GO.Land, קניון דלק, קצרין',
    },
    phoneDisplay: '+972-58-497-6543',
    phoneHref: 'tel:+972584976543',
    whatsappNumber: '972584976543',
    whatsappHref:
      'https://wa.me/972584976543?text=Hi%20GO.Land%2C%20I%27d%20love%20to%20ask%20about%20booking!',
    email: 'alan@go-land.co.il',
    wazeUrl: 'https://waze.com/ul?q=Delek%20Mall%20Katzrin%20Israel',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Delek+Mall+Katzrin+Israel',
    wixBookingsUrl: '#book-wix-placeholder', // Replace with live Wix Bookings URL
    socials: [
      { name: 'Facebook', handle: 'GO.Land', href: 'https://facebook.com/' },
      { name: 'Instagram', handle: 'GO.Land', href: 'https://instagram.com/' },
      { name: 'TikTok', handle: 'GO.Land', href: 'https://tiktok.com/' },
    ],
  },
  placeholders: {
    accessibilityCoordinator: '[ACCESSIBILITY COORDINATOR CONTACT]',
  },
} as const;
