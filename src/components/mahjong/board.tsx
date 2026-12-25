import {
  useRef,
  useState,
  useCallback,
  useEffect,
  Fragment,
  useMemo
} from 'react';
import {
  Container,
  Row,
  Col,
  Alert,
  ProgressBar,
  ButtonGroup,
  Button
} from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faExclamationTriangle,
  faFloppyDisk,
  faFolderOpen,
  faHighlighter,
  faRecycle,
  faTrash
} from '@fortawesome/free-solid-svg-icons';

import MahjongTile from 'components/mahjong/tile';
import TimeViewer from 'components/timeViewer';
import {
  generateLayout,
  getTileImagePath,
  getAvailableMatches,
  isOpen,
  isMatch,
  parseGame,
  serializeGame
} from 'utils/mahjong';
import useTimer from 'hooks/useTimer';
import useBoundingBoxRef from 'hooks/useBoundingBoxRef';
import type { NodeList, PlacedTile, TileImage } from 'types';

interface MahjongBoardProps {
  images: NodeList<TileImage>;
}

export default function MahjongBoard({ images }: MahjongBoardProps) {
  const {
    elapsedTime,
    running,
    startTimer,
    stopTimer,
    toggleTimer,
    resetTimer,
    incrementTimer
  } = useTimer();
  const boardRef = useRef<HTMLDivElement>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [activeTile, setActiveTile] = useState<string | null>(null);
  const [layout, setLayout] = useState(generateLayout('turtle'));
  const matches = useMemo(() => getAvailableMatches(layout), [layout]);
  const solved = layout.length === 0;
  const failed = !solved && matches.length === 0;
  const gameOver = solved || failed;
  // the alerts shift the board, so measure it again when they change
  const boardRect = useBoundingBoxRef(boardRef, [solved, failed, loadFailed]);
  const completePct = useMemo(() => 1 - layout.length / 144, [layout]);
  const handleMatch = useCallback(
    (a: string, b: string) =>
      setLayout((prevVal) => {
        const newVal = [...prevVal];
        const aTileIdx = newVal.findIndex((tile) => tile.index === a);
        let bTileIdx = newVal.findIndex((tile) => tile.index === b);

        if (aTileIdx === -1 || bTileIdx === -1) {
          return prevVal;
        }

        const aTile = newVal[aTileIdx];
        const bTile = newVal[bTileIdx];

        if (!isMatch(aTile, bTile)) {
          return prevVal;
        }

        newVal.splice(aTileIdx, 1);
        bTileIdx = newVal.findIndex((tile) => tile.index === b);
        newVal.splice(bTileIdx, 1);

        return newVal;
      }),
    []
  );
  const handleTileClick = useCallback(
    (tile: PlacedTile) => {
      setActiveTile((prevVal) => {
        if (prevVal === tile.index) {
          return null;
        } else if (prevVal && isOpen(tile, layout)) {
          handleMatch(prevVal, tile.index);
          return null;
        } else if (isOpen(tile, layout)) {
          return tile.index;
        }

        return null;
      });
      startTimer();
    },
    [handleMatch, layout, startTimer]
  );
  const handleNew = useCallback(() => {
    setLayout(generateLayout('turtle'));
    setActiveTile(null);
    setLoadFailed(false);
    resetTimer();
    startTimer();
  }, [resetTimer, startTimer]);
  const handleSaveClick = useCallback(() => {
    const url = URL.createObjectURL(
      new Blob([serializeGame(layout, elapsedTime)], {
        type: 'application/json'
      })
    );
    const linkElement = document.createElement('a');

    linkElement.href = url;
    linkElement.download = 'mahjong.json';
    linkElement.click();
    // give the browser a chance to start the download first
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, [layout, elapsedTime]);
  const handleLoad = useCallback(
    async (file: File) => {
      try {
        const save = parseGame(await file.text());

        setLayout(save.layout);
        setActiveTile(null);
        setLoadFailed(false);
        resetTimer();
        incrementTimer(save.elapsedTime * 1000);
        startTimer();
      } catch (error) {
        console.error(error);
        setLoadFailed(true);
      }
    },
    [resetTimer, incrementTimer, startTimer]
  );
  const handleLoadClick = useCallback(() => {
    const fileElement = document.createElement('input');

    fileElement.type = 'file';
    fileElement.accept = '.json,application/json';
    fileElement.addEventListener('change', () => {
      const file = fileElement.files?.item(0);

      if (file) {
        void handleLoad(file);
      }
    });
    fileElement.click();
  }, [handleLoad]);

  useEffect(() => {
    if (gameOver && running) {
      stopTimer();
    }
  }, [gameOver, running, stopTimer]);

  return (
    <Fragment>
      <Container fluid>
        {solved && (
          <Row className="my-2">
            <Col>
              <Alert variant="success">You solved it!</Alert>
            </Col>
          </Row>
        )}
        {failed && (
          <Row className="my-2">
            <Col>
              <Alert variant="danger">Out of moves, try again!</Alert>
            </Col>
          </Row>
        )}
        {loadFailed && (
          <Row className="my-2">
            <Col>
              <Alert
                variant="danger"
                dismissible
                onClose={() => setLoadFailed(false)}
              >
                That file is not a valid mahjong save.
              </Alert>
            </Col>
          </Row>
        )}
        <Row>
          <Col xs={4}>
            <h4 className="mt-0 mb-2">Progress</h4>
          </Col>
          <Col xs={2}>
            <h4 className="mt-0 mb-2">Matches Left</h4>
          </Col>
          <Col xs={2}>
            <h4 className="mt-0 mb-2">Time</h4>
          </Col>
          <Col xs={4}>
            <h4 className="mt-0 mb-2">Options</h4>
          </Col>
        </Row>
        <Row className="d-flex align-items-center mb-4">
          <Col xs={4}>
            <ProgressBar
              variant="success"
              now={completePct * 100}
              label={`${(completePct * 100).toFixed(2)}%`}
              style={{ height: 24 }}
            />
          </Col>
          <Col xs={2}>
            <p className="mb-0">
              {matches.length}{' '}
              {matches.length === 1 && (
                <FontAwesomeIcon icon={faExclamationTriangle} color="orange" />
              )}
            </p>
          </Col>
          <Col xs={2}>
            <TimeViewer
              elapsedTime={elapsedTime}
              running={running}
              onToggle={toggleTimer}
            />
          </Col>
          <Col xs={4}>
            <ButtonGroup className="me-4">
              <Button onClick={handleNew}>
                <FontAwesomeIcon icon={faRecycle} /> New
              </Button>
              <Button onClick={handleSaveClick} disabled={!layout.length}>
                <FontAwesomeIcon icon={faFloppyDisk} /> Save
              </Button>
              <Button disabled>
                <FontAwesomeIcon icon={faTrash} /> Clear
              </Button>
              <Button onClick={handleLoadClick}>
                <FontAwesomeIcon icon={faFolderOpen} /> Load
              </Button>
              <Button onClick={() => setShowHints((prevVal) => !prevVal)}>
                <FontAwesomeIcon icon={faHighlighter} /> Hint
              </Button>
            </ButtonGroup>
          </Col>
        </Row>
      </Container>
      <div ref={boardRef} style={{ height: '100vh' }}>
        {layout.map((tile) => (
          <MahjongTile
            key={tile.index}
            tile={tile}
            x={
              tile.x * 48 -
              tile.layer * -5 +
              (boardRect?.left ?? 0) +
              (boardRect?.width ?? 0) / 2
            }
            y={tile.y * 64 - tile.layer * -5 + (boardRect?.top ?? 0)}
            active={activeTile === tile.index}
            hint={
              showHints &&
              Boolean(
                matches.some(
                  ([a, b]) => a.index === tile.index || b.index === tile.index
                )
              )
            }
            imageUrl={
              images.nodes.find((node) =>
                node.relativePath.endsWith(getTileImagePath(tile))
              )?.publicURL
            }
            onClick={handleTileClick}
          />
        ))}
      </div>
    </Fragment>
  );
}
