import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Zariah – Zakat & Charity Made Simple",
  description:
    "Zariah helps you give zakat in phases with ease. A trusted way to manage charity, stay consistent, and make an impact.",
  icons: {
    icon: "/favicon.ico", // main favicon
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Zariah – Zakat & Charity Made Simple",
    description:
      "Give zakat in phases, manage your sadaqah, and create lasting impact with Zariah.",
    url: "https://www.zariah.app",
    siteName: "Zariah",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Zariah – Zakat & Charity Made Simple",
    description:
      "Zariah helps you give zakat in phases and manage your charity with trust and ease.",
    site: "https://github.com/taiyebnirjhar", // your GitHub or Twitter handle
    creator: "@zariah_app", // placeholder, update once you create official handle
  },
};

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
