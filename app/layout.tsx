import "@/globals.css"
import { Children, ReactNode } from "react"
import Sidebar from "@/components/layout/-sidebar"



export const metadata = {
  title: "Cosmic Shelf - Stories, stars, software and worlds",
  description: "An immersive multi-page website for Harsh Prajapati combining books, games, and software",
  keywords: ["books", "games", "software", "3D", "solar system", "cosmic", "fiction"],
  openGraph: {
    title: "Cosmic Shelf",
    description: "An immersive multi-page website for Harsh Prajapati combining books, games, and software",
    images: ["https://i.imgur.com/cosmic-shelf-preview.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cosmic Shelf",
    description: "An immersive multi-page website for Harsh Prajapati combining books, games, and software",
  },
}

export const canonicalBase = "/"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className="dark"
    >
      <body>
  <Sidebar />
  {children}
</body>
    </html>
  )
}