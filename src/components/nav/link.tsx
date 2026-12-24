import { Link } from 'gatsby';
import { Nav } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';

interface NavLinkProps {
  to: string;
  label: string;
  topLevel?: boolean;
  icon?: IconDefinition;
}

export default function NavLink({
  to,
  label,
  icon,
  topLevel = false,
  ...props
}: NavLinkProps) {
  return (
    <Nav.Link
      {...props}
      as={Link}
      className={topLevel ? undefined : 'text-dark'}
      to={to}
    >
      {icon && <FontAwesomeIcon icon={icon} />} {label}
    </Nav.Link>
  );
}
