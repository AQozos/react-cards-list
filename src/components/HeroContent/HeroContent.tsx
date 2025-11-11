import './HeroContent.css'
import SideBar from '../SideBar/SideBar'
import CardList from '../CardList/CardList'
import { useState } from 'react'
import { useCards } from '../../hooks/useCards'
import type { ICard, TSideBarCategory } from '../../types'

interface HeroContentProps {
    cardList: ICard[],
    drinkName: string,
}

export default function HeroContent({cardList, drinkName}: HeroContentProps) {
    const [category, setCategory] = useState<TSideBarCategory> ('all');
    const resultCardList = useCards(cardList, category, drinkName);
    
    return(
        <div className='hero-container'>
            <SideBar filter = {setCategory} category={category} />
            <CardList resultCardList={resultCardList} />
        </div>
    )
}