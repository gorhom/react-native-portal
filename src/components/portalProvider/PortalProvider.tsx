import React, { memo, useCallback, useState } from 'react';
import { PortalHost } from '../portalHost/PortalHost';
import {
  PortalDispatchContext,
  PortalStateContext,
} from '../../contexts/portal';
import type { PortalStore } from '../../contexts/portal';
import { INITIAL_STATE } from '../../state/constants';
import { reducer } from '../../state/reducer';
import type { ActionTypes } from '../../state/types';
import type { PortalProviderProps } from './types';

const PortalProviderComponent = ({
  rootHostName = 'root',
  shouldAddRootHost = true,
  children,
}: PortalProviderProps) => {
  // The context value never changes: state in it would make React look for
  // consumers in the whole app on every portal update.
  const [store] = useState<PortalStore>(() => ({
    state: INITIAL_STATE,
    listeners: new Set(),
  }));
  const dispatch = useCallback(
    (action: ActionTypes) => {
      store.state = reducer(store.state, action);
      store.listeners.forEach(listener => listener(action.hostName));
    },
    [store]
  );
  return (
    <PortalDispatchContext.Provider value={dispatch}>
      <PortalStateContext.Provider value={store}>
        {children}
        {shouldAddRootHost && <PortalHost name={rootHostName} />}
      </PortalStateContext.Provider>
    </PortalDispatchContext.Provider>
  );
};

export const PortalProvider = memo(PortalProviderComponent);
PortalProvider.displayName = 'PortalProvider';
