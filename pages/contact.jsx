import { useState } from "react";
import Head from "next/head";
import styles from "../src/styles/contact.module.css";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) =>
    setFormData((s) => ({ ...s, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setStatus({ type: "success", message: "✅ Thank you! Your message has been sent." });
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus({ type: "error", message: "❌ " + (data.message || "Something went wrong.") });
      }
    } catch (err) {
      console.error("Error submitting form:", err);
      setStatus({ type: "error", message: "❌ Network error. Please try again later." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Head>
        <title>Contact | PROWAY Logistics</title>
        <meta
          name="description"
          content="Get in touch with PROWAY Logistics. Send a message or reach us by email, phone, or visit our office."
        />
      </Head>

      <main className={styles.contactPage}>
        <div className={styles.contactOverlay} />

        <section className={styles.heroInner}>
          <h1>Contact Us</h1>
          <p>We’d love to hear from you. Fill out the form below or reach us directly.</p>
        </section>

        <section className={styles.section}>
          <div className={styles.grid}>
            {/* Form */}
            <div className={`${styles.card} ${styles.formCard}`}>
              <h2>Send us a message</h2>
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.row}>
                  <input
                    name="name"
                    className={styles.input}
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  <input
                    name="email"
                    type="email"
                    className={styles.input}
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <input
                  name="subject"
                  className={styles.input}
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
                <textarea
                  name="message"
                  className={styles.textarea}
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
                <div className={styles.actions}>
                  <button
                    className={styles.btnPrimary}
                    type="submit"
                    disabled={submitting}
                  >
                    {submitting ? "Sending..." : "Send Message"}
                  </button>
                </div>

                {status && (
                  <p
                    style={{
                      marginTop: 12,
                      color: status.type === "success" ? "green" : "red",
                    }}
                  >
                    {status.message}
                  </p>
                )}
              </form>
              <p className={styles.disclaimer}>
                We’ll never share your information. By contacting us you agree
                to our terms and privacy policy.
              </p>
            </div>

            {/* Contact Info */}
            <aside className={`${styles.card} ${styles.infoCard}`}>
              <h2>Get in touch</h2>
              <p>
                Have questions about our services? Reach us directly via email,
                phone, or visit our office.
              </p>
              <ul className={styles.infoList}>
                <li className={styles.infoItem}>
                  <span className={styles.label}>Email</span>
                  <a href="mailto:sales@prowaylogistics.com">
                    sales@prowaylogistics.com
                  </a>
                </li>
                <li className={styles.infoItem}>
                  <span className={styles.label}>Phone</span>
                  <a href="tel:+919999999999">+91 99999 99999</a>
                </li>
                <li className={styles.infoItem}>
                  <span className={styles.label}>Address</span>
                  <span>123 Business Tower, City, India</span>
                </li>
                <li className={styles.infoItem}>
                  <span className={styles.label}>Hours</span>
                  <span>Mon — Fri: 9:00 AM — 6:00 PM</span>
                </li>
              </ul>
              <div className={styles.badgesRow}>
                <span className={styles.badge}>24x7 Support</span>
              </div>
            </aside>
          </div>
        </section>
      </main>
    </>
  );
}
