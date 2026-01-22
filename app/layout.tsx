import type { Metadata } from "next";
import "./globals.css";
import { ReduxProvider } from "@/lib/store/provider"
import { Inter } from 'next/font/google'
export const metadata: Metadata = {
  title: "QEHBS",
  description: "Learn things using Quiz",
};
const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <head><link rel="icon" href="/logo.png" /></head>
      <body>
       <main className="min-h-screen">
        <ReduxProvider>{children}</ReduxProvider>
        
        </main> 
      </body>
    </html>
  );
}
