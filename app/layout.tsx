import './globals.css'

export const metadata = {
  title: 'Shivanthan',
  description:
    'Cybersecurity, AI Automation and Home Infrastructure',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
