import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  metadataBase: new URL("https://nahmachine.vercel.app"),
  title: "NahMachine | Elegantly Say No",
  description: "Find the perfect reason to say no, beautifully presented.",
  openGraph: {
    title: "NahMachine | Elegantly Say No",
    description: "Find the perfect reason to say no, beautifully presented.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "NahMachine",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NahMachine | Elegantly Say No",
    description: "Find the perfect reason to say no, beautifully presented.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}