import "../styles.css";
import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";

function RootDocument() {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#102b25" />
        <meta name="description" content="Aprende idiomas y desarrolla nuevas capacidades con los recursos educativos gratuitos de Fundación VNE." />
        <title>VNE Educación | Aprender abre caminos</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <HeadContent />
      </head>
      <body><Outlet /><Scripts /></body>
    </html>
  );
}
export const Route = createRootRoute({ component: RootDocument });