import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Planning Application Dashboard',
  description: 'View and analyze planning applications and public feedback',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <header className="bg-primary-700 text-white shadow-lg">
          <div className="container mx-auto px-4 py-6">
            <h1 className="text-3xl font-bold">Planning Application Dashboard</h1>
            <p className="text-primary-100 mt-2">Public feedback and sentiment analysis</p>
          </div>
        </header>
        <main className="min-h-screen bg-gray-50">
          {children}
        </main>
        <footer className="bg-gray-800 text-white py-6 mt-12">
          <div className="container mx-auto px-4 text-center">
            <p className="text-gray-400">Planning Application Feedback Dashboard - 2024</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
