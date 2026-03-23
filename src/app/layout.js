import './globals.css'

export const metadata = {
  title: 'What Should We Eat?',
  description: 'Interactive 3D food decider using Next.js and React Three Fiber',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
