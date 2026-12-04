import Link from 'next/link';

// Homepage promo starburst (sits to the right of the H1). All the copy and
// the link live here so a new campaign is a one-block edit — set PROMO to
// null to hide it. Draft copy: swap in the real wording, dates and link.
const PROMO: { kicker: string; name: string; cta: string; href: string; label: string } | null = {
  kicker: 'New',
  name: 'Summer Coast Pass',
  cta: 'Find out more',
  href: '/coworking?category=summer',
  label: 'New: Summer Coast Pass. Find out more',
};

// A 28-point burst, drawn once at module load: points alternate between an
// outer and inner radius around the centre of a 200x200 viewBox.
const BURST_POINTS = Array.from({ length: 56 }, (_, i) => {
  const radius = i % 2 === 0 ? 100 : 90;
  const angle = (Math.PI * 2 * i) / 56 - Math.PI / 2;
  return `${(Math.cos(angle) * radius).toFixed(2)},${(Math.sin(angle) * radius).toFixed(2)}`;
}).join(' ');

export function PromoBurst() {
  if (!PROMO) return null;

  return (
    <Link href={PROMO.href} className="promo-burst" aria-label={PROMO.label}>
      <svg className="promo-burst-shape" viewBox="-100 -100 200 200" aria-hidden="true">
        <polygon points={BURST_POINTS} fill="var(--promo)" />
        <circle r="78" fill="none" stroke="var(--accent-fg)" strokeWidth="1.2" strokeDasharray="2 4" opacity="0.45" />
      </svg>
      <span className="promo-burst-text" aria-hidden="true">
        <span className="promo-burst-kicker">{PROMO.kicker}</span>
        <span className="promo-burst-name">{PROMO.name}</span>
        <span className="promo-burst-cta">{PROMO.cta} →</span>
      </span>
    </Link>
  );
}
