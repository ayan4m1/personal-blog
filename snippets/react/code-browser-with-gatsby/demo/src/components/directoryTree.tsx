import { Fragment, useState } from 'react';
import { Row, Col, Nav } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFolder,
  faCaretDown,
  faCaretRight,
  faFile
} from '@fortawesome/free-solid-svg-icons';

import type { Snippet, SnippetDirectory } from '../hooks/useSnippets';

const getFileName = (path: string) => path.substring(path.lastIndexOf('/') + 1);

interface DirectoryTreeProps {
  activeDocument: string | null;
  node: Snippet | SnippetDirectory;
  level?: number;
}

export default function DirectoryTree({
  activeDocument,
  node,
  level = 0
}: DirectoryTreeProps) {
  const { path } = node;
  const isFile = !('files' in node);
  const entries = isFile ? [] : [...node.children, ...node.files];

  const [expanded, setExpanded] = useState(level === 0);

  return (
    <Fragment>
      <Row
        onClick={isFile ? undefined : () => setExpanded((prevVal) => !prevVal)}
      >
        <Col xs={1}>
          {!isFile && (
            <FontAwesomeIcon icon={expanded ? faCaretDown : faCaretRight} />
          )}
        </Col>
        <Col xs={11} style={level > 0 ? { paddingLeft: (level + 1) * 12 } : {}}>
          <Nav.Item
            className={activeDocument === path ? 'text-primary' : undefined}
          >
            <Nav.Link eventKey={isFile ? path : undefined}>
              <FontAwesomeIcon
                icon={isFile ? faFile : faFolder}
                className="me-1"
              />{' '}
              {path ? getFileName(path) : '.'}
            </Nav.Link>
          </Nav.Item>
        </Col>
      </Row>
      {expanded &&
        entries.map((child) => (
          <DirectoryTree
            key={child.path}
            node={child}
            level={level + 1}
            activeDocument={activeDocument}
          />
        ))}
    </Fragment>
  );
}
