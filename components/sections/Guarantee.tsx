import { AlertCircle, Shield, TrendingUp } from 'lucide-react';
import { salesPageCopy } from '../../content/salesPageCopy';
import { Button } from '../ui/Button';
import { Section } from '../ui/Section';

export function Guarantee() {
  const { guarantee } = salesPageCopy;

  return (
    <Section id="guarantee" className="py-24 lg:py-32" background="white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">{guarantee.headline}</h2>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-3xl p-12 border-2 border-green-300 mb-8">
          <div className="prose prose-lg max-w-none">
            {guarantee.body.map((line, i) => (
              <p key={i} className="text-lg leading-relaxed mb-6">
                {line}
              </p>
            ))}

            <div className="grid md:grid-cols-2 gap-6 my-8">
              <div className="bg-white rounded-xl p-6 border border-green-200">
                <TrendingUp className="w-8 h-8 text-green-600 mb-3" />
                <h3 className="font-bold text-xl mb-2">{guarantee.optionOneTitle}</h3>
                <ul className="space-y-2 text-muted-foreground">
                  {guarantee.optionOneBody.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 border border-green-200">
                <AlertCircle className="w-8 h-8 text-green-600 mb-3" />
                <h3 className="font-bold text-xl mb-2">{guarantee.optionTwoTitle}</h3>
                <ul className="space-y-2 text-muted-foreground">
                  {guarantee.optionTwoBody.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="text-center mt-8">
              <Button size="lg" href={guarantee.optionTwoCtaUrl}>
                {guarantee.optionTwoCta}
              </Button>
            </div>
          </div>
        </div>

        <div className="text-center bg-accent/5 border border-accent/30 rounded-2xl p-8">
          <p className="text-xl font-semibold text-foreground">{guarantee.optionsHeadline}</p>
        </div>
      </div>
    </Section>
  );
}
