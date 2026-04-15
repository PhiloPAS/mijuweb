import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://miju.app"),
  title: {
    default: "MiJU | Community Platform",
    template: "%s | MiJU"
  },
  description: "Join MiJU - A vibrant community platform connecting suppliers, VIP members, and guild contributors.",
  keywords: ["community", "suppliers", "VIP members", "guild", "contributors"],
  authors: [{ name: "MiJU Team" }],
  creator: "MiJU",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://miju.app",
    siteName: "MiJU",
    title: "MiJU | Community Platform",
    description: "Join MiJU and be part of our amazing community.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "MiJU",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MiJU - Community Platform",
    description: "Join MiJU and be part of our amazing community",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'MiJU',
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#6366f1" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="SpillDong" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        {/* Prevent theme flash by setting dark class before hydration */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');var d=matchMedia('(prefers-color-scheme: dark)').matches;var v=t||(d?'dark':'light');if(v==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();",
          }}
        />
      </head>
      <body className={`${plusJakarta.variable} antialiased`}>
        <ThemeProvider>
          {children}
          <Toaster
            position="top-center"
            toastOptions={{
              // Tailwind classes use theme tokens; they switch with html.dark
              className:
                "bg-background text-foreground border border-border shadow-lg rounded-lg font-sans text-sm backdrop-blur-sm",
              duration: 2400,
              // Inline styles as a fallback to ensure correct colors
              style: {
                background: "var(--background)",
                color: "var(--foreground)",
                borderColor: "var(--border)",
              },
              iconTheme: {
                primary: "var(--color-brand-600)",
                secondary: "var(--background)",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
