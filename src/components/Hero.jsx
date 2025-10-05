import { Button } from 'react-bootstrap';
import Image from 'next/image';

/**
 * Hero section for PROWAY Logistics
 */
const Hero = () => {
  return (
    <div className="wrapper text-white" style={{ position: 'relative' }}>
      {/* Background image */}
      <div className="position-absolute top-0 start-0 w-100 h-100 z-0">
        <Image
          src="/img/hero-bg.webp"
          alt="Hero Background"
          layout="fill"
          objectFit="cover"
          priority
        />
        <div
          className="overlay position-absolute w-100 h-100"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1 }}
        ></div>
      </div>

      {/* Content overlay */}
      <div className="content">
        <div className="container pb-14 pt-14 pt-md-20 pb-md-20 text-left">
          <div className="row mt-3">
            <div className="col-xl-9 col-xxl-8">
              <div className="swiper-container dots-light dots-closer mb-6">
                <blockquote className="border-0 fs-24 mb-0">
                  <div className="justify-content-left">
                    <div
                      className="p-5 rounded"
                      style={{
                        background:
                          'linear-gradient(75deg, rgba(68,73,82,0.5) 1%, rgba(68,73,82,0.1) 100%)',
                      }}
                    >
                      {/* Motivational heading */}
                      <h1 className="mb-4 text-white fs-50 w-95">
                        Driving a Greener, Smarter, and Faster Future in Logistics
                      </h1>

                      {/* Subheading */}
                      <p className="fs-18 text-white mb-4">
                        At PROWAY Logistics, we innovate sustainable transport solutions and
                        seamless freight forwarding to move your business forward.
                      </p>

                      {/* Call-to-action button */}
                      <a href="/services" aria-label="Explore PROWAY Services">
                        <Button className="mt-3 bg-blue text-white px-4 py-2">
                          Explore Our Services
                        </Button>
                      </a>
                    </div>
                  </div>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
