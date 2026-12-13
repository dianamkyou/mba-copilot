import type { Metadata } from 'next';
import { Nunito } from 'next/font/google';
import './globals.css';
import SessionProvider from './components/SessionProvider';
import SkyBackground from './components/SkyBackground';

const nunito = Nunito({ subsets: ['latin'], variable: '--font-nunito' });

export const metadata: Metadata = {
  title: 'MBA Copilot',
  description: 'Your personal AI assistant for MBA coursework',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${nunito.variable} ${nunito.className} antialiased`}>
        <SkyBackground />
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
