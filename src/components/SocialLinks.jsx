// Social media links data for Proway Logistics
const links = [
  {
    id: 1,
    icon: 'uil uil-facebook-f',
    url: 'https://www.facebook.com/prowaylogistics',
    name: 'Facebook',
  },
  {
    id: 2,
    icon: 'uil uil-instagram',
    url: 'https://www.instagram.com/prowaylogistics',
    name: 'Instagram',
  },
  {
    id: 3,
    icon: 'uil uil-whatsapp',
    url: 'https://wa.me/919876543210',
    name: 'WhatsApp',
  },
  {
    id: 4,
    icon: 'uil uil-linkedin-alt',
    url: 'https://www.linkedin.com/company/prowaylogistics',
    name: 'LinkedIn',
  },
];

// SocialLinks Component
// Renders a list of social media icons with links opening in a new tab
const SocialLinks = ({ className = 'nav social mt-4' }) => {
  return (
    <nav className={className} aria-label="Proway Logistics social media links">
      {links.map(({ id, icon, url, name }) => (
        <a
          key={id}
          href={url}
          target="_blank"
          rel="noopener noreferrer"  // Security best practice
          aria-label={`Visit our ${name} page`} // Accessible label
          className="me-3"
        >
          <i className={`${icon} fs-26`} />
        </a>
      ))}
    </nav>
  );
};

export default SocialLinks;
