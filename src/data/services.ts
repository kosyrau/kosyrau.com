// Service catalogue. Prices are in USD and are the single source of truth for the site AND for
// PayPal checkout: the server reads the amount from here, never from the browser.
// Names and descriptions live in src/i18n/*.json under "services.items".

export type Service = {
  id: 'consult' | 'audit' | 'automation' | 'product' | 'growth';
  price: number;
  /** "from $X" — scope is agreed first, so it cannot be bought with one click */
  from?: boolean;
  /** the usual ceiling: with it the price is shown as a range, "$X – $Y" */
  to?: number;
  /** fixed price, can be paid online with PayPal */
  buy?: boolean;
  /** steps of the framework (1–6) this service covers */
  steps: number[];
};

export const services: Service[] = [
  { id: 'consult', price: 150, buy: true, steps: [1] },
  { id: 'audit', price: 950, buy: true, steps: [1, 2, 3] },
  { id: 'automation', price: 3500, from: true, to: 8000, steps: [4] },
  { id: 'product', price: 9000, from: true, to: 25000, steps: [3, 4] },
  { id: 'growth', price: 2500, from: true, to: 6000, steps: [4, 5] },
];

// Ready-made Automation Sprints: a fixed scope with its term and acceptance test. Names, what the client gives and
// the test live in src/i18n/*.json under "packages.items". A price is shown once it is set here.
export const packages: { id: 'lead-agent' | 'documents' | 'weekly-report'; days: number; price?: number }[] = [
  { id: 'lead-agent', days: 7, price: 4500 },
  { id: 'documents', days: 10, price: 6500 },
  { id: 'weekly-report', days: 5, price: 3500 },
];

// Monthly subscription plans; names and what each includes live in src/i18n/*.json under "plans.items".
// shortcut: a plan starts with a request and a monthly PayPal invoice; build PayPal Subscriptions
// (billing plans + webhook into the CRM) once the first subscribers make manual invoicing a chore.
export const plans = [
  { id: 'care', price: 500 },
  { id: 'flow', price: 2500 },
  { id: 'partner', price: 4500 },
] as const;

export const buyable = (id: unknown) => services.find((s) => s.id === id && s.buy);
