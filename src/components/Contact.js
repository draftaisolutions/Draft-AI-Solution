"use client";
import { useEffect, useRef, useState } from "react";
import { CheckCircle, Mail, Phone, MapPin, Calendar, Clock, ArrowRight } from "lucide-react";

const SHEETDB_API_URL = process.env.NEXT_PUBLIC_SHEETDB_API_URL;

const projectTypes = [
  "AI Strategy & Roadmapping",
  "Custom Agent Development",
  "AI UGC Ads",
  "Web Development",
  "All Services / Not Sure",
];

const durations = [
  "Less than 1 month",
  "1 - 3 months",
  "3 - 6 months",
  "6+ months",
  "Ongoing / Retainer",
];

const css = `
  .ct-section {
    padding: 6rem 0;
    position: relative;
  }

  /* ── Header anim ── */
  .ct-fade {
    opacity: 0; transform: translateY(24px);
    transition: opacity 0.65s ease, transform 0.65s ease;
  }
  .ct-fade.visible { opacity: 1; transform: translateY(0); }

  /* ── Layout ── */
  .ct-layout {
    display: grid;
    grid-template-columns: 1fr;
    gap: 2.5rem;
    align-items: start;
  }
  @media (min-width: 1024px) {
    .ct-layout { grid-template-columns: 1.1fr 0.9fr; gap: 3rem; }
  }

  /* ── Form row ── */
  .ct-form-row {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }
  @media (min-width: 560px) {
    .ct-form-row { grid-template-columns: 1fr 1fr; }
  }

  /* ── Inputs ── */
  .ct-input, .ct-select, .ct-textarea {
    width: 100%; box-sizing: border-box;
    border-radius: 0.75rem;
    border: 1px solid rgba(255,255,255,0.08);
    background: rgba(255,255,255,0.04);
    padding: 0.8rem 1rem;
    font-size: 0.9rem; color: #f1f5f9;
    outline: none; font-family: inherit;
    transition: border-color 0.25s, box-shadow 0.25s, background 0.25s;
    -webkit-appearance: none;
  }
  .ct-textarea { resize: vertical; min-height: 140px; }
  .ct-input::placeholder, .ct-textarea::placeholder { color: #334155; }
  .ct-select option { background: #0f172a; color: #f1f5f9; }
  .ct-select { cursor: pointer; }

  .ct-input:focus, .ct-select:focus, .ct-textarea:focus {
    border-color: rgba(16,185,129,0.6);
    box-shadow: 0 0 0 3px rgba(16,185,129,0.1);
    background: rgba(16,185,129,0.04);
  }
  .ct-input:hover:not(:focus),
  .ct-select:hover:not(:focus),
  .ct-textarea:hover:not(:focus) {
    border-color: rgba(255,255,255,0.16);
    background: rgba(255,255,255,0.06);
  }

  .ct-label {
    display: block; margin-bottom: 0.4rem;
    font-size: 0.82rem; font-weight: 600;
    color: #94a3b8;
  }
  .ct-required { color: #10b981; margin-left: 2px; }

  /* ── Buttons ── */
  .ct-submit-btn {
    display: flex; align-items: center; justify-content: center; gap: 8px;
    width: 100%; height: 52px; border-radius: 9999px; border: none; cursor: pointer;
    background: linear-gradient(to right, #10b981, #06b6d4);
    color: #000; font-size: 0.95rem; font-weight: 800;
    box-shadow: 0 0 32px rgba(16,185,129,0.4);
    transition: all 0.3s ease; letter-spacing: -0.01em;
  }
  .ct-submit-btn:hover {
    box-shadow: 0 0 55px rgba(16,185,129,0.65);
    transform: scale(1.02);
  }
  .ct-submit-btn:active { transform: scale(0.98); }
  .ct-submit-btn:disabled { opacity: 0.55; cursor: not-allowed; transform: none; }

  .ct-book-btn {
    display: flex; align-items: center; justify-content: center; gap: 8px;
    width: 100%; height: 52px; border-radius: 9999px; border: none; cursor: pointer;
    background: linear-gradient(to right, #10b981, #06b6d4);
    color: #000; font-size: 0.95rem; font-weight: 800;
    box-shadow: 0 0 32px rgba(16,185,129,0.4);
    transition: all 0.3s ease;
    text-decoration: none;
  }
  .ct-book-btn:hover {
    box-shadow: 0 0 55px rgba(16,185,129,0.65);
    transform: scale(1.02);
  }

  /* ── Right cards ── */
  .ct-card {
    border-radius: 1.25rem;
    border: 1px solid rgba(255,255,255,0.07);
    background: rgba(255,255,255,0.02);
    padding: 1.75rem;
    transition: border-color 0.3s;
  }
  .ct-card:hover { border-color: rgba(16,185,129,0.2); }

  .ct-card-title {
    margin: 0 0 0.75rem;
    font-size: 1.15rem; font-weight: 800;
    color: #10b981; letter-spacing: -0.02em;
  }

  /* ── Success ── */
  .ct-success-enter {
    animation: ctSuccessIn 0.55s cubic-bezier(0.34,1.56,0.64,1) forwards;
  }
  @keyframes ctSuccessIn {
    from { opacity: 0; transform: scale(0.88) translateY(20px); }
    to   { opacity: 1; transform: scale(1) translateY(0); }
  }

  @keyframes spin { to { transform: rotate(360deg); } }
  .ct-spinner {
    width: 16px; height: 16px; border-radius: 50%;
    border: 2px solid rgba(0,0,0,0.25); border-top-color: #000;
    animation: spin 0.7s linear infinite;
    display: inline-block; flex-shrink: 0;
  }

  /* ── Email direct link ── */
  .ct-email-link {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 0.6rem 1.25rem; border-radius: 9999px;
    border: 1px solid rgba(16,185,129,0.3);
    background: transparent; color: #10b981;
    font-size: 0.85rem; font-weight: 500;
    text-decoration: none; transition: all 0.25s;
  }
  .ct-email-link:hover {
    background: rgba(16,185,129,0.08);
    border-color: rgba(16,185,129,0.5);
  }

  .ct-check-item {
    display: flex; align-items: flex-start; gap: 10px;
    margin-bottom: 0.875rem;
    font-size: 0.875rem; color: #94a3b8; line-height: 1.5;
  }
  .ct-check-item:last-child { margin-bottom: 0; }
  .ct-check-mark {
    color: #10b981; font-size: 1rem; flex-shrink: 0; margin-top: 1px;
  }

  .ct-contact-row {
    display: flex; align-items: center; gap: 10px;
    font-size: 0.875rem; color: #94a3b8;
    margin-bottom: 0.75rem;
  }
  .ct-contact-row:last-child { margin-bottom: 0; }
  .ct-contact-icon {
    width: 32px; height: 32px; border-radius: 0.5rem; flex-shrink: 0;
    background: rgba(16,185,129,0.12); border: 1px solid rgba(16,185,129,0.25);
    display: flex; align-items: center; justify-content: center;
  }
`;

