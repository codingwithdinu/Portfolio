import Link from 'next/link';

export default function NotFound() {
  return <main style={{ minHeight: '100vh', display: 'grid', placeContent: 'center', textAlign: 'center', gap: '1rem', padding: '2rem' }}>
    <h1>404 — Page not found</h1>
    <p>This page does not exist. Visit the portfolio homepage to explore Dinesh Patel&apos;s work.</p>
    <Link href="/">Return to portfolio</Link>
  </main>;
}
