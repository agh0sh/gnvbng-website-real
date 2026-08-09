import { ArrowUpRight, Banknote, CreditCard, Smartphone } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import {
  paypalUrl,
  venmoHandle,
  venmoUrl,
  zelleNumber,
  zelleRecipient,
} from "@/data/site";

export default function Donate() {
  usePageMeta(
    "Donate — Gainesville Bengali Association",
    "Support the Gainesville Bengali Association — your contribution helps us celebrate and preserve Bengali culture in Gainesville.",
  );

  return (
    <>
      <section className="page-hero">
        <div className="nb-container page-hero__inner">
          <span className="kicker">Support Our Community</span>
          <h1 className="page-hero__title">Donate</h1>
          <p className="page-hero__sub">
            Your contribution helps us celebrate and preserve Bengali culture in
            Gainesville.
          </p>
        </div>
      </section>

      <section className="nb-section">
        <div className="nb-container">
          <div className="section-head">
            <span className="kicker kicker--green">Ways to Give</span>
            <h2 className="section-title">Donate for Upcoming Puja</h2>
            <p className="section-sub">
              Choose from the payment methods below. All donations are tax-deductible
              under our 501(c)(3) certification.
            </p>
          </div>

          <div className="nb-grid nb-grid--2">
            {/* Zelle */}
            <div className="nb-card nb-card--hover donate-card">
              <div className="donate-card__head">
                <h3>Zelle</h3>
                <span className="badge-preferred">Preferred</span>
              </div>
              <p className="donate-card__text">
                Send your Membership / Puja Subscription / Donation directly through
                your bank.
              </p>
              <div className="donate-card__detail">
                <Smartphone size={20} /> {zelleNumber}
              </div>
              <p className="donate-card__text" style={{ fontSize: "0.9rem" }}>
                Recipient: <strong>{zelleRecipient}</strong>. Please include your name
                in the transaction notes.
              </p>
            </div>

            {/* Venmo */}
            <div className="nb-card nb-card--hover donate-card">
              <div className="donate-card__head">
                <h3>Venmo</h3>
                <span className="badge-preferred badge-preferred--alt">Preferred</span>
              </div>
              <p className="donate-card__text">Pay easily through the Venmo app.</p>
              <div className="donate-card__detail">
                <Banknote size={20} /> {venmoHandle}
              </div>
              <p className="donate-card__text" style={{ fontSize: "0.9rem" }}>
                Please include your name in the transaction notes.
              </p>
              <div className="donate-card__actions">
                <a
                  href={venmoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nb-btn nb-btn--blue nb-btn--sm"
                >
                  Pay with Venmo <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            {/* PayPal */}
            <div className="nb-card nb-card--hover donate-card">
              <div className="donate-card__head">
                <h3>PayPal</h3>
              </div>
              <p className="donate-card__text">
                Donate using PayPal or a debit/credit card.
              </p>
              <div className="donate-card__actions">
                <a
                  href={paypalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nb-btn nb-btn--gold nb-btn--sm"
                >
                  <CreditCard size={16} /> Donate with PayPal
                </a>
                <span style={{ fontSize: "0.84rem", color: "var(--nb-ink-soft)" }}>
                  One-time or monthly donation on the next page.
                </span>
              </div>
            </div>

            {/* Certification note */}
            <div className="nb-card nb-card--hover donate-card">
              <div className="donate-card__head">
                <h3>501(c)(3) Nonprofit</h3>
              </div>
              <p className="donate-card__text">
                All donations are tax-deductible. GNVBNG is a registered 501(c)(3)
                nonprofit organization.
              </p>
              <div className="donate-card__actions">
                <a
                  href="/nonprofit"
                  className="nb-btn nb-btn--outline nb-btn--sm"
                >
                  Learn more about our certification <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>

          <div
            className="nb-card"
            style={{
              marginTop: "2rem",
              padding: "1.2rem 1.5rem",
              display: "flex",
              gap: "0.8rem",
              alignItems: "flex-start",
              background: "var(--nb-muted)",
            }}
          >
            <span style={{ fontSize: "1.4rem" }} aria-hidden="true">
              💛
            </span>
            <p className="section-sub" style={{ margin: 0 }}>
              <strong>Thank you!</strong> Donations, cash or in kind, may be treated as
              tax-deductible under our IRS 501(c)(3) status. Receipts are provided for
              documentation purposes.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
