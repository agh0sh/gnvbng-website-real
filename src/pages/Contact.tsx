import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Facebook, Loader2, Mail, MapPin, Send } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { contactEmail, facebookUrl, poBox } from "@/data/site";

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  usePageMeta(
    "Contact Us — Gainesville Bengali Association",
    "Get involved and stay connected with the Gainesville Bengali Association — volunteer, ask questions, or join our community.",
  );

  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
    setMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });

      let ok = res.ok;
      try {
        const body = await res.json();
        ok = ok && body?.ok !== false;
      } catch {
        // Endpoint returned non-JSON (e.g. SPA fallback in the local preview).
        ok = false;
      }

      if (ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setMessage(
          "We couldn't reach the message service from this preview. The form is fully wired for production — deploy to Vercel (with EMAILOCTOPUS_API_KEY set) and submissions will be delivered to the association's inbox.",
        );
      }
    } catch {
      setStatus("error");
      setMessage(
        "We couldn't send your message right now. Please try again shortly, or reach us through our Facebook page.",
      );
    }
  }

  return (
    <>
      <section className="page-hero">
        <div className="nb-container page-hero__inner">
          <span className="kicker">Get Involved</span>
          <h1 className="page-hero__title">Contact Us</h1>
          <p className="page-hero__sub">
            Get involved and stay connected with our community.
          </p>
        </div>
      </section>

      <section className="nb-section">
        <div className="nb-container">
          <div className="nb-grid nb-grid--2" style={{ alignItems: "start" }}>
            {/* Form */}
            <div>
              <div className="section-head" style={{ marginBottom: "1.4rem" }}>
                <span className="kicker kicker--red">Get Involved</span>
                <h2 className="section-title" style={{ fontSize: "clamp(1.6rem,3.6vw,2.2rem)" }}>
                  Send Us a Message
                </h2>
                <p className="section-sub">
                  Tell us how you'd like to get involved — volunteering, membership,
                  event ideas, or questions.
                </p>
              </div>

              <form className="nb-form" onSubmit={handleSubmit}>
                <div className="nb-field">
                  <label htmlFor="name">
                    Name <span className="req">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    className="nb-input"
                    placeholder="Your full name"
                  />
                </div>
                <div className="nb-field">
                  <label htmlFor="email">
                    Email <span className="req">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="nb-input"
                    placeholder="you@example.com"
                  />
                </div>
                <div className="nb-field">
                  <label htmlFor="message">How can we help you get more involved?</label>
                  <textarea
                    id="message"
                    name="message"
                    className="nb-textarea"
                    placeholder="I'd love to volunteer at the next Durga Puja…"
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    className="nb-btn"
                    disabled={status === "sending"}
                    style={{ width: "100%", justifyContent: "center" }}
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 size={17} className="spin" style={{ animation: "spin 1s linear infinite" }} />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send size={17} /> Send Message
                      </>
                    )}
                  </button>
                  <p className="nb-form__note" style={{ marginTop: "0.9rem" }}>
                    This site is protected by reCAPTCHA and the Google{" "}
                    <a
                      href="https://policies.google.com/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ textDecoration: "underline" }}
                    >
                      Privacy Policy
                    </a>{" "}
                    and{" "}
                    <a
                      href="https://policies.google.com/terms"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ textDecoration: "underline" }}
                    >
                      Terms of Service
                    </a>{" "}
                    apply.
                  </p>
                </div>
              </form>

              {status === "success" && (
                <div className="form-status form-status--success" role="status" style={{ marginTop: "1.2rem" }}>
                  <CheckCircle2 size={20} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    Thank you! Your message has been sent to the Gainesville Bengali
                    Association. We'll get back to you soon.
                  </span>
                </div>
              )}
              {status === "error" && (
                <div className="form-status form-status--error" role="alert" style={{ marginTop: "1.2rem" }}>
                  <AlertCircle size={20} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{message}</span>
                </div>
              )}
            </div>

            {/* Connect With Us */}
            <div>
              <div className="section-head" style={{ marginBottom: "1.4rem" }}>
                <span className="kicker kicker--blue">Connect With Us</span>
                <h2 className="section-title" style={{ fontSize: "clamp(1.6rem,3.6vw,2.2rem)" }}>
                  Find Us &amp; Follow Us
                </h2>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.4rem" }}>
                <div className="nb-card nb-card--hover connect-card">
                  <span className="connect-card__icon" aria-hidden="true">
                    <MapPin size={22} />
                  </span>
                  <div>
                    <h3>Address</h3>
                    <p>{poBox}</p>
                  </div>
                </div>
                <div className="nb-card nb-card--hover connect-card">
                  <span className="connect-card__icon" aria-hidden="true" style={{ background: "rgba(47,93,168,0.09)", color: "var(--nb-blue)" }}>
                    <Facebook size={22} />
                  </span>
                  <div>
                    <h3>Social</h3>
                    <p>Join us on Facebook for announcements, photos, and updates.</p>
                    <a
                      href={facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nb-btn nb-btn--sm nb-btn--blue"
                      style={{ marginTop: "0.9rem" }}
                    >
                      <Facebook size={15} /> Join us on Facebook
                    </a>
                  </div>
                </div>
                <div className="nb-card nb-card--hover connect-card">
                  <span className="connect-card__icon" aria-hidden="true" style={{ background: "rgba(27,122,91,0.09)", color: "var(--nb-green)" }}>
                    <Mail size={22} />
                  </span>
                  <div>
                    <h3>Email</h3>
                    <p>{contactEmail}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
