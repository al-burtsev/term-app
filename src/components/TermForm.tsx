import { useContext, type FormEvent } from 'react'
import { TermContext } from '../context/TermsContext'

const TermForm = () => {
    const { newTermTitle, newTermDescription, setNewTermTitle, setNewTermDescription, addTerm, newTermTitleInputRef } = useContext(TermContext)

    const inputHanler = (setter: React.Dispatch<React.SetStateAction<string>>) => (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value
        setter(value)
    }

    const submitHandler = (event: FormEvent) => {
        event.preventDefault()
        addTerm(newTermTitle, newTermDescription)
    }

    return (
        <form id="add-description" className="form" onSubmit={submitHandler}>
            <h2 className="form__title">Новый термин</h2>

            <label className="form-field">
                <span className="form-field__label">Термин</span>
                <input className="form-field__input"
                    name="title"
                    type="text"
                    required
                    value={newTermTitle}
                    ref={newTermTitleInputRef}
                    onInput={inputHanler(setNewTermTitle)} />
            </label>

            <label className="form-field">
                <span className="form-field__label">Значение</span>
                <input className="form-field__input"
                    name="description"
                    type="text"
                    value={newTermDescription}
                    onInput={inputHanler(setNewTermDescription)}
                />
            </label>

            <button className="form-button" type="submit">Запомнить</button>
        </form>
    )
}

export default TermForm