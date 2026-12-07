// Email over the owner's own mailbox: SMTP to send, IMAP to read the replies (Google Workspace: an app password).
import { text as read } from 'node:stream/consumers';
import nodemailer from 'nodemailer';
import { ImapFlow, type MessageStructureObject } from 'imapflow';
import { plainOf } from './inbox.ts';

/** `user` and `pass` open the mailbox (IMAP); `send` is the login of a relay when letters do not leave through the mailbox's own server */
export type MailCfg = { user: string; pass: string; smtp: string; port: number; send?: { user: string; pass: string }; imap: string; from: string };

export const sendMail = (cfg: MailCfg, to: string, subject: string, text: string) =>
  nodemailer
    .createTransport({
      host: cfg.smtp,
      port: cfg.port,
      // 465 is TLS from the first byte; any other port starts plain and must switch to TLS before the password is sent
      secure: cfg.port === 465,
      requireTLS: true,
      auth: cfg.send ?? { user: cfg.user, pass: cfg.pass },
      // hosts often close outgoing SMTP, and without the timeouts a closed port holds the page for two minutes
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 30_000,
    })
    .sendMail({ from: cfg.from, to, subject, text })
    .catch((err) => {
      throw err?.command === 'CONN' ? new Error(`нет связи с ${cfg.smtp}:${cfg.port} — хостинг может закрывать исходящую почту (порты SMTP)`) : err;
    });

/** the body part of this type that is not an attached file */
const part = (n: MessageStructureObject, type: string): string | undefined =>
  n.type === type && n.disposition !== 'attachment' ? (n.part ?? '1') : n.childNodes?.map((c) => part(c, type)).find(Boolean);

/**
 * Letters that came to the inbox after `cursor` ("<uidvalidity>:<last uid>") from the senders `wanted` accepts.
 * Read-only: nothing is marked as read or moved. Without a cursor it only returns one, so mail from before the CRM was connected stays out.
 */
export async function fetchMail(cfg: MailCfg, cursor: string | undefined, wanted: (from: string) => boolean) {
  const client = new ImapFlow({ host: cfg.imap, port: 993, secure: true, auth: { user: cfg.user, pass: cfg.pass }, logger: false });
  await client.connect();
  try {
    const lock = await client.getMailboxLock('INBOX', { readOnly: true });
    try {
      const box = client.mailbox;
      if (!box) throw new Error('INBOX did not open');
      const [validity, last] = (cursor ?? '').split(':');
      if (validity !== String(box.uidValidity)) return { cursor: `${box.uidValidity}:${box.uidNext - 1}`, letters: [] };
      // "n:*" returns the last letter even when nothing is newer, hence the uid check
      const fresh = (await client.fetchAll(`${Number(last) + 1}:*`, { envelope: true, bodyStructure: true }, { uid: true })).filter((m) => m.uid > Number(last));
      const letters: { from: string; subject: string; text: string }[] = [];
      for (const m of fresh) {
        const from = m.envelope?.from?.[0]?.address?.toLowerCase() ?? '';
        if (!wanted(from)) continue;
        const body = async (type: string, maxBytes: number) => {
          const id = m.bodyStructure && part(m.bodyStructure, type);
          const { content } = id ? await client.download(String(m.uid), id, { uid: true, maxBytes }) : {};
          return content ? read(content) : '';
        };
        // relays and some mail programs send HTML only, or leave the text part blank
        const text = (await body('text/plain', 200_000)).trim() || plainOf(await body('text/html', 500_000));
        letters.push({ from, subject: m.envelope?.subject ?? '', text: text || '(В письме нет текста: откройте его в почте.)' });
      }
      return { cursor: `${box.uidValidity}:${Math.max(Number(last), ...fresh.map((m) => m.uid))}`, letters };
    } finally {
      lock.release();
    }
  } finally {
    await client.logout().catch(() => client.close());
  }
}
