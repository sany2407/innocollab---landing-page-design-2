import type {Metadata} from 'next';
import {IBM_Plex_Sans} from 'next/font/google';
import './globals.css'; // Global styles

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'Innocollab | Technical Excellence',
  description: 'Partner in Tech Excellence',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={ibmPlexSans.variable}>
      <body className="font-display bg-background-light text-slate-900 antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
