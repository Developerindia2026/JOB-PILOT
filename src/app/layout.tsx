import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const THEME_STORAGE_KEY = 'jobpilot-theme';
const DEFAULT_THEME = 'light';

/* Runs inline in <head> before first paint so the page never flashes the wrong theme. */
const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t="${DEFAULT_THEME}"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

// Single geometric sans that matches the logo's wordmark
const jakarta = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
});

// Absolute base for Open Graph / Twitter image URLs. Vercel sets VERCEL_PROJECT_PRODUCTION_URL.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'JobPilot — Your AI-Powered Career Copilot',
    template: '%s · JobPilot',
  },
  description:
    'JobPilot is an AI-powered job search platform. Discover jobs from LinkedIn, Naukri, Indeed and more, see how well you match, generate application emails and track every application in one place.',
  keywords: [
    'AI job search',
    'job search platform India',
    'resume job matching',
    'application tracker',
    'AI cover letter generator',
    'job application email',
    'career copilot',
  ],
  applicationName: 'JobPilot',
  openGraph: {
    type: 'website',
    siteName: 'JobPilot',
    title: 'JobPilot — Your AI-Powered Career Copilot',
    description:
      'Discover relevant jobs, understand your match, apply smarter and track your whole job search in one place.',
    images: [{ url: '/logo.png', width: 2172, height: 724, alt: 'JobPilot logo' }],
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/logo-mark.png' },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // data-theme is corrected by the inline script before first paint, hence suppressHydrationWarning
    <html
      lang="en"
      data-theme={DEFAULT_THEME}
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}
