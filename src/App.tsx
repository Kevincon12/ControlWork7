import { useState } from 'react'
import './App.css'

const App = () => {
    interface Order {
        id: string;
        name: string;
        price: number;
        total: number;
    }

    const [order, setOrder] = useState<Order[]>([]);


    return (
    <>
        <div className='mainDiv'>
            <div className='orderDiv'>
                <p>Заказов нет</p>
            </div>

            <div className='menuDiv'>
                <button className='foodButton'>Hamburger</button>
                <button className='foodButton'>Coffee</button>
                <button className='foodButton'>Cheeseburger</button>
                <button className='foodButton'>Tea</button>
                <button className='foodButton'>Fries</button>
                <button className='foodButton'>Beer</button>
            </div>
        </div>
    </>
  )
};

export default App
