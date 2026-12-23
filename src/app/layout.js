import { Anuphan, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const anuphan = Anuphan({
  variable: "--font-thai-fallback",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
});
const geistMono = Geist_Mono({
variable: "--font-geist-mono",
subsets: ["latin"],
});
export const metadata = {
  title: "Brew Corner",
  description: "ร้านกาแฟสมมติสำหรับฝึกทำเว็บ",
};
export default function RootLayout({ children }) {
  return (
    <html
      lang="th"
      className={`${anuphan.variable} ${geistMono.variable} h-full bg-[#F7F6F3] antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#F7F6F3] text-stone-900">
        <Navbar />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
      </body>
    </html>
  );
}