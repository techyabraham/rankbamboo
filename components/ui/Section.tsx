interface SectionProps {
  children: React.ReactNode;
  className?: string;
  background?: 'white' | 'muted' | 'gradient';
  id?: string;
}

const backgrounds: Record<NonNullable<SectionProps['background']>, string> = {
  white: 'bg-white',
  muted: 'bg-muted',
  gradient: 'bg-gradient-to-b from-white to-muted'
};

export function Section({ children, className = '', background = 'white', id }: SectionProps) {
  return (
    <section id={id} className={`${backgrounds[background]} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}
