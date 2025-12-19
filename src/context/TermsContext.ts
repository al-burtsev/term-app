import { createContext } from 'react';
import type { ITermContext } from '../types/types';

const defaultTermContext: ITermContext = {
  terms: [],
  deleteTerm: () => { },
  newTermTitle: '',
  newTermDescription: '',
  setNewTermTitle: () =>{},
  setNewTermDescription: () => { },
  newTermTitleInputRef: null,
  addTerm: () => {},
};

export const TermContext = createContext<ITermContext>(defaultTermContext);