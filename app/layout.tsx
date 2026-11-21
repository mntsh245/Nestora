import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { SoundProvider } from "@/components/sound/sound-provider";
import { PwaRegister } from "@/components/shared/pwa-register";

export const metadata: Metadata = {
  title: "NESTORA — Your Student World, Connected.",
  description: "Academics. Communities. Opportunities. Marketplace. All together. Mobile-first, college-verified platform for students.",
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F7FC" },
    { media: "(prefers-color-scheme: dark)", color: "#17152B" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col bg-background text-foreground font-sans">
        <ThemeProvider>
          <SoundProvider>
            <PwaRegister />
            {children}
          </SoundProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
