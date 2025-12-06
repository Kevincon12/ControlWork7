import { useState } from 'react'
import './App.css'
import Menu from "./components/Menu/Menu.tsx";

const App = () => {
    interface Order {
        id: string;
        name: string;
        price: number;
        quantity: number;
    }

    const [order, setOrder] = useState<Order[]>([]);

    const clickAndMakeOrder = (item: { id: string; name: string; price: number }) => {
        const newOrder = [...order];

        const foundOrder = newOrder.find((order) => order.id === item.id);
        if (foundOrder) {
            foundOrder.quantity += 1;
        } else {
            newOrder.push({...item, quantity: 1});
        }

        setOrder(newOrder);
    };

    return (
    <>
        <div className='mainDiv'>
            <div className='orderDiv'>
                <p>Заказов нет</p>
            </div>

            <Menu/>
        </div>
    </>
  )
};

export default App
