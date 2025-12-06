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

    const clickAndMakeOrder = (id: string, name: string, price: number) => {
        setOrder(prevOrder => {
            const existing = prevOrder.find(o => o.id === id);

            if (existing) {
                return prevOrder.map(o =>
                    o.id === id ? { ...o, quantity: o.quantity + 1 } : o
                );
            } else {
                return [...prevOrder, { id, name, price, quantity: 1 }];
            }
        });
    };


    const removeOrder = (id: string) => {
        const copyOrder = [...order].filter(o => o.id !== id);
        setOrder(copyOrder);
    }


    return (
    <>
        <div className='mainDiv'>
            <div className='orderDiv'>
                {order.length === 0 ? (
                    <p className='emptyOrder'>Order is empty. Please add something.</p>
                ) : (
                    <>
                        {order.map((order) => (
                            <div key={order.id} className='orderType'>
                                <p className='orderInfoString'>{order.name} x {order.quantity} {order.price} som</p>
                                <button
                                    type='button'
                                    className='deleteBtn'
                                    onClick={() => removeOrder(order.id)
                                }>Remove order</button>
                            </div>
                        ))}

                        <p className='totalSum'>
                            Total - {order.reduce((acc, item) => acc + item.price * item.quantity,
                            0)} som</p>
                    </>
                )
                }
            </div>

            <Menu onAdd={clickAndMakeOrder}/>
        </div>
    </>
  )
};

export default App
