export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          API Monitoring
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-5">
          Never Lose a Webhook Again
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Automatically retry failed webhook deliveries with intelligent exponential backoff. Monitor endpoints, track every attempt, and keep your integrations running.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $14/mo
        </a>
        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <div className="text-2xl font-bold text-[#58a6ff]">99.9%</div>
            <div className="text-sm text-[#8b949e] mt-1">Delivery Rate</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <div className="text-2xl font-bold text-[#58a6ff]">10x</div>
            <div className="text-sm text-[#8b949e] mt-1">Retry Attempts</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <div className="text-2xl font-bold text-[#58a6ff]">&lt;1s</div>
            <div className="text-sm text-[#8b949e] mt-1">Failure Detection</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-xl p-8 text-center">
          <div className="text-4xl font-bold text-white mb-1">$14<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <div className="text-[#8b949e] mb-6">Everything you need</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited webhook endpoints',
              'Exponential backoff retries',
              'Real-time failure alerts',
              'Delivery analytics dashboard',
              'Configurable retry policies',
              'Email & Slack notifications',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff] font-bold">&#10003;</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does the retry logic work?',
              a: 'We use exponential backoff — each retry waits progressively longer (1s, 2s, 4s, 8s…) up to 10 attempts, preventing thundering herd issues while maximizing delivery success.',
            },
            {
              q: 'Which webhook providers are supported?',
              a: 'Any HTTP/HTTPS endpoint works — Stripe, GitHub, Shopify, Twilio, or your own custom webhooks. If it sends a POST request, we can monitor and retry it.',
            },
            {
              q: 'What happens if a webhook keeps failing?',
              a: 'After all retry attempts are exhausted, you receive an alert via email or Slack with full payload details so you can investigate and manually replay the event.',
            },
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e]">{a}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
