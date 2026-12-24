import { useCallback, useSyncExternalStore } from 'react';

export const queryMatches = (query: string) =>
  typeof window !== 'undefined' && window.matchMedia(query).matches;

export default function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);

      list.addEventListener('change', onChange);

      return () => list.removeEventListener('change', onChange);
    },
    [query]
  );

  // the server snapshot is also used while hydrating, so the first client render
  // always matches the prerendered HTML
  return useSyncExternalStore(
    subscribe,
    () => queryMatches(query),
    () => false
  );
}
