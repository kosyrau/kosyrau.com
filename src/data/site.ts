// Non-secret site settings. Empty values hide the matching block on the site.
export const site = {
  name: 'Vitali Kosyrau',
  domain: 'kosyrau.com',
  // Cal.com / Calendly link. Empty: "Book a call" opens the contact page instead.
  bookingUrl: '',
  // Kitchen.co client portal (e.g. https://portal.kosyrau.com). Empty: no portal link in the footer.
  portalUrl: '',
  // Public contact email. Empty: the contact form is the only channel shown.
  email: '',
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/kosyrau/' },
    { label: 'X', url: 'https://x.com/kosyrau' },
    { label: 'Instagram', url: 'https://www.instagram.com/kosyrau/' },
    { label: 'Facebook', url: 'https://www.facebook.com/kosyrau' },
  ] as { label: string; url: string }[],
  // Put the photo at src/assets/vitali.jpg — the About page picks it up automatically.
  // Real client quotes only: { quote, name, role, lang }. Empty: no testimonials section.
  testimonials: [] as { quote: string; name: string; role: string }[],
};
