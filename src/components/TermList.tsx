import TermCard from './TermCard'
import type { ITermListProps } from '../types/types'

const TermList = ({ terms }: ITermListProps) => {
    return (
        <ul className="term-list">
            {terms.length === 0 && <p className='text-center'>Список терминов пока пуст</p>}
            {terms.map(term => <li key={term.id} className='term-list__item'><TermCard {...term} /></li>)}
        </ul>
    )
}

export default TermList