import { useState } from 'react'
import './styles/style.css'
import SearchBar from './components/SearchBar/SearchBar'
import CreateDrink from './components/CreateDrink/CreateDrink'
import HeroContent from './components/HeroContent/HeroContent'
import ThemeButton from './components/ThemeButton/ThemeButton'
import { data } from './data'
import type { ICard } from './types'


function App() {
  const [cardList, setCardList] = useState<ICard[]>(data);
  const [drinkName, setDrinkName] = useState<string>('')

  const createCard = (newCard:ICard) => {
    return setCardList([...cardList, newCard])
  }

  return (
    <div className="container">
        <header className='header'>
            <ThemeButton /> 
        </header> 
      <SearchBar search={setDrinkName} drinkName={drinkName} />
      <CreateDrink create={createCard} />
      <HeroContent cardList={cardList} drinkName={drinkName} />
    </div>
  )
}

export default App
