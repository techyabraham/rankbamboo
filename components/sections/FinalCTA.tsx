import { salesPageCopy } from '../../content/salesPageCopy';
import { Button } from '../ui/Button';
import { Section } from '../ui/Section';

export function FinalCTA() {
  const { finalCta } = salesPageCopy;

  return (
    <Section id="apply" className="py-24 lg:py-32" background="white">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-br from-accent via-purple-600 to-accent rounded-3xl p-12 lg:p-16 text-white text-center shadow-2xl">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">{finalCta.headline}</h2>

          <p className="text-xl lg:text-2xl mb-12 opacity-95 max-w-2xl mx-auto leading-relaxed">
            {finalCta.warning}
          </p>

          <div className="bg-white rounded-2xl p-8 mb-8">
            <div className="text-foreground">
              <p className="text-lg mb-6">
                <span className="font-bold text-2xl text-accent block mb-2">{finalCta.reminder}</span>
                <span className="text-muted-foreground">{finalCta.ctaLabel}</span>
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="shadow-2xl" href={finalCta.ctaUrl}>
                  {finalCta.ctaLabel}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
