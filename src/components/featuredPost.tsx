import { format, parseISO } from 'date-fns';
import { Link } from 'gatsby';
import { Row, Col } from 'react-bootstrap';
import type { ReactNode } from 'react';

import type { ArticleFrontmatter } from 'types';

interface FeaturedPostProps extends Pick<
  ArticleFrontmatter,
  'date' | 'path' | 'title'
> {
  image?: ReactNode;
  excerpt?: string;
}

export default function FeaturedPost({
  image,
  date,
  path,
  title,
  excerpt
}: FeaturedPostProps) {
  return (
    <Row>
      <Col md={1}></Col>
      <Col md={5}>{image}</Col>
      <Col md={5}>
        <div className="mt-5">
          <Link to={path}>
            <h5>{title}</h5>
          </Link>
          {date && <p>Published on {format(parseISO(date), 'yyyy-MM-dd')}</p>}
          {Boolean(excerpt) && <p>{excerpt}</p>}
        </div>
      </Col>
      <Col md={1}></Col>
    </Row>
  );
}
