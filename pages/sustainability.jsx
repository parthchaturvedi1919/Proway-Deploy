// pages/sustainability.jsx
import Image from 'next/image';
import NextLink from '../src/components/NextLink';
import styles from '../src/styles/Sustainability.module.css';

/** @typedef {{title:string, description:string, img:string, alt:string}} Initiative */

const initiatives = [
  { title: 'Electric Vehicles (EV)', description: 'Proway is integrating electric vehicles into its fleet to reduce carbon emissions and promote sustainable logistics.', img: '/img/ev.png', alt: 'Electric Vehicles' },
  { title: 'CNG Vehicles', description: 'Compressed Natural Gas (CNG) vehicles help us lower greenhouse gas emissions while maintaining efficiency.', img: '/img/cng.png', alt: 'CNG Vehicles' },
  { title: 'LNG Transport', description: 'Liquefied Natural Gas (LNG) is used for heavy-duty transport, reducing pollution and fuel consumption.', img: '/img/lng.png', alt: 'LNG Transport' },
  { title: 'Renewable Energy Integration', description: 'We are incorporating solar panels and renewable energy solutions in our warehouses and operations to reduce dependence on non-renewable power sources.', img: '/img/cng.png', alt: 'Renewable Energy' },
  { title: 'Eco-Friendly Packaging', description: 'Proway promotes recyclable and biodegradable packaging to minimize waste and environmental impact across the supply chain.', img: '/img/cng.png', alt: 'Eco-Friendly Packaging' },
  { title: 'Route Optimization', description: 'Advanced route planning and logistics software helps reduce fuel consumption, emissions, and delivery times, making our operations more sustainable.', img: '/img/port.png', alt: 'Route Optimization' },
  { title: 'Green Partnerships', description: 'Collaborating with suppliers and partners who follow environmentally responsible practices to create a sustainable logistics ecosystem.', img: '/img/cargo-ship.png', alt: 'Green Partnerships' },
];

export default function Sustainability() {
  return (
    <main className={`${styles.tokens} ${styles.sustainabilityPage}`}>
      <div className={styles.sustainabilityOverlay} />

      <section className={`${styles.container} ${styles.hero}`}>
        <h1 className={styles.heroTitle}>Sustainability at Proway</h1>
        <p className={styles.heroLead}>
          At Proway Logistics, we are committed to reducing our environmental impact through innovative green transport
          solutions and strategic partnerships. From eco-friendly vehicles to renewable energy initiatives, we are building a cleaner, greener future for logistics.
        </p>
      </section>

      <section className={`${styles.container} ${styles.grid}`} aria-label="Sustainability initiatives">
        {initiatives.map(({ title, description, img, alt }) => (
          <article key={title} className={styles.card} tabIndex={0} aria-labelledby={`${title}-h`}>
            <figure className={styles.cardMedia} aria-hidden="true">
              <span className={styles.mediaLayer} />
              <Image
                src={img}
                alt={alt}
                width={560}
                height={340}
                className={styles.image}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 560px"
                priority={false}
              />
              <span className={styles.gloss} />
            </figure>
            <h2 id={`${title}-h`} className={styles.cardTitle}>
              {title}
              <span className={styles.accent} />
            </h2>
            <p className={styles.cardText}>{description}</p>
          </article>
        ))}
      </section>

      <section className={`${styles.container} ${styles.cta}`}>
        <p className={styles.ctaText}>
          Join us in the mission to make logistics cleaner, smarter, and more sustainable for the future.
        </p>
        <NextLink href="/contact" title="Contact Us" className="btn-primary px-5 py-2 text-sm" />
      </section>
    </main>
  );
}
