import { salesPageCopy } from '../../content/salesPageCopy';
import { Badge } from '../ui/Badge';
import { ImageWithFallback } from '../ui/ImageWithFallback';
import { Section } from '../ui/Section';

export function AuthorityProof() {
  const { authority } = salesPageCopy;

  return (
    <Section id="authority" className="py-24 lg:py-32" background="muted">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="accent" className="mb-6">
            {authority.badge}
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">{authority.headline}</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{authority.subheadline}</p>
          <div className="mt-6 space-y-3 text-left text-muted-foreground max-w-4xl mx-auto">
            {authority.proofIntro.map((line, i) => (
              <p key={i} className="text-base sm:text-lg leading-relaxed">
                {line}
              </p>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {authority.proofImages.map((proof, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg border-2 border-slate-200">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm font-semibold text-slate-700 mb-2">{proof.label}</p>
                  <h3 className="text-3xl font-bold text-slate-900">{proof.value}</h3>
                </div>
                <Badge variant="success">{authority.proofBadge}</Badge>
              </div>
              <div className="h-40 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl flex items-center justify-center border border-slate-200">
                <ImageWithFallback
                  src={proof.imageSrc}
                  alt={proof.imageAlt}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {authority.stats.map((stat, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 text-center shadow-lg">
              <div className="text-4xl font-bold text-accent mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
