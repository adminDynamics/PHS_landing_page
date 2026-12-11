import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { SITIO } from "@/lib/sitio"
import { services } from "@/lib/servicios"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL(SITIO.url),
  title: SITIO.titulo,
  description: SITIO.descripcion,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "/",
    siteName: SITIO.nombre,
    title: SITIO.titulo,
    description: SITIO.descripcion,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Prevención HS - Higiene y Seguridad laboral" }],
  },
  twitter: { card: "summary_large_image", title: SITIO.titulo, description: SITIO.descripcion, images: ["/images/og.jpg"] },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
}

// Datos estructurados (schema.org) para que Google entienda qué es la empresa, qué hace y cómo contactarla
const datosEstructurados = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITIO.url}/#empresa`,
  name: SITIO.nombre,
  alternateName: [SITIO.nombreCorto, "PHS - Prevención Higiene y Seguridad"],
  description: SITIO.descripcion,
  url: SITIO.url,
  logo: `${SITIO.url}/images/logo_phs.png`,
  image: `${SITIO.url}/images/og.jpg`,
  telephone: SITIO.telefono,
  email: SITIO.email,
  foundingDate: SITIO.fundacion,
  founder: { "@type": "Person", name: SITIO.responsable },
  address: { "@type": "PostalAddress", addressLocality: "Buenos Aires", addressCountry: "AR" },
  areaServed: { "@type": "Country", name: "Argentina" },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios de Higiene y Seguridad",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: `${s.description}: ${s.content.items.join("; ")}` },
    })),
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados) }} />
        {children}
      </body>
    </html>
  )
}
