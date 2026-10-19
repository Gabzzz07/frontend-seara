import { Montserrat } from "next/font/google";
import "./globals.css";
import "./styles.scss";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata = {
  title: "Catskillet | Te leva pro VIP",
  description: "Compre produtos participantes e concorra!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={montserrat.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}