import type { Metadata } from 'next';
import { Bricolage_Grotesque, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-bricolage',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Kestrel Studio — Web Development & Digital Product Engineering',
  description:
    'Independent web development studio building fast Next.js applications, design systems, and headless commerce platforms.',
  openGraph: {
    title: 'Kestrel Studio — Web Development & Digital Product Engineering',
    description:
      'Independent web development studio building fast Next.js applications, design systems, and headless commerce platforms.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kestrel Studio — Web Development & Digital Product Engineering',
    description:
      'Independent web development studio building fast Next.js applications, design systems, and headless commerce platforms.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning className="min-h-screen flex flex-col bg-[#F8F9FA] text-slate-900">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
