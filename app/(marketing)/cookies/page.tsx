export default function CookiesPage() {
  return (
    <main className="py-5">
      <div className="container" style={{ maxWidth: "900px" }}>
        <h1 className="display-5 fw-bold mb-4">Cookie Policy</h1>

        <div className="text-muted" style={{ lineHeight: 1.8 }}>
          <p>
            <strong>Last Updated:</strong> June 15, 2026
          </p>

          <h5 className="fw-bold text-dark mt-4 mb-3">1. What Are Cookies?</h5>
          <p>
            Cookies are small text files that are placed on your device when you visit a website.
            They help websites recognize your device and store information about your preferences and browsing behavior.
            SAMS uses cookies to enhance your user experience and improve our services.
          </p>

          <h5 className="fw-bold text-dark mt-4 mb-3">2. Types of Cookies We Use</h5>

          <p className="fw-bold">
            Essential Cookies
          </p>
          <p>
            These cookies are necessary for the proper functioning of our website. They enable basic features
            such as login authentication and session management. Without these cookies, the website may not work properly.
          </p>

          <p className="fw-bold">
            Performance Cookies
          </p>
          <p>
            These cookies collect information about how you interact with our website, such as pages visited
            and actions taken. This helps us understand user behavior and optimize website performance.
          </p>

          <p className="fw-bold">
            Preference Cookies
          </p>
          <p>
            These cookies remember your preferences, such as language selection and theme preferences,
            so you do not have to reset them each time you visit.
          </p>

          <p className="fw-bold">
            Marketing Cookies
          </p>
          <p>
            These cookies may be set by third-party services to track your browsing across websites
            and deliver personalized advertisements based on your interests.
          </p>

          <h5 className="fw-bold text-dark mt-4 mb-3">3. Third-Party Cookies</h5>
          <p>
            SAMS may allow third-party service providers such as Google Analytics, payment processors,
            and advertising networks to set cookies on our website. These third parties have their own privacy policies
            and cookie practices. We encourage you to review their policies.
          </p>

          <h5 className="fw-bold text-dark mt-4 mb-3">4. How to Control Cookies</h5>
          <p>
            You can control or delete cookies through your browser settings. Most browsers allow you to:
          </p>
          <ul className="ms-4">
            <li>View what cookies have been set</li>
            <li>Delete existing cookies</li>
            <li>Block specific types of cookies from being set in the future</li>
          </ul>
          <p>
            Please note that disabling cookies may affect the functionality of our website and your user experience.
          </p>

          <h5 className="fw-bold text-dark mt-4 mb-3">5. Tracking and Analytics</h5>
          <p>
            SAMS uses Google Analytics and similar tools to understand how users interact with our website.
            This information is used to improve content, user experience, and marketing efforts.
            You can opt out of Google Analytics tracking by installing the Google Analytics Opt-Out Browser Add-on.
          </p>

          <h5 className="fw-bold text-dark mt-4 mb-3">6. Data Retention</h5>
          <p>
            Cookies are typically retained on your device until they expire or you manually delete them.
            The retention period varies depending on the type of cookie, ranging from session cookies
            (deleted when you close your browser) to persistent cookies (retained for months or years).
          </p>

          <h5 className="fw-bold text-dark mt-4 mb-3">7. GDPR Compliance</h5>
          <p>
            For users in the European Union, SAMS complies with GDPR regulations regarding cookie consent.
            We obtain your explicit consent before setting non-essential cookies.
          </p>

          <h5 className="fw-bold text-dark mt-4 mb-3">8. Changes to This Policy</h5>
          <p>
            SAMS may update this Cookie Policy from time to time to reflect changes in our cookie practices
            or applicable laws. We will notify you of significant changes by posting the updated policy on our website.
          </p>

          <h5 className="fw-bold text-dark mt-4 mb-3">9. Contact Us</h5>
          <p>
            If you have any questions about our Cookie Policy, please contact us at:
          </p>
          <p>
            Email: privacy@sams.io<br />
            Address: 123 Education Street, Tech City, TC 12345
          </p>
        </div>
      </div>
    </main>
  );
}
