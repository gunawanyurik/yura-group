import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "YURA Business Ecosystem | Sinergi Teknologi & Kuliner Jember",
  description: "Holding company profesional yang menaungi Yuranet, Risol Mayo Bijul, dan Dapur Buna. Membangun masa depan melalui inovasi dan tradisi.",
  keywords: ["Yura Group", "Yuranet Jember", "Risol Mayo Bijul", "Bisnis Keluarga Jember", "IT Support Jember"],
  icons: {
    icon: "/logo-yura.png",
    shortcut: "/logo-yura.png",
    apple: "/logo-yura.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body className={`${inter.className} font-sans`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
          <FloatingWhatsApp />
        </ThemeProvider>
      </body>
    </html>
  );
}
