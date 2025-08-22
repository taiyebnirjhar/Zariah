import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "MnT Technologies, INC - Database, Cloud Migration & Cybersecurity Services",
  description:
    "Professional database services, cloud migration, cybersecurity, and system administration support for enterprises.",
  icons: {
    icon: "/favicon.ico", // main favicon
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "MnT Technologies, INC",
    description:
      "Professional database services, cloud migration, cybersecurity, and system administration support for enterprises.",
    url: "https://www.mnttechnologies.com",
    siteName: "MnT Technologies, INC",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "MnT Technologies, INC",
    description:
      "Professional database, cloud migration & cybersecurity services.",
    site: "https://github.com/taiyebnirjhar", // your GitHub profile instead of @creator
  },
};

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
