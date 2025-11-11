import './SearchBar.css'
import { type ChangeEvent } from 'react'

interface SearchBarProps {
    search: (str: string) => void,
    drinkName: string,
}

export default function SearchBar({search, drinkName}: SearchBarProps) {

    return(
        <input 
            type="text" 
            placeholder="Search drinks" 
            className='search-bar'
            value={drinkName}
            onChange={(e: ChangeEvent<HTMLInputElement>) => 
                search(e.target.value)
            }
        />
    )
}