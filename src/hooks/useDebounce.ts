import { useState } from 'react';
import { debounce } from 'lodash-es';

export default function useDebounce<Args extends unknown[]>(
  handler: (...args: Args) => void
) {
  const [debounced] = useState(() => debounce(handler, 250));

  return debounced;
}
