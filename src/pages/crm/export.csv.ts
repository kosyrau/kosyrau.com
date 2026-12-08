// GET /crm/export.csv — every deal as a spreadsheet (the /crm middleware guards it)
import type { APIRoute } from 'astro';
import { store, stageNames } from '../../lib/crm';

export const prerender = false;

// quotes for CSV; a leading ' stops Excel from running a cell that a visitor typed as a formula
const cell = (v: unknown) => `"${String(v ?? '').replace(/^[=+\-@\t\r]/, "'$&").replaceAll('"', '""')}"`;
const columns = ['id', 'created_at', 'status', 'amount', 'name', 'email', 'phone', 'company', 'service', 'source', 'tags', 'message', 'closed_at', 'lost_reason'] as const;

export const GET: APIRoute = () => {
  const stage = stageNames();
  const rows = store.leads().map((l) => columns.map((c) => cell(c === 'status' ? (stage[l.status] ?? l.status) : l[c])).join(','));
  // BOM so Excel reads non-Latin text as UTF-8
  return new Response('﻿' + [columns.join(','), ...rows].join('\r\n'), {
    headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': 'attachment; filename="deals.csv"', 'cache-control': 'no-store' },
  });
};
