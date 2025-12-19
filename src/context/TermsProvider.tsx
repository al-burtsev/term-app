import { TermContext } from './TermsContext'
import useTerm from '../hooks/useTerm'
import type { ITermsProviderProps } from '../types/types'

const TermsProvider = ({ children }: ITermsProviderProps) => {
  const {
    terms,
    newTermTitle,
    newTermDescription,
    newTermTitleInputRef,
    setNewTermTitle,
    setNewTermDescription,
    addTerm,
    deleteTerm,
  } = useTerm()

  return (
    <TermContext.Provider value={
      {
        terms,
        newTermTitle,
        newTermDescription,
        newTermTitleInputRef,
        setNewTermTitle,
        setNewTermDescription,
        addTerm,
        deleteTerm,
      }
    }>
      {children}
    </TermContext.Provider>
  )
}

export default TermsProvider