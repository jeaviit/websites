import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background text-ink">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <Link to="/" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-primary-dark hover:text-primary transition mb-10">
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight mb-3">Privacy Policy</h1>
        <p className="text-muted mb-10">Sapaan Astro Solutions</p>

        <div className="space-y-8 text-[15px] leading-relaxed text-ink/80">
          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-2">Information we collect</h2>
            <p>When you contact us or request a consultation, we may collect your name, email, phone number, city, your message, and any photographs you submit for remote aura scanning. We only collect what you choose to share with us.</p>
          </section>
          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-2">How we use it</h2>
            <p>Your information is used solely to respond to your enquiry, deliver the service you requested, and follow up about that work. We do not sell or share your data with third-party marketers.</p>
          </section>
          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-2">Photographs &amp; remote scanning</h2>
            <p>Photos provided for aura/biofield scanning are used only for that analysis and stored securely. You may request their deletion at any time.</p>
          </section>
          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-2">Contact</h2>
            <p>For any privacy questions, reach us at <span className="font-mono">sapaann.broker@gmail.com</span> or <span className="font-mono">+91 91673 00555</span>.</p>
          </section>
          <p className="text-muted text-sm pt-6 border-t border-divider">This is a placeholder policy. Replace with your finalized legal text before going live.</p>
        </div>
      </div>
    </div>
  )
}
