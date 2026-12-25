import Prism from 'prismjs';
import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { format, parseISO } from 'date-fns';
import { Container, Row, Col } from 'react-bootstrap';

import Layout from 'components/layout';

interface ArticleContainerProps {
  title: string;
  description?: string | null;
  date?: string | null;
  children: ReactNode;
}

export default function ArticleContainer({
  title,
  description,
  date,
  children
}: ArticleContainerProps) {
  useEffect(() => {
    Prism.manual = true;
    Prism.highlightAll();
  }, []);

  return (
    <Layout title={title} description={description}>
      <Container>
        <Row>
          <Col md="12" className="mb-2">
            <h1>{title}</h1>
            {date && (
              <h4>Published on {format(parseISO(date), 'yyyy-MM-dd')}</h4>
            )}
          </Col>
          <hr />
          <Col xs={12}>{children}</Col>
        </Row>
      </Container>
    </Layout>
  );
}
