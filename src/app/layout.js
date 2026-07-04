import "./globals.css";
import { FournisseurRedux } from "@/store/provider";

export const metadata = {
  title: "N'Guessan Amsah David-Alexandre | Product Manager & Expert e-Commerce",
  description: "Spécialiste de la transformation digitale et du développement de produits innovants, avec une expertise en monétique et paiements électroniques.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <FournisseurRedux>
          {children}
        </FournisseurRedux>
      </body>
    </html>
  );
}

