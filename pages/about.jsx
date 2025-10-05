import Link from "next/link";
import styles from "../src/styles/AboutPage.module.css";

export default function AboutPage() {
  return (
    <main className={`${styles.page} ${styles.pageVars}`}>
      {/* 1) Hero banner */}
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={`${styles.heroInner} ${styles.container}`}>
          <div className={styles.heroContent}>
            <h1 id="hero-title" className={styles.heroTitle}>
              Redefining Logistics Across India
            </h1>
            <p className={styles.heroText}>
              At Proway Logistics, technology, efficiency, and strategic partnerships power seamless, reliable, and sustainable logistics for businesses of every size across India with real-time visibility and trust at scale.
            </p>
            <div className={styles.heroActions}>
              <Link href="/services" className={styles.primaryCTA} aria-label="Explore services">
                Explore Services
              </Link>
              <Link href="/contact" className={styles.secondaryCTA} aria-label="Talk to our team">
                Talk to Our Team
              </Link>
            </div>
          </div>

          <div className={styles.heroImageWrapper}>
            <img
              src="/img/logistics-hero.png"
              alt="Multi-modal logistics operations with trucks and containers"
              className={styles.heroImage}
              loading="eager"
              decoding="async"
            />
          </div>
        </div>

        <div className={styles.heroStats}>
          <div className={styles.statItem}>
            <span className={styles.statValue}>500+</span>
            <span className={styles.statLabel}>Cities Covered</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>99.2%</span>
            <span className={styles.statLabel}>On-time Delivery</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>24x7</span>
            <span className={styles.statLabel}>Ops Support</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>Pan-India</span>
            <span className={styles.statLabel}>Network</span>
          </div>
        </div>
      </section>

      {/* 2) About text + media block */}
      <section className={styles.section} aria-labelledby="about-title">
        <div className={`${styles.split} ${styles.container}`}>
          <div>
            <p className={styles.eyebrow}>About Us</p>
            <h2 id="about-title" className={styles.sectionTitle}>Proway Logistics</h2>
            <div className={`${styles.richText} ${styles.justifyBlockBalance}`}>
              <p>
                Founded to modernize India’s logistics landscape, Proway delivers freight forwarding, warehousing, and supply chain solutions with technology-first transparency, agility, and real-time visibility at every step.
              </p>
              <p>
                From e-commerce and retail to manufacturing and perishables, robust partner networks and proprietary logistics systems deliver scalable, efficient, and reliable outcomes for diverse sectors nationwide.
              </p>
              <p>
                Every shipment is optimized for route efficiency, cost reduction, safety, and compliance—aligning operational excellence with measurable business impact.
              </p>
            </div>
          </div>

          <aside className={styles.mediaCard} aria-label="Proway team">
            <img
              src="/img/logistics-team.png"
              alt="Proway Logistics operations and team collaboration"
              className={styles.mediaImage}
              loading="lazy"
              decoding="async"
            />
          </aside>
        </div>
      </section>

      {/* 3) Mission band */}
      <section className={styles.bandSection} aria-labelledby="mission-title">
        <div className={styles.container}>
          <h3 id="mission-title" className={styles.bandTitle}>Our Mission</h3>
          <p className={styles.bandText}>
            Empower businesses with agile, reliable, and cost-effective supply chains using advanced technology, strategic infrastructure, and trusted partner networks that reduce costs and accelerate commerce across India.
          </p>
          <p className={styles.bandText}>
            Sustainability drives operations through route optimization, carbon reduction, and greener transport practices—building a cleaner, more responsible logistics ecosystem.
          </p>
        </div>
      </section>

      {/* 4) Key locations: left text column + big right map */}
<section className={styles.locationsSection} aria-labelledby="locations-title">
  <div className={styles.container}>
    <p className={styles.eyebrow}>Key Corporate Locations</p>
    <span role="presentation" className={styles.accentBar} />
    <h3 id="locations-title" className={styles.visuallyHidden}>Corporate Offices</h3>

    <div className={styles.locationsRowCard}>
      {/* Left: compact stacked cards */}
      <div className={styles.locationsListCol}>
        <div className={styles.locationCard}>
          <h4 className={styles.locationName}>Gurgaon</h4>
          <p className={styles.locationAddress}>Plot 5, Sector 44, Gurgaon, Haryana - 122001</p>
        </div>
        <div className={styles.locationCard}>
          <h4 className={styles.locationName}>Goa</h4>
          <p className={styles.locationAddress}>Pilerne Industrial Estate, Bardez, Goa - 403521</p>
        </div>
        <div className={styles.locationCard}>
          <h4 className={styles.locationName}>Bangalore</h4>
          <p className={styles.locationAddress}>Shanthala Nagar, Ashok Nagar, Bengaluru, Karnataka - 560025</p>
        </div>
        <div className={styles.locationCard}>
          <h4 className={styles.locationName}>Hyderabad</h4>
          <p className={styles.locationAddress}>Raidurg, Hyderabad - 500081</p>
        </div>
        <div className={styles.locationCard}>
          <h4 className={styles.locationName}>Mumbai</h4>
          <p className={styles.locationAddress}>Saki Vihar Road, Powai, Mumbai - 400072</p>
        </div>
      </div>

      {/* Right: large map image */}
      <div className={`${styles.mapPanel} ${styles.indiaMapCard}`} role="img" aria-label="India map with office markers">
        <img
          src="/img/india-map-markers.png"
          alt="India map showing key corporate locations"
          className={styles.mapImage}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  </div>
</section>

      {/* 5) Careers band */}
      <section className={styles.section} aria-labelledby="careers-title">
        <div className={`${styles.split} ${styles.container}`}>
          <div>
            <h3 id="careers-title" className={styles.sectionTitle}>Join the Proway Team</h3>
            <p className={styles.lead}>
              Contribute to real-world supply chain innovation, tackle complex operations, and help build sustainable, efficient logistics across India.
            </p>
            <div className={styles.ctaRow}>
              <Link href="/contact" className={`${styles.btn} ${styles.btnPrimary}`} aria-label="See job openings">
                See Job Openings
              </Link>
              <p className={styles.ctaNote}>For role details or recruitment process, reach out via the Contact page.</p>
              <Link href="/contact" className={`${styles.btn} ${styles.btnSecondary}`} aria-label="Partner with Proway">
                Become a Partner
              </Link>
              <p className={styles.ctaNote}>For partnership opportunities, connect with the team through the Contact page.</p>
            </div>
          </div>

          <aside className={styles.mediaCard} aria-label="Careers at Proway">
            <img
              src="/img/logistics-career.png"
              alt="Careers and growth opportunities at Proway Logistics"
              className={styles.mediaImage}
              loading="lazy"
              decoding="async"
            />
          </aside>
        </div>
      </section>

      {/* 6) Info strip only */}
      <section className={styles.footerSection} aria-labelledby="policy-title">
        <div className={styles.container}>
          <p id="policy-title" className={styles.footerHeading}>Information Security Policy</p>
          <p className={styles.footerText}>
            Proway safeguards confidentiality, integrity, and availability of information assets while meeting regulatory, operational, and contractual requirements.
          </p>
          <p className={styles.footerText}>Disclaimer: Operational metrics are updated periodically.</p>
        </div>
      </section>
    </main>
  );
}
