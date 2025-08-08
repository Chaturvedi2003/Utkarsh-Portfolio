import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Utkarsh Chaturvedi - Full Stack Developer',
  description: 'Computer Science Engineering graduate passionate about building efficient, scalable & user-centric web solutions. Specializing in React.js, Next.js, and full-stack development.',
  keywords: 'Utkarsh Chaturvedi, Full Stack Developer, React.js, Next.js, Web Development, UI/UX Design, Computer Science',
  authors: [{ name: 'Utkarsh Chaturvedi' }],
  viewport: 'width=device-width, initial-scale=1',
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
