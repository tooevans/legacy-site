import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import ResponsiveNav from "@/app/Home/Navbar/ResponsiveNav";
import Footer from "@/app/Home/Footer/Footer";

const inter = Inter({ subsets: ["latin"]});

const font = Poppins({
  weight: ["100", "300", "400", "500", "700", "900", "200", "600", "800"],
  subsets: ["latin"],
})
export const metadata: Metadata = {
  title: "Legacy App",
  description: "Where personalized medicare is key",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${font.className} antialiased`} 
      >
        
        {children}
        
      </body>
    </html>
  );
}
