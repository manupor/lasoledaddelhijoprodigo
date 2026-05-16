import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "La soledad del hijo pródigo | Lic Manuel Portuguez B.",
  description:
    "Un viaje hacia la restauración del alma y el regreso al Padre. Libro de reflexión espiritual por Lic Manuel Portuguez B.",
  keywords: [
    "hijo pródigo",
    "restauración espiritual",
    "soledad del alma",
    "libro cristiano",
    "Manuel Portuguez",
    "redención",
    "esperanza",
    "identidad espiritual",
  ],
  authors: [{ name: "Lic Manuel Portuguez B." }],
  openGraph: {
    title: "La soledad del hijo pródigo",
    description:
      "Un viaje hacia la restauración del alma y el regreso al Padre.",
    type: "book",
    locale: "es_ES",
    siteName: "La soledad del hijo pródigo",
  },
  twitter: {
    card: "summary_large_image",
    title: "La soledad del hijo pródigo | Lic Manuel Portuguez B.",
    description:
      "Un viaje hacia la restauración del alma y el regreso al Padre.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
