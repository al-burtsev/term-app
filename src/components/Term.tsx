import { useContext } from 'react'
import { TermContext } from '../context/TermsContext'
import TermForm from './TermForm'
import TermList from './TermList'

const Term = () => {
  const { terms } = useContext(TermContext)

  return (
    <div className="dictionary-app">
      <h1 className="dictionary-app__header">Словарь</h1>

      <TermForm />
      <TermList terms={terms} />

    </div>
  )
}

export default Term