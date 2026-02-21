import {
  Bug,
  Code,
  FileText,
  Palette,
  Rocket,
  Search,
  Target,
  Users,
  Video
} from 'lucide-react';
import { salesPageCopy } from '../../content/salesPageCopy';
import { Badge } from '../ui/Badge';
import { Section } from '../ui/Section';

const icons = [Search, Code, Bug, FileText, Palette, Video, Users, Target, Rocket];

export function WhatsIncluded() {
  const { included, benefits } = salesPageCopy;

  return (
    <Section id="included" className="py-24 lg:py-32" background="muted">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="accent" className="mb-6">
            {included.badge}
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">{included.headline}</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{included.intro}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {included.items.map((item, i) => {
            const Icon = icons[i] ?? Rocket;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-border"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl p-8 text-left shadow-lg border border-border">
          <h3 className="text-2xl font-bold mb-4">{benefits.headline}</h3>
          <p className="text-muted-foreground mb-6">{benefits.intro}</p>
          <ul className="space-y-3 mb-8">
            {benefits.bullets.map((bullet, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-accent mt-2"></span>
                <span className="text-sm text-slate-700">{bullet}</span>
              </li>
            ))}
          </ul>
          <div className="space-y-2 text-sm text-slate-700">
            {benefits.earlyAdopterNotes.map((note, i) => (
              <p key={i}>{note}</p>
            ))}
          </div>
        </div>

        <div className="mt-12 bg-gradient-to-br from-accent/10 via-purple-50 to-accent/5 rounded-2xl p-8 border-2 border-accent/30">
          <h3 className="text-2xl font-bold mb-4">{benefits.fastTrackHeadline}</h3>
          <ul className="space-y-3">
            {benefits.fastTrackBullets.map((bullet, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-accent mt-2"></span>
                <span className="text-sm text-slate-700">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
