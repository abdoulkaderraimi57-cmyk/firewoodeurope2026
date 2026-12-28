import "./globals.css";

export const metadata = {
  title: "FIREWOOD EUROPE",
  description: "Achetez et vendez votre bois de chauffage en toute confiance.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
