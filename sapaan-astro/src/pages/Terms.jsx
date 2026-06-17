import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function Terms() {
  return (
    <div className="min-h-screen bg-background text-ink">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <Link to="/" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-primary-dark hover:text-primary transition mb-10">
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight mb-3">Terms of Service</h1>
        <p className="text-muted mb-10">Sapaan Astro Solutions</p>

        <div className="space-y-8 text-[15px] leading-relaxed text-ink/80">
          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-2">Nature of our services</h2>
            <p>We provide scientific and energy-based consultations: aura scanning, Vedic astrology analysis, energy Vastu, remedial rituals, and related guidance. Our work is intended to support your wellbeing and decision-making and is not a substitute for medical, legal, or financial advice.</p>
          </section>
          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-2">Bookings &amp; consultations</h2>
            <p>Consultations may be conducted in person or remotely. Scheduling, scope, and any fees are confirmed directly with you before work begins.</p>
          </section>
          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-2">Client responsibilities</h2>
            <p>You agree to provide accurate information (such as birth details or photographs) needed to deliver an accurate analysis. Results depend on the quality of the information you provide.</p>
          </section>
          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-2">Contact</h2>
            <p>Questions about these terms? Reach us at <span className="font-mono">sapaann.broker@gmail.com</span> or <span className="font-mono">+91 91673 00555</span>.</p>
          </section>
          <p className="text-muted text-sm pt-6 border-t border-divider">This is a placeholder document. Replace with your finalized terms before going live.</p>
        </div>
      </div>
    </div>
  )
}
