import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.cricbet99.in"),

  title: {
    default: "Cricbet99 - Online Cricket Betting Login",
    template: "%s | Cricbet99",
  },

  description:
    "Login to Cricbet99 for online cricket betting, instant withdrawals, 24/7 customer support, and secure gaming experience. Get your ready-made ID via WhatsApp.",

  keywords: [
    "Cricbet99",
    "Cricbet99 login",
    "online cricket betting",
    "cricket betting India",
    "betting app login",
    "instant withdrawal betting",
    "cricbet whatsapp id",
  ],

  authors: [{ name: "Cricbet99" }],
  creator: "Cricbet99",
  publisher: "Cricbet99",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.cricbet99.in",
    siteName: "Cricbet99",
    title: "Cricbet99 - Online Cricket Betting Login",
    description:
      "Secure login to Cricbet99. Get ready-made betting ID via WhatsApp. Instant withdrawals and 24/7 support.",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Cricbet99 Login",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Cricbet99 - Online Cricket Betting Login",
    description:
      "Login to Cricbet99 for secure online cricket betting, fast withdrawals, and 24/7 support.",
    images: ["/logo.png"],
    creator: "@cricbet99",
  },

  alternates: {
    canonical: "https://www.cricbet99.in",
  },

  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },

  category: "Sports Betting",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
