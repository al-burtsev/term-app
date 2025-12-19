
export interface ITerm {
  id: number | string;
  title: string;
  description: string;
};

export interface ITermListProps {
  terms: ITerm[];
}

export interface ITermContext {
  terms: ITerm[];
  newTermTitle: string;
  newTermDescription: string;
  setNewTermTitle: React.Dispatch<React.SetStateAction<string>>;
  setNewTermDescription: React.Dispatch<React.SetStateAction<string>>;
  newTermTitleInputRef: React.Ref<HTMLInputElement>;
  addTerm: (title: string, descr: string) => void;
  deleteTerm: (id: number | string) => void;
}

export interface ITermsProviderProps {
  children?: React.ReactNode;
}