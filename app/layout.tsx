import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Webhook Failure Recovery System',
  description: 'Automatically retry failed webhook deliveries with intelligent exponential backoff. Monitor endpoints, track delivery attempts, and never miss a webhook again.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2f010e06-d5d5-43c2-aef6-178c44dafa0f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
