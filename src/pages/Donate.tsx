import { Link } from "react-router";
import {
  ArrowUpRight,
  BadgeCheck,
  Banknote,
  CreditCard,
  Heart,
  Smartphone,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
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
      <PageHero
        kicker="Support Our Community"
        title="Donate"
        sub="Your contribution helps us celebrate and preserve Bengali culture in Gainesville."
      />

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="kicker">Ways to Give</span>
              <h2 className="section-title">Donate for Upcoming Puja</h2>
              <p className="section-sub">
                Choose from the payment methods below. All donations are
                tax-deductible under our 501(c)(3) certification.
              </p>
            </div>
          </Reveal>

          <div className="grid grid--2">
            <Reveal>
              <div
                className="card card--hover info-card"
                style={{ height: "100%" }}
              >
                <div className="info-card__head">
                  <h3>Zelle</h3>
                  <span className="badge-preferred">Preferred</span>
                </div>
                <p>
                  Send your Membership / Puja Subscription / Donation directly
                  through your bank.
                </p>
                <div className="info-card__detail">
                  <Smartphone size={20} aria-hidden="true" /> {zelleNumber}
                </div>
                <p style={{ fontSize: "0.92rem" }}>
                  Recipient: <strong>{zelleRecipient}</strong>. Please include
                  your name in the transaction notes.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div
                className="card card--hover info-card"
                style={{ height: "100%" }}
              >
                <div className="info-card__head">
                  <h3>Venmo</h3>
                  <span className="badge-preferred">Preferred</span>
                </div>
                <p>Pay easily through the Venmo app.</p>
                <div className="info-card__detail">
                  <Banknote size={20} aria-hidden="true" /> {venmoHandle}
                </div>
                <p style={{ fontSize: "0.92rem" }}>
                  Please include your name in the transaction notes.
                </p>
                <div className="info-card__actions">
                  <a
                    href={venmoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--maroon btn--sm"
                  >
                    Pay with Venmo <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div
                className="card card--hover info-card"
                style={{ height: "100%" }}
              >
                <div className="info-card__head">
                  <h3>PayPal</h3>
                </div>
                <p>Donate using PayPal or a debit/credit card.</p>
                <div className="info-card__actions">
                  <a
                    href={paypalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--gold btn--sm"
                  >
                    <CreditCard size={16} aria-hidden="true" /> Donate with
                    PayPal
                  </a>
                  <span
                    style={{ fontSize: "0.88rem", color: "var(--ink-soft)" }}
                  >
                    One-time or monthly donation on the next page.
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div
                className="card card--hover info-card"
                style={{ height: "100%" }}
              >
                <div className="info-card__head">
                  <h3>501(c)(3) Nonprofit</h3>
                  <BadgeCheck
                    size={26}
                    aria-hidden="true"
                    style={{ color: "var(--green)" }}
                  />
                </div>
                <p>
                  All donations are tax-deductible. GNVBNG is a registered
                  501(c)(3) nonprofit organization.
                </p>
                <div className="info-card__actions">
                  <Link to="/nonprofit" className="btn btn--outline btn--sm">
                    Learn more about our certification{" "}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <div className="note-card">
              <Heart
                size={26}
                aria-hidden="true"
                style={{ flexShrink: 0, color: "var(--maroon-soft)" }}
              />
              <p>
                <strong>Thank you!</strong> Donations, cash or in kind, may be
                treated as tax-deductible under our IRS 501(c)(3) status.
                Receipts are provided for documentation purposes.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
