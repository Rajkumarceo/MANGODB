import type { Metadata } from 'next'
import './globals.css'
import { AuthProvider } from '../context/AuthContext'

export const metadata: Metadata = {
  title: 'Titanobova Private Limited | Digital HQ',
  description: 'The immersive digital headquarters for Rajkumar - AI Engineer, UI/UX Designer, and Full-Stack Developer.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
