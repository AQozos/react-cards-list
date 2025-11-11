import { useMemo } from "react";
import type { ICard, TCategory } from "../types";

export const useFilteredCards = (cardList: ICard[], category: 'all' | TCategory) => {
    const filteredList = useMemo(() => {
            if(category === 'all') return cardList;
            return cardList.filter(el => 
                (el.category === category)
            )
        }, [cardList, category])
    
        return filteredList;
}

export const useCards = (cardList: ICard[], category: 'all' | TCategory, drinkName: string) => {
    const filteredList = useFilteredCards(cardList, category)

    const resultCardList = useMemo(() => {
        return filteredList.filter(card => 
            card.name.toLowerCase().includes(drinkName.toLowerCase())
        )
    }, [filteredList, drinkName]);

    return resultCardList;
}