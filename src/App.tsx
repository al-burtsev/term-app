import Term from "./components/Term"
import TermsProvider  from './context/TermsProvider'

function App() {
  
  return (
    <TermsProvider>
      <Term />
    </TermsProvider>
  )
}

export default App
