import { useSyncExternalStore } from "react";

type State = {
  correria: boolean;
  setCorreria: (v: boolean) => void;
};

let state: State = {
  correria: false,
  setCorreria: (v: boolean) => {
    state = { ...state, correria: v };
    listeners.forEach((fn) => fn());
  },
};

const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

export function useAppStore<T>(selector: (s: State) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => selector(state),
    () => selector(state),
  );
}
