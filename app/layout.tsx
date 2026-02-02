import type { Metadata } from "next";
import { Geist, Geist_Mono, Manrope } from "next/font/google"; // ← dùng next/font/google
import "./globals.css"; // hoặc globals.css 

// Cấu hình Geist Sans (chữ thường)
const geistSans = Geist({
  variable: "--font-geist-sans",     // CSS variable để dùng với Tailwind
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"], // hoặc chỉ lấy cái cần
  display: "swap",                    // tránh FOIT/FOUT
});

// Cấu hình Geist Mono (chữ monospace, code, terminal...)
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],      // thường chỉ cần vài weight cho mono
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TTChat",
  description: "Ứng dụng Chat Riêng Tư",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // app/layout.tsx
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${manrope.variable} dark`}>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>
      </head>
      <body className="antialiased font-sans bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}