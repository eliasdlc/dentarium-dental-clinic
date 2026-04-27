import type { Metadata } from 'next';
import { Poppins, Open_Sans, Fraunces } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--d-font-heading',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const openSans = Open_Sans({
  subsets: ['latin'],
  variable: '--d-font-body',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--d-font-display',
  weight: ['400', '500'],
  style: ['italic', 'normal'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Dentarium · Clínica Dental en Santiago, RD',
  description:
    'Clínica dental en Santiago de los Caballeros. Atención experta y profundamente humana. Agenda tu cita en minutos.',
  keywords: [
    'dentista santiago',
    'clínica dental santiago',
    'ortodoncia santiago',
    'implantes dentales rd',
    'odontopediatría santiago',
    'dentarium',
  ],
  openGraph: {
    title: 'Dentarium · Clínica Dental en Santiago, RD',
    description:
      'Atención experta y profundamente humana. Agenda tu cita en minutos.',
    type: 'website',
    locale: 'es_DO',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${poppins.variable} ${openSans.variable} ${fraunces.variable}`}
    >
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
