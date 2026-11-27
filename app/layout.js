
import { Montserrat } from "next/font/google";
import "./globals.css";
import "./styles.scss";
import Toast from "./components/Toast";
import Providers from "./providers";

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
      <body className="font-sans antialiased">
        <Providers>
          {children}
        </Providers>

        <Toast />
      </body>
    </html>
  );
}
