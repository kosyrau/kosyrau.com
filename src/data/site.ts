// Non-secret site settings. Empty values hide the matching block on the site.
export const site = {
  name: 'Vitali Kosyrau',
  domain: 'kosyrau.com',
  // Cal.com booking: "user/event-type". The chat shows its calendar inline (and the booking goes to the CRM);
  // the "Book a call" buttons open that calendar in the chat, or the Cal.com page where scripts do not run.
  // Empty: "Book a call" opens the contact page instead.
  calLink: 'kosyrau/15min',
  // Kitchen.co client portal (e.g. https://portal.kosyrau.com). Empty: no portal link in the footer.
  portalUrl: '',
  // Public contact email. Empty: the contact form is the only channel shown.
  email: 'vitali@kosyrau.com',
  // Telegram usernames without @: the owner's own chat and the site's bot. Empty: not shown.
  telegram: { chat: 'kosyrau', bot: 'vitali_agent' },
  // Where the business is registered (the Terms name the same entity): schema.org and the footer line read it.
  place: { city: 'Batumi', country: 'GE' },
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/kosyrau/' },
    { label: 'X', url: 'https://x.com/kosyrau' },
    { label: 'Instagram', url: 'https://www.instagram.com/kosyrau/' },
    { label: 'Facebook', url: 'https://www.facebook.com/kosyrau' },
  ] as { label: string; url: string }[],
  // Put the photo at src/assets/vitali.jpg — the About page picks it up automatically.
  // Real client quotes only: a sentence of each Google review, word for word, under the name it was published with.
  // Empty: no testimonials section.
  testimonials: [
    { quote: 'Vitali did a great job getting my old website redone — now it’s visually striking and flows nicely.', name: 'Jenny Rozalsky', role: 'Mural artist, Jenny Rozalsky Custom Murals' },
    { quote: 'He helped us set up effective advertising and automate our business processes, which delivered results right away.', name: 'Анастасия Прокопенко', role: 'Content creator, Krotov Studio' },
    { quote: 'Vitali was great to work with: he works fast without a dip in quality, patient, has great attitude.', name: 'Sasha Golubev', role: 'Project manager' },
    { quote: 'Vitali did an excellent job with our automation, marketing, and AI projects, reliable, effective, and easy to work with.', name: 'Dmitry Krotov', role: 'CEO, Boosted Movers' },
    { quote: 'Professional, digs deep into the details, and consistently overdelivers.', name: 'Daria Peretto', role: 'Co-founder, Boosted Movers' },
  ] as { quote: string; name: string; role?: string }[],
  // The Google Business profile those reviews are on.
  // shortcut: the rating is typed here and the count in i18n (home.testimonialsGoogle), update both when a review arrives; read them from the Places API if that gets frequent
  google: { url: 'https://www.google.com/maps?cid=2208921967405787199', rating: 5 },
};
export const bookingUrl = site.calLink && `https://cal.com/${site.calLink}`;
