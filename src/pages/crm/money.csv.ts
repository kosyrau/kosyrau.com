// GET /crm/money.csv?p=: the money of a period, a line a row, as a spreadsheet for the accountant (the /crm middleware guards it)
import type { APIRoute } from 'astro';
import { store, serviceName } from '../../lib/crm';
import { csv } from '../../lib/http';
import { period } from '../../lib/money';

export const prerender = false;

export const GET: APIRoute = ({ url }) => {
  const p = period(url.searchParams.get('p'));
  const sum = (cents: number) => (cents / 100).toFixed(2);
  const rows = store.moneyIn(p.from, p.to).reverse().map((m) => [
    m.paid, m.dir === 'in' ? 'Income' : 'Cost', m.name, m.company, m.service && serviceName(m.service), m.what, m.cat, m.method,
    m.dir === 'in' ? sum(m.cents) : '', m.fee ? sum(m.fee) : '', m.dir === 'out' ? sum(m.cents) : '', 'USD', m.invoice, m.ref, m.lead_id,
  ]);
  return csv(`money-${(p.key === 'all' ? 'all' : `${p.from}`)}.csv`, ['Day', 'Type', 'Who', 'Company', 'Service', 'What for', 'Cost type', 'How', 'In', 'Fee', 'Out', 'Currency', 'Invoice', 'PayPal ID', 'Deal'], rows);
};
