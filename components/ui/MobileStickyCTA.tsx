import { salesPageCopy } from '../../content/salesPageCopy';
import { Button } from './Button';

interface MobileStickyCTAProps {
  href?: string;
  label?: string;
}

export function MobileStickyCTA({ href, label }: MobileStickyCTAProps) {
  const { hero } = salesPageCopy;
  const resolvedHref = href ?? hero.primaryCtaUrl;
  const resolvedLabel = label ?? hero.primaryCtaLabel;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border/70 bg-white/95 backdrop-blur-md px-4 py-3 shadow-[0_-12px_30px_rgba(15,23,42,0.08)] md:hidden">
      <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
        <div className="text-left">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {hero.badge}
          </p>
          <p className="text-sm font-semibold text-foreground">{hero.headline}</p>
        </div>
        <Button size="sm" href={resolvedHref} className="shrink-0">
          {resolvedLabel}
        </Button>
      </div>
    </div>
  );
}
