import { useRef, useState, type ChangeEvent } from 'react'
import './CreateDrink.css'
import type { ICard, TCategory } from '../../types';

interface CreateDrinkProps {
    create: (card: ICard) => void
}

export default function CreateDrink({create}: CreateDrinkProps) {
    const inputRef = useRef<HTMLInputElement | null>(null);

    const [card, setCard] = useState<ICard>({
        name: '',
        category: 'tea',
        description: '',
        src: '../../../public/no-drink.png'
    })

    return(
        <details className='create-drink'>
            <summary>Create drink</summary>
            <input 
                type="text" 
                placeholder='Name' 
                value={card.name} 
                onChange={(e: ChangeEvent<HTMLInputElement>) => 
                    setCard({...card, name: e.target.value})
                }/>
            <select 
                value={card.category} 
                onChange={(e: ChangeEvent<HTMLSelectElement>) => 
                    setCard({...card, category: e.target.value as TCategory})
                }
            >
                <option value="tea">Tea</option>
                <option value="coffee">Coffee</option>
                <option value="juice">Juice</option>
            </select>
            <textarea 
                placeholder='Description' 
                value={card.description} 
                onChange={e => setCard({...card, description: e.target.value})}
            >             
            </textarea>
            <input 
                type="file" 
                ref={inputRef}
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                    if(e.target.files?.[0]){
                        setCard({...card, src: (URL.createObjectURL(e.target.files[0]))})
                    }
                }}/>
            <button type='button' onClick={() => {
                create(card);
                inputRef.current && (inputRef.current.value='');
                setCard({name: '', category: 'tea', description: '', src: '../../../public/no-drink.png'})
            }}>Add Drink</button>
        </details>
    )
}