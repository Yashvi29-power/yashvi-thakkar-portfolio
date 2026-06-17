import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import CustomCursor from '@/components/CustomCursor';
import ScrollProgress from '@/components/ScrollProgress';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500', '600'],
});

const siteUrl = 'https://yashvithakkar.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Yashvi Thakkar — Cybersecurity Enthusiast & SOC Learner',
  description:
    'Portfolio of Yashvi Thakkar, a Computer Science Engineering student specializing in Threat Intelligence, Security Operations, Digital Forensics, and Incident Response.',
  keywords: [
    'Yashvi Thakkar',
    'Cybersecurity Portfolio',
    'SOC Analyst',
    'Digital Forensics',
    'Threat Intelligence',
    'Security Admin Intern',
    'TryHackMe',
    'CHARUSAT University',
  ],
  authors: [{ name: 'Yashvi Thakkar' }],
  creator: 'Yashvi Thakkar',
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Yashvi Thakkar — Cybersecurity Enthusiast & SOC Learner',
    description:
      'Cybersecurity-focused Computer Science Engineering student passionate about Threat Intelligence, Security Operations, Digital Forensics, and Incident Response.',
    siteName: 'Yashvi Thakkar Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Yashvi Thakkar — Cybersecurity Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yashvi Thakkar — Cybersecurity Enthusiast & SOC Learner',
    description:
      'Cybersecurity-focused Computer Science Engineering student specializing in Threat Intelligence, SOC, and Digital Forensics.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#05070A',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-body antialiased">
        <ScrollProgress />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
