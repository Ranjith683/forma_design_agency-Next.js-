import { Playfair_Display, DM_Sans } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata = {
  title: 'Forma Studio — Design Agency',
  description:
    'Forma Studio crafts bold, intentional digital experiences. UI/UX Design, Web Development, Branding & Digital Marketing.',
  keywords: ['design agency', 'UI/UX', 'web development', 'branding', 'digital marketing'],
  openGraph: {
    title: 'Forma Studio — Design Agency',
    description: 'Bold, intentional digital experiences.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${playfair.variable} ${dmSans.variable} font-body bg-cream dark:bg-ink text-ink dark:text-cream transition-colors duration-300`}>
        {children}
      </body>
    </html>
  )
}
