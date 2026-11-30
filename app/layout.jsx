import './globals.css';
import { Poppins, Cairo } from 'next/font/google';
import { LanguageProvider } from '@/components/LanguageProvider';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-arabic',
  display: 'swap',
});

export const metadata = {
  title: 'PARROT — Good English | English Courses Academy',
  description:
    'Learn English with confidence at PARROT. 11 specialized programs, certified instructors, exam prep, career English, kids and more.',
  keywords: ['English courses', 'IELTS', 'TOEFL', 'Business English', 'PARROT', 'تعلم الإنجليزية', 'كورسات انجليش'],
  openGraph: {
    title: 'PARROT — Good English',
    description: 'Speak English with confidence. 11 specialized English programs.',
    type: 'website',
  },
};

export const viewport = {
  themeColor: '#E2231A',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={`${poppins.variable} ${cairo.variable}`}>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
