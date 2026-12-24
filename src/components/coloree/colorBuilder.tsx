import {
  Card,
  Form,
  InputGroup,
  Button,
  ButtonGroup,
  Alert,
  Row,
  Col
} from 'react-bootstrap';
import {
  faDice,
  faPlusCircle,
  faWandMagicSparkles
} from '@fortawesome/free-solid-svg-icons';
import palette from 'get-rgba-palette';
import { SketchPicker } from 'react-color';
import type { ColorResult } from 'react-color';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useState, useCallback, useMemo, useRef, Fragment } from 'react';
import type { ChangeEvent } from 'react';

import {
  createRandomPuzzle,
  createRandomColor,
  dropMinorColors,
  getRemainingPct
} from 'utils/coloree';
import { rgb } from 'd3-color';

import ColorPicker from 'components/coloree/colorPicker';
import type { ColorSlice } from 'types';

const minImageColors = 3;

interface ColorBuilderProps {
  colors: ColorSlice[];
  pieColors: ColorSlice[];
  finalColor: string;
  onSliceAdd: (color: string, pct: number) => void;
  onSoloPlayClick: () => void;
  width: number;
}

export default function ColorBuilder({
  colors,
  pieColors,
  finalColor,
  onSliceAdd,
  onSoloPlayClick,
  width
}: ColorBuilderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const maxSlicePercentage = useMemo(() => getRemainingPct(colors), [colors]);
  const [difficulty, setDifficulty] = useState(1);
  const [selectedColor, setSelectedColor] = useState(createRandomColor());
  const [slicePercentage, setSlicePercentage] = useState(
    Math.min(50, maxSlicePercentage)
  );
  const [notEnoughColors, setNotEnoughColors] = useState(false);

  const handleSliceColorChange = useCallback(
    (color: ColorResult) => setSelectedColor(color.hex),
    []
  );
  const handleSlicePctChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) =>
      setSlicePercentage(Math.round(parseFloat(e.target.value))),
    []
  );
  const handleSliceAdd = useCallback(
    () => onSliceAdd(selectedColor, slicePercentage / 100),
    [onSliceAdd, selectedColor, slicePercentage]
  );
  const handleSliceRandomize = useCallback(
    () => setSelectedColor(createRandomColor()),
    []
  );
  const handlePuzzleRandomize = useCallback(() => {
    for (const { color, pct } of createRandomPuzzle(difficulty)) {
      onSliceAdd(color, pct);
    }
  }, [onSliceAdd, difficulty]);
  const handleDifficultyChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) =>
      setDifficulty(Math.min(6, Math.max(1, parseInt(e.target.value, 10)))),
    []
  );
  const handleFileChange = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];

      setNotEnoughColors(false);

      if (!file) {
        return;
      }

      const bitmap = await createImageBitmap(file);

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');

      if (!canvas || !ctx) {
        return;
      }

      canvas.width = bitmap.width;
      canvas.height = bitmap.height;

      ctx.drawImage(bitmap, 0, 0);

      const { data } = ctx.getImageData(0, 0, bitmap.width, bitmap.height);

      const colorPalette = palette.bins(data, 5, 10, (pixels, index) => {
        const averageValue =
          pixels
            .slice(index, index + 2)
            .reduce((prev, curr) => prev + curr, 0) / 3;

        return averageValue > 80;
      });

      const imageColors = dropMinorColors(
        colorPalette.map(({ color, amount }) => ({
          color: rgb(...color).formatHex(),
          pct: amount
        }))
      );

      if (imageColors.length < minImageColors) {
        setNotEnoughColors(true);
        return;
      }

      for (const { color, pct } of imageColors) {
        onSliceAdd(color, pct);
      }
    },
    [canvasRef, onSliceAdd]
  );

  return (
    <Fragment>
      <Col xs={12} md={6}>
        <h2 className="mb-3">Singleplayer</h2>
        <Card body className="mb-3">
          <Card.Title>Generate a Puzzle</Card.Title>
          <Alert variant="info" className="my-2">
            Play a game on your own with a randomly generated puzzle!
          </Alert>
          <div className="text-end">
            <Button variant="success" onClick={onSoloPlayClick}>
              <FontAwesomeIcon icon={faWandMagicSparkles} /> Start Game
            </Button>
          </div>
        </Card>
      </Col>
      <Col xs={12} md={6}>
        <h2 className="mb-3">Multiplayer</h2>
        <Card body className="mb-3">
          <Card.Title>Generate a Puzzle</Card.Title>
          <Alert variant="info" className="my-2">
            Create a randomly generated puzzle to share with your friends!
          </Alert>
          <Form>
            <Form.Group>
              <Form.Label>Difficulty (1 - 6)</Form.Label>
              <Form.Control
                type="number"
                min={1}
                max={6}
                step={1}
                value={difficulty}
                onChange={handleDifficultyChange}
              />
            </Form.Group>
            <Form.Group className="text-end">
              <Button
                className="mt-2"
                variant="success"
                onClick={handlePuzzleRandomize}
              >
                <FontAwesomeIcon icon={faDice} /> Generate
              </Button>
            </Form.Group>
          </Form>
        </Card>
        <Card body className="mb-3">
          <Card.Title>Create a Puzzle By Hand</Card.Title>
          <div className="d-flex justify-content-center my-2">
            <ColorPicker
              diameter={Math.min(300, width / 2 - 24)}
              pieColors={pieColors}
              finalColor={finalColor}
            />
          </div>
          <Alert variant="info" className="my-2">
            Use the color picker and percentage inputs below to add colors up to
            100%. Then, share your puzzle with friends and see if you can stump
            them!
          </Alert>
          <Form>
            <Row>
              <Col xs={12} md={6} className="mb-2">
                <Form.Label>Color</Form.Label>
                <SketchPicker
                  color={selectedColor}
                  onChange={handleSliceColorChange}
                  presetColors={[]}
                  disableAlpha
                />
              </Col>
              <Col xs={12} md={6} className="mb-2">
                <Form.Label>Percentage</Form.Label>
                <InputGroup>
                  <Form.Control
                    type="number"
                    min={0}
                    max={maxSlicePercentage}
                    step={1}
                    onChange={handleSlicePctChange}
                    value={slicePercentage}
                  />
                  <InputGroup.Text>
                    of {Math.round(maxSlicePercentage)}%
                  </InputGroup.Text>
                </InputGroup>
              </Col>
            </Row>
            <Form.Group className="text-end">
              <ButtonGroup>
                <Button variant="success" onClick={handleSliceAdd}>
                  <FontAwesomeIcon icon={faPlusCircle} /> Add Color
                </Button>
                <Button variant="info" onClick={handleSliceRandomize}>
                  <FontAwesomeIcon icon={faDice} /> Randomize Color
                </Button>
              </ButtonGroup>
            </Form.Group>
          </Form>
        </Card>
        <Card body className="mb-2">
          <Card.Title>Create a Puzzle from an Image</Card.Title>
          {notEnoughColors && (
            <Alert variant="danger" className="my-2">
              There are not enough colors in this image. Please try an image
              with at least {minImageColors} distinct colors.
            </Alert>
          )}
          <Form>
            <Form.Group>
              <Form.Label>Image File</Form.Label>
              <Form.Control type="file" onChange={handleFileChange} />
            </Form.Group>
            <canvas ref={canvasRef} style={{ display: 'none' }} />
          </Form>
        </Card>
      </Col>
    </Fragment>
  );
}
