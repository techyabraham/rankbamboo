'use client';

import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { salesPageCopy } from '../../content/salesPageCopy';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Section } from '../ui/Section';

export function Hero() {
  const { hero } = salesPageCopy;

  return (
    <Section id="top" className="pt-20 pb-24 lg:pt-32 lg:pb-32" background="gradient">
      <div className="text-center max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Badge variant="accent" className="mb-8">
            {hero.badge}
          </Badge>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
            {hero.headline}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
            {hero.subheadline}
          </p>
          <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
            {hero.subheadlineSecondary}
          </p>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto mb-6 leading-relaxed">
            {hero.attention}
          </p>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <Button size="lg" href={hero.primaryCtaUrl}>
            {hero.primaryCtaLabel}
          </Button>
          <a
            href={hero.videoPrimaryUrl}
            className="inline-flex items-center gap-3 px-8 py-4 text-lg font-semibold text-foreground hover:text-accent transition-colors group"
          >
            <div className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center group-hover:shadow-xl transition-shadow">
              <Play className="w-5 h-5 text-accent fill-accent" />
            </div>
            {hero.videoPrimaryLabel}
          </a>
        </div>

        <div id="video" className="relative rounded-2xl overflow-hidden shadow-2xl max-w-4xl mx-auto bg-slate-900">
          <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-accent/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-4">
                <Play className="w-10 h-10 text-accent fill-accent" />
              </div>
              <p className="text-white/80 text-lg">{hero.webinarPrompt}</p>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <a href={hero.webinarUrl} className="text-accent font-semibold hover:underline">
            {hero.webinarLabel}
          </a>
        </div>

        <div className="mt-10 pt-10 border-t border-border">
          <p className="text-sm text-muted-foreground uppercase tracking-wider mb-6 font-semibold">
            {hero.psNote}
          </p>
        </div>
      </div>
    </Section>
  );
}
