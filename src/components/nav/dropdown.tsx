import { Fragment } from 'react';
import type { ReactNode } from 'react';
import { NavDropdown as BsNavDropdown } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';

interface NavDropdownProps {
  children: ReactNode;
  icon?: IconDefinition;
  title: string;
}

export default function NavDropdown({
  children,
  icon,
  title
}: NavDropdownProps) {
  return (
    <BsNavDropdown
      title={
        <Fragment>
          {icon && <FontAwesomeIcon icon={icon} />} {title}
        </Fragment>
      }
    >
      {children}
    </BsNavDropdown>
  );
}
