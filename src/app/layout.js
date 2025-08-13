import './globals.css'

export const metadata = {
  title: 'ToDo App',
  description: 'Simple ToDo list built with Next.js',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
