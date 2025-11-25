import './globals.css'

export const metadata = {
  title: 'Smoke Vercel Website',
  description: 'A Vercel-deployable website',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
