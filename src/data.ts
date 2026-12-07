// Everything here comes from the invitation screenshots you shared.
export const EVENT = {
  // Names as given on the wedding invitation (anu-wedding-invitation.onrender.com), in its order.
  couple: { names: ['Anusmithin', 'Vijithra'] as const, monogram: ['A', 'V'] as const },
  // Shown only as a single line at the very end of the page.
  weddingUrl: 'https://anu-wedding-invitation.onrender.com/',
  // Attendance replies are saved here (shown in the RSVP dashboard under "Haldi & Sangeeth")
  apiUrl: 'https://anu-wedding-backend.onrender.com',
  day: 'Friday',
  dateShort: ['11', '12', '26'] as const,
  dateLong: 'Friday, 11 December 2026',
  venue: 'Brookside Garden',
  mapUrl: 'https://maps.app.goo.gl/7EaJ7BW8xhXDrmBd8',
  haldi: {
    label: 'Celebration 01',
    name: 'Haldi Ceremony',
    time: '3:00 PM – 6:00 PM',
    start: new Date(2026, 11, 11, 15, 0, 0),
    desc: 'A vibrant, joyous afternoon filled with turmeric blessings, laughter, and celebratory colors.',
    dress: {
      caption: 'Shades of yellow',
      colors: [{ name: 'Sunshine yellow', hex: '#FFD700' }, { name: 'Marigold yellow', hex: '#FFC21A' }, { name: 'Lemon yellow', hex: '#FFE85C' }],
    },
  },
  sangeeth: {
    label: 'Celebration 02',
    name: 'Sangeeth',
    time: '7:00 PM – 10:30 PM',
    start: new Date(2026, 11, 11, 19, 0, 0),
    desc: 'An evening of music, dynamic dance performances, and cheerful festivities under the stars.',
    // Any colour is welcome; these are suggestions that shine under party lights.
    dress: {
      caption: 'Any colour you love',
      colors: [{ name: 'Fuchsia', hex: '#D6338A' }, { name: 'Purple', hex: '#7A3DB8' }, { name: 'Royal blue', hex: '#2D5BD7' }, { name: 'Emerald', hex: '#11906A' }, { name: 'Black', hex: '#141414' }, { name: 'Gold', hex: '#D9AE55' }],
    },
  },
}
