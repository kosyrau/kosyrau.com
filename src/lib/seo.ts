// What search engines read about a page, worked out from its own text.

// The questions an article answers: every "### …?" heading with the text under it, as plain text for search engines (FAQPage).
const plain = (md: string) =>
  md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

export const faq = (md: string) =>
  md
    .split(/\n(?=#{1,6} )/)
    .map((part) => part.match(/^### (.+\?)\s*\n([\s\S]+)/))
    .filter((m) => m !== null)
    .map((m) => ({ q: plain(m[1]), a: plain(m[2]) }));

// A search result shows about 160 characters of a description: a longer one ends with its last whole sentence that fits,
// or, when it has none, at a word with an ellipsis.
export const fit = (text: string, max = 160) => {
  if (text.length <= max) return text;
  const whole = text.slice(0, max + 1).match(/^[\s\S]*[.!?…](?=\s)/)?.[0];
  return whole && whole.length >= max / 2 ? whole : `${text.slice(0, max - 1).replace(/\s+\S*$/, '')}…`;
};
