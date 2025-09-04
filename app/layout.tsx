import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Daniyal Hussain - Senior Full Stack Developer',
  description: 'Senior Full Stack Developer specializing in React, Node.js, and modern web technologies. Creating scalable applications that make a difference.',
  keywords: 'Full Stack Developer, React, Node.js, TypeScript, Web Development, Frontend, Backend',
  authors: [{ name: 'Daniyal Hussain' }],
  creator: 'Daniyal Hussain',
  openGraph: {
    title: 'Daniyal Hussain - Senior Full Stack Developer',
    description: 'Senior Full Stack Developer specializing in React, Node.js, and modern web technologies.',
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}