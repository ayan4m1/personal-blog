import { useEffect, useState } from 'react';
import type { DependencyList, RefObject } from 'react';

export default function useBoundingBoxRef(
  ref: RefObject<HTMLElement | null>,
  dependencies: DependencyList = []
) {
  const [rect, setRect] = useState<DOMRect | null>(null);

  useEffect(() => {
    if (ref.current) {
      setRect(ref.current.getBoundingClientRect());
    }
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, ...dependencies]);

  return rect;
}
