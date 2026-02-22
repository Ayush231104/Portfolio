import type { Metadata } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import { Header, Footer, ScrollProgress, PageFadeIn } from "@/components/layout";
import { ThemeProvider } from "@/components/theme";
import { CursorTrail } from "@/components/ui/CursorTrail";
import { siteConfig } from "@/lib/data/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | ${siteConfig.title}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.shortBio,
};

const themeScript = `
  (function() {
    var stored = localStorage.getItem('portfolio-theme');
    if (stored === 'light') {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
    } else {
      // Default to dark for new visitors, or if stored === 'dark'
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    }
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
      </head>
      <body suppressHydrationWarning className={`${inter.variable} flex min-h-screen flex-col font-sans antialiased`}>
        <ThemeProvider>
          <CursorTrail />
          <ScrollProgress />
          <Header />
          <main className="flex-1">
            <PageFadeIn>{children}</PageFadeIn>
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
