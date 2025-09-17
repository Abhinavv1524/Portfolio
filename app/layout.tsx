import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
})

export const metadata: Metadata = {
  title: "Abhinav Choudhary - Data Analyst & Developer Portfolio",
  description:
    "Portfolio of Abhinav Choudhary, an aspiring Data Analyst and MCA student specializing in Python, Machine Learning, and Data Visualization. Explore projects, skills, and achievements.",
  keywords: "Abhinav Choudhary, Data Analyst, Python Developer, Machine Learning, Data Science, MCA Student, Portfolio",
  authors: [{ name: "Abhinav Choudhary" }],
  openGraph: {
    title: "Abhinav Choudhary - Data Analyst & Developer Portfolio",
    description:
      "Aspiring Data Analyst | MCA Student | Developer passionate about transforming data into actionable insights",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
