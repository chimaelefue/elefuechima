import Portfolio from '@/components/Portfolio';

export const metadata = {
  title: 'Elefue Chima Rosemary | Software Engineer',
  description: '4 years of expertise building scalable frontend solutions serving 6+ Federal Ministries across Nigeria and Kenya',
  keywords: ['React', 'Next.js', 'TypeScript', 'Frontend Developer', 'Software Engineer'],
  openGraph: {
    title: 'Elefue Chima Rosemary | Software Engineer',
    description: 'Passionate Software Engineer building scalable frontend solutions',
    url: 'https://yourportfolio.com',
    siteName: 'Elefue Chima Rosemary Portfolio',
    images: [
      {
        url: 'https://yourportfolio.com/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-charcoal-dark text-soft-white">
      <Portfolio />
    </main>
  );
}