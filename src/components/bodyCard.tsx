import classNames from 'classnames';
import { Card } from 'react-bootstrap';
import type { CardProps } from 'react-bootstrap';

import { useThemeContext } from 'hooks/useThemeContext';

export default function BodyCard({ children, ...props }: CardProps) {
  const { darkMode } = useThemeContext();

  const className = classNames(
    props.className,
    `text-${darkMode ? 'light' : 'dark'}`
  );

  return (
    <Card body {...props} className={className}>
      {children}
    </Card>
  );
}
