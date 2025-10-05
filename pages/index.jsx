// Core Imports
import { Fragment } from 'react';
import Head from 'next/head';

// Custom Components
import PageProgress from 'components/PageProgress';
import Hero from 'components/Hero';
import About from 'components/About';
import Facts from 'components/Facts';

const Home = () => {
  return (
    <Fragment>
      {/* Scroll Progress Bar */}
      <PageProgress />

      {/* SEO Meta Tags */}
      <Head>
        <title>Proway Logistics | Fast & Reliable Transport Across India</title>
        <meta
          name="description"
          content="Proway Logistics offers Full Truck Load, Partial Load, Warehousing, and Express Cargo services across India. Trusted for safe, affordable, and on-time deliveries."
        />
        <link rel="canonical" href="https://www.prowaylogistics.com/" />
      </Head>

      {/* Main Page Content */}
      <main className="content-wrapper overflow-x-hidden">

        {/* Hero Banner */}
        <Hero />

        {/* About Section */}
        <section className="wrapper bg-light">
          <div className="container py-12 py-md-14">
            <About
              headingH1="Your Trusted Logistics Partner"
              para="Proway Logistics is a leading freight and cargo company committed to delivering goods safely, quickly, and affordably."
              para2="We specialize in Full Truck Load (FTL), Partial Load (PTL), Warehousing, and Express Cargo services. With a strong nationwide network, we ensure your shipments reach their destinations on time, every time."
              para3="Our focus is on reliability, transparency, and customer satisfaction. Whether you’re a small business or a large enterprise, Proway Logistics provides customized logistics solutions tailored to your needs."
              imgPosition="right"
              src="/img/about.webp"
              btnTitle="Learn More"
              btnUrl="/about"
            />
          </div>
        </section>

        {/* Facts / Metrics Section */}
        <Facts />
      </main>
    </Fragment>
  );
};

export default Home;
