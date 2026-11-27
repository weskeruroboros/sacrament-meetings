import { Suspense } from "react";
import type { Metadata } from "next";
import { auth } from "@/auth";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Sacrament Meeting Planner",
    template: "%s | Sacrament Meeting Planner",
  },
  description: "Plan and manage weekly sacrament meeting agendas, speakers, and hymns.",
  openGraph: {
    title: "Sacrament Meeting Planner",
    description: "Plan and manage weekly sacrament meeting agendas, speakers, and hymns.",
    type: "website",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Sacrament Meeting Planner",
      },
    ],
  },
};

async function AuthHeader() {
  const session = await auth();
  return <Header isSignedIn={Boolean(session?.user)} />;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Suspense fallback={<Header isSignedIn={false} />}>
          <AuthHeader />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
