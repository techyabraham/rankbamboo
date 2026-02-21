import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'RE: Partner With Me To Launch A Software App',
  description:
    'I’m Inviting 5 Lucky People To Partner With Me To Launch A Software Product…',
  keywords: [
    'Launch With Me',
    'Partner With Me',
    'Software Product',
    'JVZoo',
    'Warrior+'
  ],
  openGraph: {
    title: 'RE: Partner With Me To Launch A Software App',
    description:
      'I’m Inviting 5 Lucky People To Partner With Me To Launch A Software Product…',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RE: Partner With Me To Launch A Software App',
    description:
      'I’m Inviting 5 Lucky People To Partner With Me To Launch A Software Product…'
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
