import { Check, X } from 'lucide-react';
import { salesPageCopy } from '../../content/salesPageCopy';
import { Section } from '../ui/Section';

export function PainPoints() {
  const { pain } = salesPageCopy;

  return (
    <Section id="pain" className="py-24 lg:py-32" background="white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">{pain.headline}</h2>
          <p className="text-xl text-muted-foreground">{pain.intro}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-red-50 border border-red-200 rounded-2xl p-8">
            <h3 className="text-xl font-bold mb-6 text-red-900">{pain.leftTitle}</h3>
            <ul className="space-y-4">
              {pain.frustrations.map((item, i) => (
                <li key={i} className="flex gap-3">
                  <X className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-2xl p-8">
            <h3 className="text-xl font-bold mb-6 text-green-900">{pain.rightTitle}</h3>
            <ul className="space-y-4">
              {pain.questions.map((item, i) => (
                <li key={i} className="flex gap-3">
                  <Check className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center bg-accent/5 border-2 border-accent/20 rounded-2xl p-8">
          <p className="text-xl font-semibold text-foreground">{pain.transition}</p>
        </div>
      </div>
    </Section>
  );
}
