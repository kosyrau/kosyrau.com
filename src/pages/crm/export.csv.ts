// GET /crm/export.csv: the deals of the list as a spreadsheet, with the list's own filters in the address (the /crm middleware guards it)
import type { APIRoute } from 'astro';
import { store, stageNames, filterOf } from '../../lib/crm';
import { csv } from '../../lib/http';

export const prerender = false;

const columns = ['id', 'created_at', 'status', 'amount', 'paid', 'name', 'email', 'phone', 'company', 'service', 'source', 'origin', 'tags', 'message', 'closed_at', 'lost_reason'] as const;

export const GET: APIRoute = ({ url: { searchParams: p } }) => {
  const stage = stageNames();
  const leads = store.leads({ ...filterOf(p), status: p.get('status') || undefined, client: Number(p.get('client')) || undefined });
  return csv('deals.csv', columns, leads.map((l) => columns.map((c) => (c === 'status' ? (stage[l.status] ?? l.status) : c === 'paid' ? (l.paid / 100).toFixed(2) : l[c]))));
};
