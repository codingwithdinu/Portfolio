import type { Metadata } from 'next';
import HomeClient from './home-client';
import StructuredData from './structured-data';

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
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/opengraph-image'],
  },
  category: 'technology',
};

export default function Home() {
  return <><StructuredData /><HomeClient /></>;
}
