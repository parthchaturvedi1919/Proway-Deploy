import Link from 'next/link';
import { useRouter } from 'next/router';

const NextLink = ({ href, className, title, newTab = false, onClick }) => {
  const router = useRouter();
  const isSame = router?.asPath?.split('?')[0] === href;

  const handleClick = (e) => {
    if (newTab) return;
    if (isSame) {
      e.preventDefault();
      return;
    }
    if (onClick) onClick(e);
  };

  return (
    <Link
      href={href}
      className={className}
      onClick={handleClick}
      target={newTab ? '_blank' : undefined}
      rel={newTab ? 'noopener noreferrer' : undefined}
    >
      {title}
    </Link>
  );
};

export default NextLink;
