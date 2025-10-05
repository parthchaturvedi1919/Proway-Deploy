// src/components/Navbar.jsx
import { Fragment, useRef } from 'react';
import useSticky from 'hooks/useSticky';
import Image from 'next/image';
import NextLink from './NextLink';
import SocialLinks from './SocialLinks';
import DropdownToggleLink from './DropdownToggleLink';
import { serviceLinks } from '../data.js';

const Navbar = ({
  navClassName = 'navbar navbar-expand-lg center-nav transparent navbar-light',
  fancy = false,
  stickyBox = true
}) => {
  const sticky = useSticky(350);
  const navbarRef = useRef(null);

  const baseClass = navClassName || 'navbar navbar-expand-lg center-nav transparent navbar-light';
  const fixedExtra = ' navbar-clone fixed';
  const computedClassName = sticky ? baseClass + fixedExtra : baseClass;

  const headerContent = (
    <Fragment>
      <div className="navbar-brand w-100">
        <NextLink
          href="/"
          className="m-0"
          title={<Image alt="Logo | Company" src="/img/logo.webp" width={150} height={60} />}
        />
      </div>

      <div
        id="offcanvas-nav"
        data-bs-scroll="true"
        className="navbar-collapse offcanvas offcanvas-nav offcanvas-start"
      >
        <div className="offcanvas-header d-lg-none offcanvas-bg">
          <NextLink
            href="/"
            title={<Image alt="Logo | Company" src="/img/logo-light.webp" width={150} height={60} />}
          />
          <button
            type="button"
            aria-label="Close"
            data-bs-dismiss="offcanvas"
            className="btn-close btn-close-white ms-auto"
          />
        </div>

        <div className="offcanvas-body ms-lg-auto d-flex flex-column h-100">
          <ul className="navbar-nav align-items-lg-center">
            <li className="nav-item" data-bs-dismiss="offcanvas">
              <NextLink href="/" title="Home" className="nav-link m-0" />
            </li>

            <li className="nav-item" data-bs-dismiss="offcanvas">
              <NextLink href="/#about" title="About Us" className="nav-link m-0" />
            </li>

            <li className="nav-item dropdown mt-1">
              <DropdownToggleLink
                title="Services"
                onClick={(e) => e.preventDefault()}
                className="nav-link dropdown-toggle"
              />
              <ul className="dropdown-menu mt-lg-3" data-bs-dismiss="offcanvas">
                {serviceLinks.map(({ title, href }) => (
                  <li key={href}>
                    <a className="dropdown-item m-0" href={href}>{title}</a>
                  </li>
                ))}
              </ul>
            </li>

            <li className="nav-item" data-bs-dismiss="offcanvas">
              <NextLink href="/sustainability" title="Sustainability" className="nav-link m-0" />
            </li>

            <li className="nav-item" data-bs-dismiss="offcanvas">
              <NextLink href="/contact" title="Contact Us" className="nav-link m-0" />
            </li>

            <li className="nav-item" data-bs-dismiss="offcanvas">
              <NextLink href="/track-shipment" title="Track Shipment" className="nav-link m-0" />
            </li>
          </ul>

          <div className="offcanvas-footer d-lg-none">
            <div>
              <NextLink
                title="sales@prowaylogistics.com"
                className="link-inverse m-0"
                href="mailto:info@freightedge.com"
              />
              <br />
              <NextLink href="tel:+919999999999" title="+91 99999 99999" className="m-0" />
              <br />
              <SocialLinks />
            </div>
          </div>
        </div>
      </div>

      <div className="navbar-other d-flex d-lg-none">
        <button
          data-bs-toggle="offcanvas"
          data-bs-target="#offcanvas-nav"
          className="hamburger offcanvas-nav-btn"
          aria-label="Toggle navigation"
        >
          <span />
        </button>
      </div>
    </Fragment>
  );

  return (
    <Fragment>
      {stickyBox && (
        <div style={{ paddingTop: sticky ? navbarRef.current?.clientHeight || 0 : 0 }} />
      )}
      <nav ref={navbarRef} className={computedClassName}>
        {fancy ? (
          <div className="container">
            <div className="navbar-collapse-wrapper bg-white d-flex flex-row flex-nowrap w-100 justify-content-between align-items-end">
              {headerContent}
            </div>
          </div>
        ) : (
          <div className="container flex-lg-row flex-nowrap align-items-center">{headerContent}</div>
        )}
      </nav>
    </Fragment>
  );
};

export default Navbar;
