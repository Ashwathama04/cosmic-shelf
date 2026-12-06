import Link from "next/link"

export default function PrivacyPage() {
  return (
    <section className="py-24" aria-labelledby="privacy-page">
      <div className="max-w-7xl mx-auto">
        <h2 id="privacy-page" className="text-4xl font-bold text-[var(--cosmic-foreground)] mb-8">
          Privacy Policy
        </h2>

        <div className="text-lg text-[var(--cosmic-muted)] leading-relaxed">
          <p>Last updated: December 5, 2026</p>

          <h3 className="text-2xl font-bold text-[var(--cosmic-gold)] mb-6">Overview</h3>

          <p>
            At Cosmic Shelf, we respect your privacy and are committed to protecting it. This privacy policy explains how we collect, use, disclose, and safeguard your information when you use our website.
          </p>

          <h3 className="text-2xl font-bold text-[var(--cosmic-gold)] mb-6">Information We Collect</h3>

          <p>
            We may collect personal information that you voluntarily provide to us, such as:
          </p>
          <ul className="list-disc pl-5 mb-4">
            <li>Name and email address when you contact us through the contact form</li>
            <li>Phone number (optional) when provided</li>
            <li>Query type and subject information</li>
            <li>Budget range for software project inquiries</li>
            <li>Preference data for theme and motion settings stored in localStorage</li>
          </ul>

          <h3 className="text-2xl font-bold text-[var(--cosmic-gold)] mb-6">How We Use Your Information</h3>

          <p>
            We use the information we collect for the following purposes:
          </p>
          <ul className="list-disc pl-5 mb-4">
            <li>To respond to your inquiries and queries</li>
            <li>To process orders and provide customer support</li>
            <li>To improve our website and services</li>
            <li>To send administrative emails (order confirmations, newsletters, etc.)</li>
            <li>To monitor and analyze usage of our website</li>
          </ul>

          <h3 className="text-2xl font-bold text-[var(--cosmic-gold)] mb-6">Data Storage</h3>

          <p>
            — Cart data is stored in your browser's localStorage
            — Wishlist data is stored in your browser's localStorage
            — Theme preferences are stored in your browser's localStorage
            — Motion preference (reduced motion) is detected via media query
          </p>

          <h3 className="text-2xl font-bold text-[var(--cosmic-gold)] mb-6">Cookies</h3>

          <p>
            We use cookies and similar tracking technologies to track the activity on our Service and store certain information. Cookies are files with a small amount of data which may include an anonymous unique identifier. They are sent to your browser from the website that you visit and can be used by that website to recognize your computer.
          </p>

          <h3 className="text-2xl font-bold text-[var(--cosmic-gold)] mb-6">Links to Other Sites</h3>

          <p>
            Our Service may contain links to other sites that are not operated by us. If you click on a third party link, you will be directed to that third party's site. We strongly advise you to review the privacy policy of every site you visit.
          </p>

          <h3 className="text-2xl font-bold text-[var(--cosmic-gold)] mb-6">Security</h3>

          <p>
            We value your trust in providing us your information, thus we are trying to use commercially acceptable means of protecting it. But remember that no method of transmission over the internet, or method of electronic storage is 100% secure and reliable, and we cannot guarantee its absolute security.
          </p>

          <h3 className="text-2xl font-bold text-[var(--cosmic-gold)] mb-6">Changes to this Privacy Policy</h3>

          <p>
            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
          </p>

          <h3 className="text-2xl font-bold text-[var(--cosmic-gold)] mb-6">Contact Us</h3>

          <p>
            If you have any questions about this Privacy Policy, you can contact us:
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