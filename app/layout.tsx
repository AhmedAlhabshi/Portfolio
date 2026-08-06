import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NavigationLifecycle from "@/components/NavigationLifecycle";
import { profile } from "@/data/profile";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  profile.social.website ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: `${profile.name} Portfolio`,
  title: {
    default: `${profile.name} \u2014 ${profile.title}`,
    template: `%s | ${profile.name}`,
  },
  description: profile.shortIntro,
  keywords: ["AI Engineer", "Software Developer", "Full-Stack Developer", "Automation", "Saudi Arabia"],
  authors: [{ name: profile.name }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: `${profile.name} Portfolio`,
    title: `${profile.name} \u2014 ${profile.title}`,
    description: profile.shortIntro,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} \u2014 ${profile.title}`,
    description: profile.shortIntro,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#efebe1",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="bg-paper">
      <body>
        <NavigationLifecycle />
        <Navbar name={profile.name} />
        <main>{children}</main>
        <Footer name={profile.name} social={profile.social} />
      </body>
    </html>
  );
}