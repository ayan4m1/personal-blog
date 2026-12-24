import classNames from 'classnames';
import { Col } from 'react-bootstrap';
import type { HTMLAttributes } from 'react';

import type { GuessType } from 'types';

interface SolverChoiceProps extends HTMLAttributes<HTMLElement> {
  type?: GuessType;
  color?: string;
  eliminated?: boolean;
  button?: boolean;
  disabled?: boolean;
}

export default function SolverChoice({
  type,
  color = '#ffffff',
  eliminated = false,
  button = false,
  disabled,
  children,
  ...props
}: SolverChoiceProps) {
  return (
    <Col xs={2} className="my-2 d-flex justify-content-center">
      {button ? (
        <button
          {...props}
          disabled={disabled}
          className={classNames(
            'color-solver-choice',
            eliminated && 'color-solver-choice--eliminated',
            Boolean(type) && `color-solver-choice--${type}`
          )}
          style={{
            ...props.style,
            backgroundColor: color
          }}
        >
          {children}
        </button>
      ) : (
        <div
          {...props}
          className={classNames(
            'color-solver-choice',
            eliminated && 'color-solver-choice--eliminated',
            Boolean(type) && `color-solver-choice--${type}`
          )}
          style={{
            ...props.style,
            backgroundColor: color
          }}
        >
          {children}
        </div>
      )}
    </Col>
  );
}
