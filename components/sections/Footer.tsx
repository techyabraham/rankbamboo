import { salesPageCopy } from '../../content/salesPageCopy';

export function Footer() {
  const { footer } = salesPageCopy;

  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">{footer.title}</h3>
          <p className="text-slate-400 mb-8">{footer.subtitle}</p>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-400 mb-8">
            {footer.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                className="hover:text-white transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="border-t border-slate-800 pt-8">
            <p className="text-slate-500 text-sm mb-4">{footer.ps}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
