import type { Metadata } from "next";

const CONTACT_EMAIL = "ewinerystore@gmail.com";
const LAST_UPDATED = "December 23, 2026";

export const metadata: Metadata = {
  title: "Delete Your Account | eWinery",
  description:
    "How to request deletion of your eWinery account and personal data.",
};

// Fully static so it is served as a plain, publicly reachable HTML page.
export const dynamic = "force-static";

export default function DeleteAccountPage() {
  return (
    <article className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold-700">
        Account
      </p>
      <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        Delete your eWinery account
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Last updated: {LAST_UPDATED}
      </p>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/85">
        You can ask us to delete your eWinery account and the personal data
        associated with it. This page explains how to make that request and what
        happens next.
      </p>

      <div className="mt-12 space-y-12">
        <section className="scroll-mt-8 space-y-3">
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            How to request deletion
          </h2>
          <div className="space-y-3 leading-relaxed text-foreground/85">
            <ol className="list-decimal space-y-2 pl-5">
              <li>
                Send an email to{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=Delete%20my%20account&body=Please%20delete%20my%20eWinery%20account.%0A%0AAccount%20email%20address%3A%20%0ARegistered%20name%20(optional)%3A%20`}
                  className="font-semibold text-gold-700 underline underline-offset-2"
                >
                  {CONTACT_EMAIL}
                </a>{" "}
                from the email address on your eWinery account.
              </li>
              <li>
                Use the subject line{" "}
                <strong>&quot;Delete my account&quot;</strong>.
              </li>
              <li>
                We will confirm your request and delete your account within{" "}
                <strong>30 days</strong>.
              </li>
            </ol>
            <p>
              If you no longer have access to the email address on your account,
              contact us at the same address and we will verify your identity
              before taking action.
            </p>
          </div>
        </section>

        <section className="scroll-mt-8 space-y-3">
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            What we delete
          </h2>
          <div className="space-y-3 leading-relaxed text-foreground/85">
            <p>When your deletion request is completed, we delete:</p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Your account profile (name, email address and phone number).</li>
              <li>Saved delivery addresses and delivery instructions.</li>
              <li>Sign-in credentials and active sessions.</li>
              <li>In-app preferences and notifications tied to your account.</li>
              <li>Reviews and support messages you submitted, where applicable.</li>
            </ul>
          </div>
        </section>

        <section className="scroll-mt-8 space-y-3">
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            What we may keep
          </h2>
          <div className="space-y-3 leading-relaxed text-foreground/85">
            <p>
              Some information may be kept where we are required to keep it by
              law or for legitimate business purposes:
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong>Order and payment records</strong> (such as invoices,
                transaction references and amounts) — kept for as long as
                required by tax, accounting and fraud-prevention obligations.
              </li>
              <li>
                <strong>Records needed to resolve disputes or enforce our
                terms</strong> — kept only for as long as necessary for that
                purpose.
              </li>
            </ul>
            <p>
              When retained data is no longer needed, we delete or anonymise it.
            </p>
          </div>
        </section>

        <section className="scroll-mt-8 space-y-3">
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            Contact
          </h2>
          <div className="space-y-3 leading-relaxed text-foreground/85">
            <p>
              For questions about account deletion or your data, contact{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-gold-700 underline underline-offset-2"
              >
                {CONTACT_EMAIL}
              </a>
              . You can also read our{" "}
              <a
                href="/privacy-policy"
                className="text-gold-700 underline underline-offset-2"
              >
                Privacy Policy
              </a>{" "}
              for more details.
            </p>
          </div>
        </section>
      </div>
    </article>
  );
}
