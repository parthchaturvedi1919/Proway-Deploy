import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import CountUp from 'react-countup';
import { factList } from 'data';
import styles from '../styles/Facts.module.css';

const Facts = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'start',
      slidesToScroll: 1,
      containScroll: 'trimSnaps',
      dragFree: false
    },
    [Autoplay({ delay: 4000, stopOnInteraction: false })]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', () => {
      setScrollSnaps(emblaApi.scrollSnapList());
      onSelect();
    });
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback((idx) => emblaApi && emblaApi.scrollTo(idx), [emblaApi]);

  return (
    <section className="wrapper bg-soft-primary">
      <div className="container py-10">
        <div className="text-center mb-8">
          <h2 className="fs-36 fw-bold">Why Choose Us</h2>
        </div>

        <div className={styles.fullBleed}>
          <div className={styles.viewport} ref={emblaRef} aria-label="Facts carousel">
            <div className={styles.container}>
              {factList.map(({ id, title, value, url, alt }) => (
                <article
                  key={id}
                  className={styles.slide}
                  aria-label={alt}
                  style={{ ['--bg']: `url(${url})` }}
                >
                  <div className={styles.overlay} />
                  <div className={styles.content}>
                    <h3 className={styles.counter}>
                      <CountUp end={value} duration={1.2} separator="," />
                    </h3>
                    <p className={styles.title} title={title}>
                      {title}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className={styles.dots} role="tablist" aria-label="Carousel pagination">
            {scrollSnaps.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`${styles.dot} ${i === selectedIndex ? styles.dotActive : ''}`}
                onClick={() => scrollTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === selectedIndex ? 'true' : 'false'}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Facts;
