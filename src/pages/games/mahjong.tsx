import { graphql } from 'gatsby';
import type { PageProps } from 'gatsby';
import { Container, Row, Col } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import Layout from 'components/layout';
import MahjongBoard from 'components/mahjong/board';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import type { NodeList, TileImage } from 'types';

interface MahjongPageData {
  images: NodeList<TileImage>;
}

export default function MahjongPage({ data }: PageProps<MahjongPageData>) {
  const { images } = data;

  return (
    <Layout title="Mahjong" description="Play Mahjong solitaire!">
      <Container>
        <Row>
          <Col>
            <h1>
              <FontAwesomeIcon icon={faStar} /> Mahjong
            </h1>
          </Col>
        </Row>
        <Row>
          <Col>
            <MahjongBoard images={images} />
          </Col>
        </Row>
      </Container>
    </Layout>
  );
}

export const pageQuery = graphql`
  query {
    images: allFile(
      filter: { absolutePath: { regex: "/.*images/mahjong/.*\\.svg/" } }
    ) {
      nodes {
        relativePath
        publicURL
      }
    }
  }
`;
