import { useFormik } from 'formik';
import { uniqueId } from 'lodash-es';

import { isLengthUnit } from 'utils/units';
import type { ScaleEntry, ScaleFormValues } from 'types';

const convertRegex = /([\d.-]+)\s+(\w+)\s+in\s+(\w+)/;

export default function useScaleForm(
  onHistoryPush: (entry: ScaleEntry) => void
) {
  return useFormik<ScaleFormValues>({
    initialValues: {
      conversion: ''
    },
    onSubmit: (vals, { setFieldError }) => {
      const match = vals.conversion.match(convertRegex);

      if (match) {
        const [, rawValue, unit, targetUnit] = match;

        if (!rawValue || !unit || !targetUnit) {
          return setFieldError('conversion', 'Could not parse input.');
        }

        if (!isLengthUnit(unit)) {
          return setFieldError('conversion', `Unsupported unit ${unit}`);
        }

        if (!isLengthUnit(targetUnit)) {
          return setFieldError(
            'conversion',
            `Cannot convert ${unit} to ${targetUnit}`
          );
        }

        const value = parseFloat(rawValue);

        if (isNaN(value)) {
          return setFieldError('conversion', `Could not parse value.`);
        }

        onHistoryPush({
          id: uniqueId(),
          unit,
          targetUnit,
          value
        });
      } else {
        const [rawValue, unit] = vals.conversion.split(/\s+/);

        if (!rawValue || !unit) {
          return setFieldError('conversion', 'Could not parse input.');
        }

        const value = parseFloat(rawValue);

        if (isNaN(value)) {
          return setFieldError('conversion', `Could not parse value.`);
        }

        if (!isLengthUnit(unit)) {
          return setFieldError('conversion', `Unsupported unit ${unit}`);
        }

        onHistoryPush({
          id: uniqueId(),
          unit,
          targetUnit: unit,
          value
        });
      }
    }
  });
}
