import { Cinzel, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-serif",
  subsets: ["latin"],
});

export const metadata = {
  title: "İremFal - %100 gercek kahve fali -ahmet",
  description: "Kahve fincanınızın fotoğraflarını yükleyin, yapay zeka destekli kahve falcısı Ahmet Abi en derin sırları çözsün ve sorularınızı yanıtlasın.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="tr"
      className={`${plusJakartaSans.variable} ${cinzel.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
