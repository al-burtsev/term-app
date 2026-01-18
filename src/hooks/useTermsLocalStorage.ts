import type { ITermListProps } from '../types/types'
const useTermsLocalStorage = () => {
    const savedTerms = localStorage.getItem('terms')

    const saveTerms = (terms: ITermListProps) => {
        localStorage.setItem('terms', JSON.stringify(terms))
    }

    return {
        savedTerms: savedTerms ? JSON.parse(savedTerms) : null,
        saveTerms
    }
}

export default useTermsLocalStorage