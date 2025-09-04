import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ 
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600'],
  display: 'swap'
});

export const metadata: Metadata = {
  title: 'Elena Ross Photography | Fine Art Wedding & Portrait Photographer',
  description: 'Award-winning fine art photographer specializing in weddings, portraits, and events. Based in Cape Town, capturing timeless moments with artistic vision and emotional depth.',
  keywords: 'photography, wedding photographer, portrait photographer, Cape Town photographer, South African photographer, fine art photography',
  authors: [{ name: 'Elena Ross' }],
  openGraph: {
    title: 'Elena Ross Photography',
    description: 'Fine Art Wedding & Portrait Photographer in Cape Town',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}