function SuccessState({ data }) {
  return (
    <div className="ct-success-enter" style={{
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", textAlign: "center",
      gap: "1.5rem", padding: "3rem 1.5rem",
    }}>
      <div style={{
        width: 76, height: 76, borderRadius: "50%",
        background: "linear-gradient(135deg, rgba(16,185,129,0.18), rgba(6,182,212,0.18))",
        border: "1px solid rgba(16,185,129,0.4)",
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 0 50px rgba(16,185,129,0.25)",
      }}>
        <CheckCircle style={{ width: 38, height: 38, color: "#10b981" }} />
      </div>
      <div>
        <h3 style={{ margin: "0 0 0.5rem", fontSize: "1.4rem", fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.025em" }}>
          Message received! 🎉
        </h3>
        <p style={{ margin: 0, fontSize: "0.9rem", color: "#475569", lineHeight: 1.75 }}>
          Hey <span style={{ color: "#10b981", fontWeight: 700 }}>{data.name}</span> — we'll reach out to{" "}
          <span style={{ color: "#10b981", fontWeight: 700 }}>{data.email}</span> within 24 hours.
        </p>
      </div>
      <div style={{
        width: "100%", borderRadius: "1rem",
        border: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(255,255,255,0.02)", overflow: "hidden",
      }}>
        {[
          { label: "Project Type", value: data.projectType || "—" },
          { label: "Duration",     value: data.duration    || "—" },
          { label: "Company",      value: data.company     || "—" },
        ].map((item, i, arr) => (
          <div key={item.label} style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            gap: 12, padding: "0.75rem 1.1rem",
            borderBottom: i < arr.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
          }}>
            <span style={{ fontSize: "0.68rem", color: "#334155", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              {item.label}
            </span>
            <span style={{ fontSize: "0.82rem", color: "#94a3b8", fontWeight: 600, textAlign: "right" }}>
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Contact() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "", email: "", company: "", phone: "",
    location: "", projectType: "", duration: "", message: "",
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setLoading(true);
    setError("");

    const payload = {
      data: {
        Name:         form.name,
        Email:        form.email,
        Company:      form.company     || "—",
        Phone:        form.phone       || "—",
        Location:     form.location    || "—",
        Service:      form.projectType || "—",
        Duration:     form.duration    || "—",
        Message:      form.message     || "—",
        Date:         new Date().toLocaleString(),
      }
    };

    try {
      const res = await fetch(SHEETDB_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("SheetDB error");
      setSubmitted(true);
    } catch (err) {
      if (!SHEETDB_API_URL || SHEETDB_API_URL === "YOUR_SHEETDB_API_URL") {
        console.log("⚠️ SheetDB not configured. Data:", payload.data);
        setSubmitted(true);
      } else {
        setError("Something went wrong. Please try again or email us directly.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <section ref={sectionRef} className="ct-section" id="contact">
        <div className="section-container">

          {/* ── Top Heading ── */}
          <div
            className={`ct-fade${visible ? " visible" : ""}`}
            style={{ textAlign: "center", marginBottom: "4rem" }}
          >
            <h2 style={{
              margin: "0 auto 1rem",
              fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
              fontWeight: 900, lineHeight: 1.1,
              letterSpacing: "-0.03em", color: "#f8fafc",
            }}>
              Let's{" "}
              <span style={{
                background: "linear-gradient(to right, #10b981, #06b6d4)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              }}>
                Talk
              </span>
            </h2>
            <p style={{
              margin: "0 auto", maxWidth: "38rem",
              fontSize: "clamp(0.9rem, 1.5vw, 1.05rem)",
              color: "#475569", lineHeight: 1.8,
            }}>
              Ready to transform your business with AI? Let's discuss how we
              can help you grow smarter.
            </p>
          </div>

          {/* ── Main Layout ── */}
          <div className={`ct-fade ct-layout${visible ? " visible" : ""}`} style={{ transitionDelay: "0.15s" }}>

            {/* ── LEFT: Form ── */}
            <div>
              <h3 style={{ margin: "0 0 1.75rem", fontSize: "1.25rem", fontWeight: 800, color: "#10b981" }}>
                Want to Send a Message?
              </h3>

              {submitted ? (
                <SuccessState data={form} />
              ) : (
                <form onSubmit={handleSubmit}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>

                    {/* Name + Email */}
                    <div className="ct-form-row">
                      <div>
                        <label className="ct-label">Name <span className="ct-required">*</span></label>
                        <input className="ct-input" type="text" name="name"
                          placeholder="Your Name" value={form.name} onChange={handleChange} required />
                      </div>
                      <div>
                        <label className="ct-label">Email <span className="ct-required">*</span></label>
                        <input className="ct-input" type="email" name="email"
                          placeholder="Your Email" value={form.email} onChange={handleChange} required />
                      </div>
                    </div>

                    {/* Company + Phone */}
                    <div className="ct-form-row">
                      <div>
                        <label className="ct-label">Company</label>
                        <input className="ct-input" type="text" name="company"
                          placeholder="Company Name" value={form.company} onChange={handleChange} />
                      </div>
                      <div>
                        <label className="ct-label">Phone</label>
                        <input className="ct-input" type="tel" name="phone"
                          placeholder="Your Phone Number" value={form.phone} onChange={handleChange} />
                      </div>
                    </div>

                    {/* Location */}
                    <div>
                      <label className="ct-label">Location</label>
                      <input className="ct-input" type="text" name="location"
                        placeholder="Your Location" value={form.location} onChange={handleChange} />
                    </div>

                    {/* Project Type + Duration */}
                    <div className="ct-form-row">
                      <div>
                        <label className="ct-label">Project Type <span className="ct-required">*</span></label>
                        <select className="ct-select" name="projectType" value={form.projectType} onChange={handleChange} required>
                          <option value="">Select project type</option>
                          {projectTypes.map(t => <option key={t}>{t}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="ct-label">Duration <span className="ct-required">*</span></label>
                        <select className="ct-select" name="duration" value={form.duration} onChange={handleChange} required>
                          <option value="">Project timeline</option>
                          {durations.map(d => <option key={d}>{d}</option>)}
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="ct-label">Message <span className="ct-required">*</span></label>
                      <textarea className="ct-textarea" name="message"
                        placeholder="Tell us about your project..."
                        value={form.message} onChange={handleChange} required />
                    </div>

                    {/* Error */}
                    {error && (
                      <p style={{ margin: 0, fontSize: "0.8rem", color: "#ef4444", textAlign: "center" }}>
                        {error}
                      </p>
                    )}

                    {/* Submit */}
                    <button type="submit" className="ct-submit-btn"
                      disabled={loading || !form.name || !form.email || !form.message}>
                      {loading ? (
                        <><span className="ct-spinner" /> Sending…</>
                      ) : (
                        <>Send Message <ArrowRight style={{ width: 18, height: 18 }} /></>
                      )}
                    </button>

                    {/* Direct email */}
                    <div style={{ textAlign: "center" }}>
                      <p style={{ margin: "0 0 0.75rem", fontSize: "0.85rem", color: "#475569" }}>
                        Or send us an email directly:
                      </p>
                      <a href="mailto:hello@draftsolution.ai" className="ct-email-link">
                        <Mail style={{ width: 14, height: 14 }} />
                        hello@draftsolution.ai
                      </a>
                    </div>

                  </div>
                </form>
              )}
            </div>

            {/* ── RIGHT: Cards ── */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

              {/* Book a Call card */}
              <div className="ct-card" style={{
                background: "linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(2,6,23,0.95) 100%)",
                border: "1px solid rgba(16,185,129,0.25)",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "0.5rem" }}>
                  <Calendar style={{ width: 20, height: 20, color: "#10b981", flexShrink: 0 }} />
                  <h3 className="ct-card-title" style={{ margin: 0 }}>
                    Book a Free 15-Minute Strategy Call
                  </h3>
                </div>
                <p style={{ margin: "0 0 1.5rem", fontSize: "0.875rem", color: "#64748b", lineHeight: 1.7 }}>
                  Get personalized insights and a custom roadmap for your business
                  growth in just 15 minutes.
                </p>
                <a
                  href="https://calendly.com/draftaisolutions/new-meeting"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ct-book-btn"
                >
                  <Calendar style={{ width: 16, height: 16 }} />
                  Book Your Strategy Call
                </a>
              </div>

              {/* What to Expect card */}
              <div className="ct-card">
                <h3 className="ct-card-title">What to Expect</h3>
                {[
                  "15-minute strategy session to understand your goals",
                  "Custom roadmap for your brand and AI needs",
                  "Clear next steps and tailored solutions",
                  "No commitment required — just valuable insights",
                ].map((item) => (
                  <div key={item} className="ct-check-item">
                    <span className="ct-check-mark">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Contact Details card */}
              <div className="ct-card">
                <h3 className="ct-card-title">Contact Details</h3>
                {[
                  { icon: Mail,   text: "hello@draftsolution.ai",  href: "mailto:hello@draftsolution.ai" },
                  { icon: Clock,  text: "Response time: Within 24 hours", href: null },
                  { icon: MapPin, text: "Multan, Pakistan 🇵🇰",   href: null },
                ].map(({ icon: Icon, text, href }) => (
                  <div key={text} className="ct-contact-row">
                    <div className="ct-contact-icon">
                      <Icon style={{ width: 14, height: 14, color: "#10b981" }} />
                    </div>
                    {href ? (
                      <a href={href} style={{ color: "#94a3b8", textDecoration: "none", transition: "color 0.2s" }}
                        onMouseEnter={e => e.currentTarget.style.color = "#10b981"}
                        onMouseLeave={e => e.currentTarget.style.color = "#94a3b8"}
                      >{text}</a>
                    ) : (
                      <span>{text}</span>
                    )}
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
}