import type { Metadata } from "next"
import { Providers } from "./providers"
import "./globals.css"
import Footer from "@/components/Footer"

export const metadata: Metadata = {
  title: "Organization Levels",
  description: "A visual journey from particles to human life.",
  icons: {
    // Replace this placeholder with your final favicon in public/favicon.svg.
    icon: "/favicon.ico",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          
          {children}

          <Footer />
        </Providers>
      </body>
    </html>
  )
}
