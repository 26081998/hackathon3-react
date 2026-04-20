import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Zero-Touch Customer Issue Resolution Agent",
  description:
    "A hackathon prototype that diagnoses SIP, payment, and mandate complaints and drafts customer-ready resolutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <nav className="border-b border-slate-200 bg-white shadow-sm">
          <div className="mx-auto max-w-7xl px-6 py-3 sm:px-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-8">
                <a href="/" className="text-lg font-bold text-slate-900 hover:text-slate-700">
                  Dashboard
                </a>
                <div className="flex gap-6">
                  <a href="/" className="text-sm font-medium text-slate-700 hover:text-slate-900">
                    Workbench
                  </a>
                  <a href="/messages" className="text-sm font-medium text-slate-700 hover:text-slate-900">
                    Messages
                  </a>
                </div>
              </div>
            </div>
          </div>
        </nav>
        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}
