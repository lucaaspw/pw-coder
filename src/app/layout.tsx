import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import Analytics from "@/components/Analytics";
import { site } from "@/data/site";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
  display: "swap",
});

const title = `${site.name} | ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
  openGraph: {
    title,
    description: site.description,
    siteName: site.name,
    locale: "pt_BR",
    type: "website",
    images: "/opengraph-image.png",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#08090f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={schibsted.variable}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
