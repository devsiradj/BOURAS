import type React from "react"
import Script from "next/script"
import "./globals.css"
import type { Metadata } from "next"
import { Inter, Playfair_Display, Amiri } from "next/font/google"
import { AdminProvider } from "./contexts/AdminContext"
import { DarkModeProvider } from "./contexts/DarkModeContext"

const inter = Inter({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const playfair = Playfair_Display({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
})

const amiri = Amiri({
  weight: ["400", "700"],
  subsets: ["arabic"],
  display: "swap",
  variable: "--font-amiri",
})

export const metadata: Metadata = {
  title: "ثانوية بوراس عبد الرحمان - تنمية التميز في التعليم",
  description:
    "ثانوية بوراس عبد الرحمان هي مؤسسة تعليمية رائدة في قسنطينة، الجزائر. نقدم تعليمًا عالي الجودة ونسعى لتنمية قادة المستقبل من خلال برامجنا الأكاديمية المتميزة ومرافقنا الحديثة.",
  keywords: "ثانوية بوراس عبد الرحمان, مدرسة ثانوية, تعليم, تميز أكاديمي, قسنطينة, الجزائر",
  openGraph: {
    title: "ثانوية بوراس عبد الرحمان - تنمية التميز في التعليم",
    description:
      "اكتشف عالمًا من الفرص التعليمية في ثانوية بوراس عبد الرحمان بقسنطينة. انضم إلينا لتشكيل مستقبلك وتحقيق طموحاتك.",
    url: "https://www.bouraasabdulrahman.edu.dz",
    siteName: "ثانوية بوراس عبد الرحمان",
    images: [
      {
        url: "https://www.bouraasabdulrahman.edu.dz/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ثانوية بوراس عبد الرحمان",
      },
    ],
    locale: "ar_DZ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ثانوية بوراس عبد الرحمان - تنمية التميز في التعليم",
    description:
      "اكتشف عالمًا من الفرص التعليمية في ثانوية بوراس عبد الرحمان بقسنطينة. انضم إلينا لتشكيل مستقبلك وتحقيق طموحاتك.",
    images: ["https://www.bouraasabdulrahman.edu.dz/og-image.jpg"],
  },
  alternates: {
    canonical: "https://www.bouraasabdulrahman.edu.dz",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl" className={`${inter.variable} ${playfair.variable} ${amiri.variable}`}>
      <head>
        <Script id="structured-data" type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              "name": "ثانوية بوراس عبد الرحمان",
              "alternateName": "Ahcen Bourfaa High School",
              "url": "https://www.ahsenborfaa.edu.dz",
              "logo": "https://www.ahsenborfaa.edu.dz/logo.png",
              "sameAs": [
                "https://www.facebook.com/AhcenBourfaaHighSchool",
                "https://twitter.com/AhcenBourfaaHS"
              ],
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "حامة بوزيان",
                "addressLocality": "قسنطينة",
                "addressRegion": "قسنطينة",
                "postalCode": "25003",
                "addressCountry": "DZ"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "36.4219774",
                "longitude": "6.5981296"
              },
              "telephone": "+213123456789",
              "email": "contact@ahsenborfaa.edu.dz"
            }
          `}
        </Script>
        <meta name="theme-color" content="#111827" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className={`${inter.variable} ${playfair.variable} ${amiri.variable} antialiased h-full no-horizontal-scroll`}>
        <AdminProvider>
          <DarkModeProvider>
            <div className="overflow-hidden">{children}</div>
          </DarkModeProvider>
        </AdminProvider>
      </body>
    </html>
  )
}
