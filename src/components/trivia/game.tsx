import { graphql } from 'gatsby';
import type { PageProps } from 'gatsby';
import classNames from 'classnames';
import { Fragment, useMemo, useState } from 'react';
import { Button, Container, Row, Col } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faEnvelopeOpen,
  faFastForward
} from '@fortawesome/free-solid-svg-icons';

import Layout from 'components/layout';
import type {
  NodeList,
  TriviaCategory,
  TriviaQuestion,
  TriviaShow
} from 'types';

interface TriviaGameData {
  show: NodeList<TriviaShow>;
}

export default function TriviaGame({ data }: PageProps<TriviaGameData>) {
  const { show } = data;
  const [node] = show.nodes;
  const { showNumber, questions } = node;

  const getCategories = (questions: TriviaShow['questions']) => {
    const categories: TriviaCategory[] = [];

    for (const rawQuestion of questions) {
      if (rawQuestion.round !== 'Jeopardy!') {
        continue;
      }

      const question: TriviaQuestion = {
        ...rawQuestion,
        value: parseInt(rawQuestion.value.replace(/[$,]/g, ''), 10)
      };
      const category = categories.find(
        ({ name }) => name === question.category
      );

      if (category) {
        category.questions.push(question);
      } else {
        categories.push({ name: question.category, questions: [question] });
      }
    }

    return categories;
  };

  // const [categories, setCategories] = useState<TriviaCategory[]>([]);
  const categories = useMemo(() => getCategories(questions), [questions]);
  const [answered, setAnswered] = useState<ReadonlySet<string>>(new Set());
  const [selectedQuestion, setSelectedQuestion] =
    useState<TriviaQuestion | null>(null);
  const [revealed, setRevealed] = useState(false);

  return (
    <Layout title="Trivia Game">
      <Container>
        <Row>
          <h1>Trivia - Show {showNumber}</h1>
        </Row>
        <Row>
          {selectedQuestion && (
            <Col xs={12} className="trivia-question">
              <Container fluid>
                <Row>
                  <Col>
                    <p
                      dangerouslySetInnerHTML={{
                        __html: selectedQuestion.question
                      }}
                    ></p>
                  </Col>
                </Row>
                {revealed ? (
                  <Fragment>
                    <Row>
                      <Col>
                        <p>Answer: {selectedQuestion.answer}</p>
                      </Col>
                    </Row>
                    <Row>
                      <Col>
                        <Button
                          variant="success"
                          onClick={() => {
                            if (selectedQuestion) {
                              setAnswered((prev) =>
                                new Set(prev).add(selectedQuestion.question)
                              );
                            }
                            setSelectedQuestion(null);
                            setRevealed(false);
                          }}
                        >
                          <FontAwesomeIcon icon={faFastForward} /> Proceed
                        </Button>
                      </Col>
                    </Row>
                  </Fragment>
                ) : (
                  <Row>
                    <Col>
                      <Button
                        variant="warning"
                        className="text-dark"
                        onClick={() => setRevealed(true)}
                      >
                        <FontAwesomeIcon icon={faEnvelopeOpen} /> Reveal
                      </Button>
                    </Col>
                  </Row>
                )}
              </Container>
            </Col>
          )}
          {!selectedQuestion &&
            categories.map(({ name, questions }) => (
              <Col key={name}>
                <Row>
                  <Col xs={12} className="trivia-category">
                    {name}
                  </Col>
                  {questions.map((question, index) => (
                    <Col
                      xs={12}
                      key={index}
                      className={classNames('trivia-card')}
                      onClick={() => setSelectedQuestion(question)}
                    >
                      {!answered.has(question.question) && `$${question.value}`}
                    </Col>
                  ))}
                </Row>
              </Col>
            ))}
        </Row>
      </Container>
    </Layout>
  );
}

export const pageQuery = graphql`
  query ($showNumber: String!) {
    show: allShowsJson(
      filter: { showNumber: { eq: $showNumber } }
      sort: [{ questions: { category: ASC } }, { questions: { value: ASC } }]
    ) {
      nodes {
        showNumber
        questions {
          round
          category
          value
          question
          answer
        }
      }
    }
  }
`;
