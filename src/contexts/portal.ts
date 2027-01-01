import { createContext } from 'react';
import type { ActionTypes } from '../state/types';
import type { PortalType } from '../types';

export type PortalStore = {
  state: Record<string, Array<PortalType>>;
  listeners: Set<(hostName: string) => void>;
};

export const PortalStateContext = createContext<PortalStore | null>(null);
export const PortalDispatchContext =
  createContext<React.Dispatch<ActionTypes> | null>(null);
