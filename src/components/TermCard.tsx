import { useContext } from 'react'
import { TermContext } from '../context/TermsContext'
import type { ITerm } from '../types/types'

const TermCard = (props: ITerm) => {
    const { title, description, id } = props
    const { deleteTerm } = useContext(TermContext)

    return (
        <div className='term-card'>
            <h2 className='term-card__title'>{title}</h2>
            <p className='term-card__description'>{description}</p>
            <button className='term-card__delete' onClick={() => deleteTerm(id)}>Удалить</button>
        </div>
    )
}

export default TermCard