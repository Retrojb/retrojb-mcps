import { useCallback, useRef, useState } from "react";

/**
 * State that is either owned by the caller (`value` given) or by the component
 * (`defaultValue`), through one code path. The native counterpart of
 * `useControllableState` in `@retrojb/ui`, which this package does not depend
 * on.
 *
 * @public
 */
export const useControlled = <T>(
  value: T | undefined,
  defaultValue: T,
  onChange?: (next: T) => void,
): readonly [T, (next: T) => void] => {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const latest = useRef(current);
  latest.current = current;
  const set = useCallback(
    (next: T): void => {
      latest.current = next;
      if (value === undefined) setInner(next);
      onChange?.(next);
    },
    [value, onChange],
  );
  return [current, set] as const;
};
