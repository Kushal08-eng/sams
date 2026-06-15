export default function RefundPage() {
  return (
    <main className="py-5">
      <div className="container" style={{ maxWidth: "900px" }}>
        <h1 className="display-5 fw-bold mb-4">Refund Policy</h1>

        <div className="text-muted" style={{ lineHeight: 1.8 }}>
          <p>
            <strong>Last Updated:</strong> June 15, 2026
          </p>

          <h5 className="fw-bold text-dark mt-4 mb-3">1. Refund Eligibility</h5>
          <p>
            SAMS offers a 30-day money-back guarantee on all subscription plans. If you are not satisfied
            with our service within the first 30 days of your subscription, you are eligible for a full refund.
            Refunds must be requested within 30 days of the initial purchase date.
          </p>

          <h5 className="fw-bold text-dark mt-4 mb-3">2. How to Request a Refund</h5>
          <p>
            To request a refund, please contact our support team at support@sams.io with your account
            information and the reason for your refund request. Our team will review your request and
            process it within 5-7 business days.
          </p>

          <h5 className="fw-bold text-dark mt-4 mb-3">3. Refund Process</h5>
          <p>
            Once your refund request is approved, the refund will be issued to the original payment method
            used for the purchase. Please allow 5-10 business days for the refund to appear in your account,
            depending on your financial institution.
          </p>

          <h5 className="fw-bold text-dark mt-4 mb-3">4. Non-Refundable Items</h5>
          <p>
            The following are non-refundable:
          </p>
          <ul className="ms-4">
            <li>Services used beyond 30 days from the date of purchase</li>
            <li>Subscriptions renewed after the initial billing period</li>
            <li>Professional implementation or consulting services</li>
            <li>Custom integrations or development work</li>
          </ul>

          <h5 className="fw-bold text-dark mt-4 mb-3">5. Partial Refunds</h5>
          <p>
            If you have used the service for a portion of your subscription period, we may process a
            partial refund based on the pro-rata amount of unused service. Partial refunds are at the
            discretion of our support team.
          </p>

          <h5 className="fw-bold text-dark mt-4 mb-3">6. Cancellation of Subscription</h5>
          <p>
            You can cancel your subscription at any time from your account settings. Upon cancellation,
            you will retain access to the service until the end of your current billing period.
            No refund will be issued for pro-rated amounts unless within the 30-day refund window.
          </p>

          <h5 className="fw-bold text-dark mt-4 mb-3">7. Exceptional Circumstances</h5>
          <p>
            SAMS reserves the right to offer refunds outside of this policy for exceptional circumstances,
            such as service failures or technical issues that significantly impact your ability to use the platform.
            Requests for exceptional refunds should be directed to our support team.
          </p>

          <h5 className="fw-bold text-dark mt-4 mb-3">8. No Refund for Promotional Offers</h5>
          <p>
            Subscriptions purchased using promotional codes or discount offers are subject to the same refund policy.
            However, promotional discounts are non-refundable and cannot be reused.
          </p>

          <h5 className="fw-bold text-dark mt-4 mb-3">9. Contact Us</h5>
          <p>
            If you have any questions about our Refund Policy, please contact us at:
          </p>
          <p>
            Email: support@sams.io<br />
            Address: 123 Education Street, Tech City, TC 12345
          </p>
        </div>
      </div>
    </main>
  );
}
