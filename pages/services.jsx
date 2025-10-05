// pages/services.jsx
import { useEffect, useMemo, useRef } from 'react';
import { useRouter } from 'next/router';
import { services } from '../src/data'; // updated correct path
import styles from '../src/styles/Services.module.css';

export default function ServicesPage() {
  const router = useRouter();
  const { id, slug } = router.query;

  const refs = useRef({});
  const ensureRef = (key) => {
    if (!refs.current[key]) refs.current[key] = { el: null };
    return refs.current[key];
  };

  const targetKey = useMemo(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      return window.location.hash.replace('#', '');
    }
    if (id) return String(id);
    if (slug) return String(slug);
    return null;
  }, [id, slug]);

  useEffect(() => {
    if (!targetKey) return;
    const el = document.getElementById(targetKey) || refs.current[targetKey]?.el || null;
    if (el) {
      const NAV_OFFSET = 72;
      const rect = el.getBoundingClientRect();
      const absoluteTop = window.scrollY + rect.top - NAV_OFFSET;
      window.scrollTo({ top: absoluteTop, behavior: 'smooth' });
    }
  }, [targetKey]);

  return (
    <main className={`container ${styles.main}`}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <h1>Our Services</h1>
        <p>
          At <strong>Proway Logistics</strong>, we offer a complete suite of logistics and supply chain solutions tailored
          to meet your business needs. From full-truck-load movement to last-mile delivery and warehousing, we combine
          technology, skilled manpower, and sustainable operations to ensure reliability, transparency, and efficiency.
        </p>
        <p>
          Explore our diverse services below to understand how Proway Logistics can accelerate your supply chain, reduce
          operational costs, and drive long-term growth.
        </p>
      </section>

      {/* Detailed Service Descriptions */}
      <section className={styles.detailList} aria-label="Service details">
        {services.map(({ id, title, short, content, image, features }) => (
          <article
            key={id}
            id={id}
            ref={(node) => {
              const r = ensureRef(id);
              r.el = node;
            }}
            className={styles.detailItem}
          >
            <div className={styles.detailText}>
              <h2>{title}</h2>
              <h3 className={styles.subheading}>{short}</h3>
              <div className={styles.content}>
                <p>{content}</p>
                {features && (
                  <ul className={styles.featureList}>
                    {features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className={styles.detailMedia}>
              <img
                src={image || '/img/service-placeholder.jpg'}
                alt={title}
                className={styles.detailImage}
                loading="lazy"
              />
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
