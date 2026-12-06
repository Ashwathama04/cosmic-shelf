import Link from "next/link"

export default function TermsPage() {
  return (
    <section className="py-24" aria-labelledby="terms-page">
      <div className="max-w-7xl mx-auto">
        <h2 id="terms-page" className="text-4xl font-bold text-[var(--cosmic-foreground)] mb-8">
          Terms of Service
        </h2>

        <div className="text-lg text-[var(--cosmic-muted)] leading-relaxed">
          <p>Last updated: December 5, 2026</p>

          <h3 className="text-2xl font-bold text-[var(--cosmic-gold)] mb-6">Acceptance of Terms</h3>

          <p>
            By accessing and using the Cosmic Shelf website (the "Service"), you agree to be bound by these Terms of Service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws. If you disagree with any part of these terms, you may not access this website.
          </p>

          <h3 className="text-2xl font-bold text-[var(--cosmic-gold)] mb-6">Use License</h3>

          <ol className="list-decimal pl-5 mb-4">
            <li>
              Permission is granted to temporarily download one copy of the materials (information or software) on Cosmic Shelf's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </li>
          </ol>
          <ul className="list-disc pl-5 mb-4">
            <li>modify or copy the materials;</li>
            <li>use the materials for any commercial purpose, or for any public display (commercial or non-commercial);</li>
            <li>attempt to reverse engineer any software contained on Cosmic Shelf's website;</li>
            <li>remove any copyright or other proprietary notations from the materials; or</li>
            <li>transfer the materials to another person or "mirror" the materials on any other server.</li>
          </ul>

          <h3 className="text-2xl font-bold text-[var(--cosmic-gold)] mb-6">Disclaimer</h3>

          <p>
            The materials on Cosmic Shelf's website are provided on an "as is" basis. Cosmic Shelf makes no warranties, expressed or implied, nor does it make any representations concerning the accuracy or likely results of the use of the materials on its website nor regarding any other materials which may be related to such.
          </p>

          <h3 className="text-2xl font-bold text-[var(--cosmic-gold)] mb-6">Limitation of Liability</h3>

          <p>
            In no event shall Cosmic Shelf or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Cosmic Shelf's website, even if Cosmic Shelf or a Cosmic Shelf authorized representative has been orally or writtenly informed of the possibility of such damages. Because some jurisdictions prohibit limitation of liability for consequential or incidental damages, the above limitation may not apply to you.
          </p>

          <h3 className="text-2xl font-bold text-[var(--cosmic-gold)] mb-6">Modifications</h3>

          <p>
            Cosmic Shelf may revise these terms of service at any time without notice. By using this website, you agree to be bound by the current version of these Terms of Service.
          </p>

          <h3 className="text-2xl font-bold text-[var(--cosmic-gold)] mb-6">Governing Law</h3>

          <p>
            These terms and conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.
          </p>

          <h3 className="text-2xl font-bold text-[var(--cosmic-gold)] mb-6">Contact Us</h3>

          <p>
            If you have any questions about these Terms of Service, you can contact us:
          </p>
          <ul className="list-disc pl-5">
            <li>
              <strong>Email:</strong> harshprajapati20022005@gmail.com
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}