'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { salesPageCopy } from '../../content/salesPageCopy';
import { Badge } from '../ui/Badge';
import { Section } from '../ui/Section';

export function FAQ() {
  const { faqs } = salesPageCopy;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Section id="faq" className="py-24 lg:py-32" background="muted">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="accent" className="mb-6">
            {faqs.headline}
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">{faqs.headline}</h2>
          <p className="text-xl text-muted-foreground">{faqs.intro}</p>
        </div>

        <div className="space-y-4">
          {faqs.items.map((faq, index) => {
            const isOpen = openIndex === index;
            const contentId = `faq-panel-${index}`;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md overflow-hidden border border-border hover:shadow-lg transition-shadow"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-muted/30 transition-colors"
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                >
                  <span className="font-semibold text-lg pr-8">{faq.question}</span>
                  <ChevronDown
                    className={`w-6 h-6 text-accent shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  id={contentId}
                  className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`}
                >
                  <div className="px-8 pb-6">
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
