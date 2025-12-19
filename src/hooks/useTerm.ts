import { useState, useEffect, useRef } from 'react'
import useTermsLocalStorage from './useTermsLocalStorage'
import type { ITerm } from '../types/types'

const useTerm = () => {
    const {
        savedTerms,
        saveTerms
    } = useTermsLocalStorage()

    const [terms, setTerms] = useState<ITerm[]>(() => savedTerms ?? [])
    const [newTermTitle, setNewTermTitle] = useState('')
    const [newTermDescription, setNewTermDescription] = useState('')

    const newTermTitleInputRef = useRef<HTMLInputElement>(null)

    const focusTermTitleInput = () => {
        if (newTermTitleInputRef.current) {
            newTermTitleInputRef.current.focus()
        }
    }

    const addTerm = (title: string, description: string = '') => {
        const newTerm = {
            id: crypto?.randomUUID() ?? Date.now().toString(),
            title,
            description,
        }

        setTerms((prevTerms) => [...prevTerms, newTerm])
        setNewTermTitle('')
        setNewTermDescription('')
        focusTermTitleInput()
    }

    const deleteTerm = (id: number | string) => setTerms(terms.filter((term) => term.id !== id))


    useEffect(() => {
        saveTerms(terms)
    }, [terms, saveTerms])

    useEffect(() => {
        focusTermTitleInput()
    }, [])


    return {
        terms,
        newTermTitle,
        newTermDescription,
        newTermTitleInputRef,
        setNewTermTitle,
        setNewTermDescription,
        addTerm,
        deleteTerm,
    }
}

export default useTerm