import { useCallback } from 'react';
import useLocalStorageState from 'use-local-storage-state';

import { convert } from 'utils/units';
import type { ScaleEntry, ScaleResult } from 'types';

const calculate = (entry: ScaleEntry, denominator: number): ScaleResult => ({
  ...entry,
  result:
    convert(entry.value).from(entry.unit).to(entry.targetUnit) *
    (1 / denominator)
});

export default function useScaleHistory() {
  const [denominator, setDenominator] = useLocalStorageState('denominator', {
    defaultValue: 1
  });
  const [entries, setEntries] = useLocalStorageState<ScaleResult[]>('entries', {
    defaultValue: []
  });
  const clearEntries = useCallback(() => setEntries([]), [setEntries]);
  const pushEntry = useCallback(
    (entry: ScaleEntry) =>
      setEntries((original) => [...original, calculate(entry, denominator)]),
    [setEntries, denominator]
  );
  const updateDenominator = useCallback(
    (value: number) => {
      setEntries((original) =>
        original.map((entry) => calculate(entry, value))
      );
      setDenominator(value);
    },
    [setEntries, setDenominator]
  );

  return { entries, denominator, pushEntry, clearEntries, updateDenominator };
}
