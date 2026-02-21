import { ArrowRight, X } from 'lucide-react';
import { salesPageCopy } from '../../content/salesPageCopy';
import { Section } from '../ui/Section';

export function ValueStack() {
  const { valueStack } = salesPageCopy;

  return (
    <Section id="value" className="py-24 lg:py-32" background="white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">{valueStack.headline}</h2>
          <p className="text-xl text-muted-foreground">{valueStack.intro}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-slate-50 rounded-2xl p-8 border-2 border-slate-200">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <X className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold mb-2">{valueStack.total}</h3>
              <p className="text-muted-foreground">{valueStack.totalNote}</p>
            </div>

            <div className="space-y-3 mb-8">
              {valueStack.costs.map((item, i) => (
                <div key={i} className="flex justify-between items-center p-4 bg-white rounded-lg">
                  <span className="font-medium">{item.item}</span>
                  <span className="font-bold text-red-600">{item.cost}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-accent/10 via-purple-50 to-accent/5 rounded-2xl p-8 border-2 border-accent/50 relative overflow-hidden">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <ArrowRight className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-2">{valueStack.affiliateTrafficNote}</h3>
            </div>

            <div className="space-y-3 mb-8">
              {valueStack.costs.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-white rounded-lg">
                  <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="font-medium">{item.item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
