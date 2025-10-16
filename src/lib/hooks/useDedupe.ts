import React from "react";

/**
 * A hook that prevents multiple rapid executions of a callback function.
 * Useful for preventing double-clicks or rapid repeated actions.
 *
 * @param timeout - The countdown period in milliseconds before the next execution is allowed (default: 350ms)
 * @returns A function that wraps the callback and manages the deduplication
 *
 * @example
 * ```tsx
 * function MyComponent() {
 *   const dedupe = useDedupe();
 *
 *   const handleSubmit = () => {
 *     // This will only execute once even if clicked multiple times rapidly
 *     dedupe(() => {
 *       submitForm();
 *     });
 *   };
 *
 *   return <Button onPress={handleSubmit}>Submit</Button>;
 * }
 * ```
 */
export const useDedupe = (timeout = 350) => {
  const canDo = React.useRef(true);

  return React.useCallback(
    (cb: () => unknown) => {
      if (canDo.current) {
        canDo.current = false;
        setTimeout(() => {
          canDo.current = true;
        }, timeout);
        cb();
        return true;
      }
      return false;
    },
    [timeout],
  );
};
