import { useState } from 'react'
import './App.css'
import Menu from "./components/Menu/Menu.tsx";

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

            <Menu />
        </div>
    </>
  )
};

export default App
