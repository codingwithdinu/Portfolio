import type { Metadata, Viewport } from 'next';
import './globals.css';

const siteUrl = 'https://dineshpatel.dpdns.org';
const title = 'Dinesh Patel | AI/ML & Full-Stack Developer Portfolio';
const description =
  'Explore Dinesh Patel’s AI/ML, generative AI, RAG, automation and full-stack projects, technical skills, experience, education and contact details.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: 'Dinesh Patel Portfolio',
  alternates: { canonical: '/' },
  keywords: [
    'Dinesh Patel',
    'Dinesh Patel portfolio',
    'AI ML developer',
    'Full Stack Developer',
    'RAG developer',
    'Generative AI developer',
    'Python developer',
    'Next.js developer',
    'Jodhpur',
    'JIET',
  ],
  authors: [{ name: 'Dinesh Patel', url: siteUrl }],
  creator: 'Dinesh Patel',
  publisher: 'Dinesh Patel',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: {
    type: 'profile',
    url: siteUrl,
    siteName: 'Dinesh Patel Portfolio',
    title,
    description,
    locale: 'en_IN',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Dinesh Patel — AI/ML and Full-Stack Developer' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/opengraph-image'],
  },
  category: 'technology',
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
