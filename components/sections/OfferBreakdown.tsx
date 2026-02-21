import { Sparkles, TrendingUp, Users } from 'lucide-react';
import { salesPageCopy } from '../../content/salesPageCopy';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Section } from '../ui/Section';

const icons = [Sparkles, Users, TrendingUp];

export function OfferBreakdown() {
  const { offer } = salesPageCopy;

  return (
    <Section id="offer" className="py-24 lg:py-32" background="white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="accent" className="mb-6">
            {offer.badge}
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">{offer.headline}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{offer.intro}</p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mt-4">{offer.introSecondary}</p>
        </div>

        <div className="bg-gradient-to-br from-accent/10 via-purple-50 to-accent/5 rounded-3xl p-12 border-2 border-accent/30 shadow-2xl mb-12">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {offer.highlights.map((highlight, index) => {
              const Icon = icons[index] ?? Sparkles;
              return (
                <div key={highlight.title} className="text-center">
                  <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{highlight.title}</h3>
                  <p className="text-muted-foreground">{highlight.description}</p>
                </div>
              );
            })}
          </div>

          <div className="bg-white rounded-2xl p-8 text-center">
            <p className="text-2xl font-bold mb-4">{offer.declaration}</p>
            <p className="text-lg text-muted-foreground mb-6">{offer.declarationNote}</p>
            <div className="grid sm:grid-cols-2 gap-3 mb-6 text-left">
              {offer.easyLines.map((line, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-accent"></span>
                  <span className="text-muted-foreground">{line}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <div className="bg-red-100 text-red-700 px-6 py-3 rounded-xl font-bold">{offer.scarcity}</div>
              <div className="text-muted-foreground">{offer.guaranteeTeaser}</div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Button size="lg" href={offer.ctaUrl}>
            {offer.ctaLabel}
          </Button>
        </div>
      </div>
    </Section>
  );
}
