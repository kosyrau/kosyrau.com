/** A row of text tabs fades at its right edge while more of them are hidden there; the pressed one is brought into view. */
export function edge(tabs: HTMLElement) {
  const fade = () => tabs.classList.toggle('more', tabs.scrollLeft + tabs.clientWidth < tabs.scrollWidth - 2);
  tabs.addEventListener('scroll', fade, { passive: true });
  tabs.addEventListener('click', (e) => (e.target as Element).closest('button')?.scrollIntoView({ block: 'nearest', inline: 'nearest' }));
  addEventListener('resize', fade);
  fade();
}
