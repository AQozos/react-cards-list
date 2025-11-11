import './CardList.css'
import Card from '../Card/Card'
import type { ICard } from '../../types'

interface CardListProps {
    resultCardList: ICard[]
}

export default function CardList({resultCardList}: CardListProps) {

    return(
        <>
            {resultCardList.length ?
                <section className='card-list'>
                {
                    resultCardList.map(card =>
                        <Card key={card.name + Date.now()} card={card} />
                    )
                }
                </section>
            :
                <h2>Card isn't finded</h2>
            }
        </>
    )
}