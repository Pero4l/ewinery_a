import type { Metadata } from "next";


const CONTACT_EMAIL = "ewinerystore@gmail.com";
const LAST_UPDATED = "December 6, 2026";

export const metadata: Metadata = {
  title: "Privacy Policy | eWinery",
  description:
    "How the eWinery app collects, uses, shares and protects your personal data.",
};

// Fully static so it is served as a plain, publicly reachable HTML page.
export const dynamic = "force-static";

const sections = [
  { id: "who-we-are", title: "Who we are" },
  { id: "data-we-collect", title: "Data we collect" },
  { id: "how-we-use", title: "How we use your data" },
  { id: "sharing", title: "Who we share it with" },
  { id: "payments", title: "Payments" },
  { id: "storage-security", title: "Storage and security" },
  { id: "retention", title: "How long we keep it" },
  { id: "your-rights", title: "Your rights and account deletion" },
  { id: "age", title: "Age restriction" },
  { id: "changes", title: "Changes to this policy" },
  { id: "contact", title: "Contact us" },
];

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-8 space-y-3">
      <h2 className="font-display text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      <div className="space-y-3 leading-relaxed text-foreground/85 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_strong]:font-semibold [&_strong]:text-foreground">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold-700">
        Legal
      </p>
      <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        Privacy Policy
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Last updated: {LAST_UPDATED}
      </p>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/85">
        This policy explains what personal data the eWinery mobile app and
        website (the &quot;App&quot;) collect, why we collect it, who we share it
        with, and the choices you have.
      </p>

      <nav
        aria-label="Contents"
        className="mt-10 rounded-xl border bg-muted/40 p-6"
      >
        <p className="mb-3 text-sm font-semibold">Contents</p>
        <ol className="grid gap-x-8 gap-y-1.5 text-sm sm:grid-cols-2">
          {sections.map((s, i) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="text-muted-foreground hover:text-gold-700"
              >
                {i + 1}. {s.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mt-12 space-y-12">
        <Section id="who-we-are" title="1. Who we are">
          <p>
            eWinery operates an online store for wines and related products,
            with delivery within Nigeria. eWinery is the controller of the
            personal data described in this policy. This policy applies only to
            the eWinery App and its related services.
          </p>
        </Section>

        <Section id="data-we-collect" title="2. Data we collect">
          <p>We collect only what we need to run the store:</p>
          <ul>
            <li>
              <strong>Account information:</strong> full name, email address,
              phone number and password (stored only in hashed form).
            </li>
            <li>
              <strong>Age and terms confirmation:</strong> the date you
              confirmed you are of legal drinking age and accepted our terms.
            </li>
            <li>
              <strong>Delivery information:</strong> recipient name, street,
              city, state, postal code, phone number and any delivery
              instructions you provide.
            </li>
            <li>
              <strong>Orders and purchases:</strong> products ordered, amounts,
              coupons used, order status and order notes.
            </li>
            <li>
              <strong>Payment information:</strong> payment status, amount and
              transaction reference. We do <strong>not</strong> collect or
              store your card number, CVV or bank login details.
            </li>
            <li>
              <strong>Content you submit:</strong> product reviews and ratings,
              and messages you send to customer support.
            </li>
            <li>
              <strong>Guest checkout:</strong> if you order without an account,
              we collect the email, phone number and delivery address needed to
              fulfil that order.
            </li>
            <li>
              <strong>Technical data:</strong> sign-in tokens stored on your
              device to keep you logged in, and basic server logs (such as IP
              address and request time) used for security and troubleshooting.
            </li>
          </ul>
          <p>
            The App does not access your contacts, photos, camera, microphone
            or precise location, and does not use advertising identifiers.
          </p>
        </Section>

        <Section id="how-we-use" title="3. How we use your data">
          <ul>
            <li>To create and manage your account and verify your email.</li>
            <li>To process, deliver and support your orders.</li>
            <li>To confirm you are of legal age to buy alcohol.</li>
            <li>
              To send order updates, account emails (such as password resets)
              and in-app notifications.
            </li>
            <li>
              To send promotional emails and offers, which you can opt out of at
              any time using the unsubscribe link or by contacting us.
            </li>
            <li>To respond to support requests and moderate reviews.</li>
            <li>
              To prevent fraud, keep the service secure and meet legal
              obligations.
            </li>
          </ul>
          <p>
            We do <strong>not</strong> sell your personal data, and we do not
            use it for third-party advertising.
          </p>
        </Section>

        <Section id="sharing" title="4. Who we share it with">
          <p>
            We share personal data only with the following types of parties,
            and only as needed to provide the service:
          </p>
          <ul>
            <li>
              <strong>Paystack (payment processor)</strong> — your email
              address, order amount and order reference, so your payment can be
              processed securely.
            </li>
            <li>
              <strong>Delivery partners and couriers</strong> — your name, phone
              number and delivery address, so they can deliver your order.
            </li>
            <li>
              <strong>Hosting, database and email service providers</strong> —
              who store our data and send our emails on our behalf, under
              obligations to keep it confidential.
            </li>
            <li>
              <strong>Authorities</strong> — when required by law, court order,
              or to protect the rights and safety of eWinery and our users.
            </li>
          </ul>
          <p>
            Your reviews may be shown publicly in the App with your name.
          </p>
        </Section>

        <Section id="payments" title="5. Payments">
          <p>
            Payments are processed by{" "}
            <a
              href="https://paystack.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-700 underline underline-offset-2"
            >
              Paystack
            </a>
            , a PCI DSS–compliant payment provider. When you pay, your card,
            bank or transfer details are entered directly on Paystack&apos;s
            secure checkout and are never sent to or stored by eWinery. We
            receive only the payment status, amount, payment method and a
            transaction reference. Paystack&apos;s handling of your data is
            governed by the{" "}
            <a
              href="https://paystack.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-700 underline underline-offset-2"
            >
              Paystack Privacy Policy
            </a>
            .
          </p>
        </Section>

        <Section id="storage-security" title="6. Storage and security">
          <p>
            All data is sent between the App and our servers over encrypted
            HTTPS connections. Passwords are hashed, access to customer data is
            restricted to authorised staff, and administrator accounts require
            sign-in. Our servers may be located outside Nigeria; where that is
            the case we take reasonable steps to ensure your data stays
            protected.
          </p>
          <p>
            No method of transmission or storage is completely secure, but we
            work to protect your data and will notify you and the relevant
            authorities of a breach where the law requires.
          </p>
        </Section>

        <Section id="retention" title="7. How long we keep it">
          <p>
            We keep your account data for as long as your account is active.
            Order and payment records are kept for as long as required by tax
            and accounting laws. When data is no longer needed, we delete or
            anonymise it.
          </p>
        </Section>

        <Section id="your-rights" title="8. Your rights and account deletion">
          <p>
            Subject to applicable law, including the Nigeria Data Protection
            Act 2023, you can:
          </p>
          <ul>
            <li>access the personal data we hold about you;</li>
            <li>correct inaccurate data (most details can be edited in the App);</li>
            <li>ask us to delete your account and personal data;</li>
            <li>object to or withdraw consent for marketing at any time;</li>
            <li>request a copy of your data in a portable format.</li>
          </ul>
          <p>
            <strong>To delete your account</strong>, email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Account%20deletion%20request`}
              className="text-gold-700 underline underline-offset-2"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            from the email address on your account with the subject
            &quot;Account deletion request&quot;. We will delete your account and
            associated personal data within 30 days, except records we must keep
            by law (such as invoices), which are retained only for that purpose.
            See our{" "}
            <a
              href="/delete-account"
              className="text-gold-700 underline underline-offset-2"
            >
              Delete account
            </a>{" "}
            page for the full steps and details.
          </p>
        </Section>

        <Section id="age" title="9. Age restriction">
          <p>
            The App sells alcoholic beverages and is intended only for people
            aged 18 or over. It is not directed at children, and we do not
            knowingly collect data from anyone under 18. If you believe a minor
            has given us personal data, contact us and we will delete it.
          </p>
        </Section>

        <Section id="changes" title="10. Changes to this policy">
          <p>
            We may update this policy from time to time. When we do, we will
            change the &quot;Last updated&quot; date above and, for significant
            changes, notify you in the App or by email.
          </p>
        </Section>

        <Section id="contact" title="11. Contact us">
          <p>
            For any question about this policy or your data, contact us at{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-gold-700 underline underline-offset-2"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </Section>
      </div>
    </article>
  );
}
