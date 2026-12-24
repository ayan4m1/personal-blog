import Prism from 'prismjs';
import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { format, parseISO } from 'date-fns';
import { Container, Row, Col } from 'react-bootstrap';

import Layout from 'components/layout';
import type { ArticleFrontmatter } from 'types';

const formatDate = (date: string) => format(parseISO(date), 'MMMM dd, yyyy');

interface ArticleContainerProps extends Omit<ArticleFrontmatter, 'path'> {
  children: ReactNode;
}

export default function ArticleContainer({
  title,
  description,
  date,
  editDate,
  children
}: ArticleContainerProps) {
  useEffect(() => {
    Prism.manual = true;
    Prism.highlightAll();
  }, []);

  return (
    <Layout title={title} description={description}>
      <Container className="article-container">
        <Row>
          <Col md="12" className="mb-2">
            <h1>{title}</h1>
            {date && <h4>Published on {formatDate(date)}</h4>}
            {editDate && <h4>Edited on {formatDate(editDate)}</h4>}
          </Col>
          <hr />
          <Col xs={12}>{children}</Col>
        </Row>
      </Container>
    </Layout>
  );
}
