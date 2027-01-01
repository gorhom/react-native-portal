import { useContext, useEffect, useReducer } from 'react';
import { PortalStateContext } from '../contexts/portal';

export const usePortalState = (hostName: string) => {
  const store = useContext(PortalStateContext);

  if (store === null) {
    throw new Error(
      "'PortalStateContext' cannot be null, please add 'PortalProvider' to the root component."
    );
  }

  const [, rerender] = useReducer((count: number) => count + 1, 0);
  // Portals added before this runs are picked up when PortalHost registers
  // itself, right after this effect.
  useEffect(() => {
    const listener = (changedHostName: string) => {
      if (changedHostName === hostName) {
        rerender();
      }
    };
    store.listeners.add(listener);
    return () => {
      store.listeners.delete(listener);
    };
  }, [store, hostName]);

  return store.state[hostName] || [];
};
