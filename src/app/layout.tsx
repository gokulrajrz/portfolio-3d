import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { CaseStudyDrawer } from '@/components/ui/CaseStudyDrawer';
import { PROFILE } from '@/content/profile';
import { ThemeProvider } from '@/features/theme/ThemeProvider';
import { UniverseProvider } from '@/hooks/useUniverseState';
import '@/styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${PROFILE.name} — Engineering Universe`,
  description:
    'Immersive 3D engineering portfolio for Gokul Raj — Product Engineering Lead, Full-Stack Engineer, Systems Architecture, AI Engineering.',
  keywords: [
    'Gokul Raj',
    'Product Engineering Lead',
    'Full-Stack Engineer',
    'Systems Architecture',
    'AI Engineering',
    'SkillPassport',
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen antialiased selection:bg-[var(--accent-primary)] selection:text-slate-950">
        <ThemeProvider>
          <UniverseProvider>
            <SiteHeader />
            <div id="main-content">{children}</div>
            <CaseStudyDrawer />
          </UniverseProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
