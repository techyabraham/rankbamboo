import { Check, Zap } from 'lucide-react';
import { salesPageCopy } from '../../content/salesPageCopy';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Section } from '../ui/Section';

export function Pricing() {
  const { pricing } = salesPageCopy;

  return (
    <Section id="pricing" className="py-24 lg:py-32" background="gradient">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="accent" className="mb-6">
            <Zap className="w-4 h-4 inline mr-2" />
            {pricing.badge}
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">{pricing.headline}</h2>
          <p className="text-xl text-muted-foreground">{pricing.intro}</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-accent/50 mb-8">
          <div className="bg-gradient-to-r from-accent to-purple-600 text-white p-8 text-center">
            <h3 className="text-3xl font-bold mb-2">{pricing.oneTimeLabel}</h3>
            <p className="text-lg opacity-90">{pricing.badge}</p>
          </div>

          <div className="p-12">
            <div className="text-center mb-12">
              <div className="text-6xl font-bold text-accent mb-4">{pricing.oneTimePrice}</div>
              <p className="text-muted-foreground text-lg mb-8">{pricing.warning}</p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                <div className="bg-accent/10 rounded-xl p-4 border border-accent/30">
                  <p className="text-sm text-muted-foreground mb-1">{pricing.oneTimeLabel}</p>
                  <p className="text-2xl font-bold">{pricing.oneTimePrice}</p>
                </div>

                <div className="bg-secondary rounded-xl p-4 border border-border">
                  <p className="text-sm text-muted-foreground mb-1">{pricing.splitLabel}</p>
                  <p className="text-2xl font-bold">{pricing.splitPrice}</p>
                </div>
              </div>

              <Button size="lg" className="w-full sm:w-auto mb-4" href={pricing.oneTimeUrl}>
                {pricing.ctaLabel}
              </Button>

              <p className="text-sm text-muted-foreground">{pricing.badge}</p>
            </div>

            <div className="border-t border-border pt-8 mb-8">
              <h4 className="font-bold text-xl mb-6 text-center">{pricing.stepsHeadline}</h4>
              <div className="grid sm:grid-cols-2 gap-4">
                {pricing.steps.map((step, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="font-medium">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 text-center">
              <p className="font-bold text-red-900 text-lg mb-2">{pricing.warning}</p>
              <p className="text-red-700">{pricing.badge}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 border-2 border-purple-300">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <Badge variant="accent" className="mb-3">
                {pricing.bundleLabel}
              </Badge>
              <h3 className="text-2xl font-bold mb-2">{pricing.bundlePrice}</h3>
              <p className="text-muted-foreground">{pricing.bundleLabel}</p>
            </div>
            <div className="text-center shrink-0">
              <div className="text-4xl font-bold text-purple-600 mb-2">{pricing.bundlePrice}</div>
              <Button variant="outline" href={pricing.bundleUrl}>
                {pricing.bundleLabel}
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Button size="lg" href={pricing.splitUrl} variant="secondary">
            {pricing.splitLabel}
          </Button>
        </div>
      </div>
    </Section>
  );
}
