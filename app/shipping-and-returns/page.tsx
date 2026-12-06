import Link from "next/link"

export default function ShippingAndReturnsPage() {
  return (
    <section className="py-24" aria-labelledby="shipping-and-returns-page">
      <div className="max-w-7xl mx-auto">
        <h2 id="shipping-and-returns-page" className="text-4xl font-bold text-[var(--cosmic-foreground)] mb-8">
          Shipping & Returns
        </h2>

        <div className="text-lg text-[var(--cosmic-muted)] leading-relaxed">
          <p>Last updated: December 5, 2026</p>

          <h3 className="text-2xl font-bold text-[var(--cosmic-gold)] mb-6">Shipping Information</h3>

          <p>
            We offer shipping to addresses within India. Shipping times and costs vary based on your location and the items in your order.
          </p>

          <h4 className="text-xl font-medium text-[var(--cosmic-gold)] mb-4">Shipping Methods</h4>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <p className="font-medium text-[var(--cosmic-foreground)]">Standard Shipping</p>
              <p className="text-[var(--cosmic-muted)]">
                5-7 business days
              </p>
              <p className="text-[var(--cosmic-gold)] font-medium">₹50</p>
            </div>
            <div>
              <p className="font-medium text-[var(--cosmic-foreground)]">Express Shipping</p>
              <p className="text-[var(--cosmic-muted)]">
                2-3 business days
              </p>
              <p className="text-[var(--cosmic-gold)] font-medium">₹100</p>
            </div>
          </div>

          <h4 className="text-xl font-medium text-[var(--cosmic-gold)] mb-4">Shipping Costs</h4>

          <p>
            Shipping costs are calculated based on the total weight of your order and your delivery location. Orders above ₹2,000 qualify for free standard shipping within India.
          </p>

          <h4 className="text-xl font-medium text-[var(--cosmic-gold)] mb-4">Delivery Address</h4>

          <p>
            Please ensure your delivery address is complete and accurate, including:
          </p>
          <ul className="list-disc pl-5 mb-4">
            <li>Full name of recipient</li>
            <li>Phone number for the delivery partner</li>
            <li>Complete street address</li>
            <li>City, State, and Postal Code</li>
            <li>Landmark or apartment number (if applicable)</li>
          </ul>

          <h3 className="text-2xl font-bold text-[var(--cosmic-gold)] mb-6">Returns & Exchanges</h3>

          <p>
            We want you to be completely satisfied with your purchase. If for any reason you're not happy with your order, please review our return policy below.
          </p>

          <h4 className="text-xl font-medium text-[var(--cosmic-gold)] mb-4">Eligible Returns</h4>

          <p>
            Items may be returned within 7 days of delivery if:
          </p>
          <ul className="list-disc pl-5 mb-4">
            <li>The item is in its original, unopened packaging</li>
            <li>The item is unused and in the same condition as when you received it</li>
            <li>The item has all original tags and packaging</li>
          </ul>

          <h4 className="text-xl font-medium text-[var(--cosmic-gold)] mb-4">Non-Returnable Items</h4>

          <p>
            The following items cannot be returned:
          </p>
          <ul className="list-disc pl-5 mb-4">
            <li>e-books and digital downloads</li>
            <li>Custom or personalized items</li>
            <li>Gift cards</li>
          </ul>

          <h4 className="text-xl font-medium text-[var(--cosmic-gold)] mb-4">Initiating a Return</h4>

          <p>
            To initiate a return, please contact us at harshprajapati20022005@gmail.com with your order number and the reason for return. We'll provide you with a return authorization and prepaid shipping label.
          </p>

          <h4 className="text-xl font-medium text-[var(--cosmic-gold)] mb-4">Refunds</h4>

          <p>
            Once we receive and inspect your returned item, we'll process your refund. The refund will be issued to your original payment method within 5-7 business days. Please note that shipping charges are non-refundable.
          </p>

          <h3 className="text-2xl font-bold text-[var(--cosmic-gold)] mb-6">Contact</h3>

          <p>
            For any questions about shipping or returns, please email us at:
          </p>
          <p className="mt-2">
            <a href="mailto:harshprajapati20022005@gmail.com" className="text-[var(--cosmic-gold)] hover:text-[var(--cosmic-amber)] transition-colors">
              harshprajapati20022005@gmail.com
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}