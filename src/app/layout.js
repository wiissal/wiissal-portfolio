import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

import { Orbitron, Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Navbar from '../components/Navbar' ; 
import { HireProvider } from '../components/HireProvider'
import Starfield from '../components/Starfield';
import Footer from '../components/Footer'
import CursorTrail from '../components/CursorTrail'
import Maintenance from '../components/Maintenance';
// headings: wide, spaced, "space" look
const orbitron = Orbitron({
  subsets: ['latin'],
  weight: ['500', '700', '900'],
  variable: '--font-orbitron',
})

// body text: clean and modern
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

// small labels like MISSION_LOG
const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
})
export const metadata = {
  metadataBase: new URL('https://wiissal-portfolio.vercel.app'),
  title: {
    default: 'Wissal Ouboujemaa | Full-stack & Mobile Developer',
    template: '%s | Wissal Ouboujemaa',
  },
  description:
    'Full-stack & mobile developer building fast, accessible web and mobile apps with React, React Native, Next.js and Node.js.',
  openGraph: {
    type: 'website',
    siteName: 'Wissal Ouboujemaa',
    locale: 'en_US',
    url: '/',
  },
  twitter: { card: 'summary_large_image' },
}
    const isMaintenance = process.env.MAINTENANCE_MODE === 'false'
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={` ${orbitron.variable} ${spaceGrotesk.variable} ${jetbrains.variable}`}
    >
    <body>
      {isMaintenance ? (
          <Maintenance />
        ) : (
   <HireProvider>
    <Starfield />
    <Navbar />
    {children}                                                       
    <Footer />
    <CursorTrail />
    </HireProvider>
        )}
        <Analytics />
        <SpeedInsights />
    </body>
   </html>
  )
}