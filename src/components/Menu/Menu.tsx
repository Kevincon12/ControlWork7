import React from 'react';
import DishButton from "../DishButton/DishButton.tsx";

const menuMassive = [
    {id: 'burger', name: 'Hamburger', price: 200},
    {id: 'coffee', name: 'Coffee', price: 100},
    {id: 'cheeseburger', name: 'Cheeseburger', price: 220},
    {id: 'tea', name: 'Tea', price: 60},
    {id: 'fries', name: 'Fries', price: 80},
    {id: 'beer', name: 'Beer', price: 120},
]

interface MenuProps {
    onAdd: (id: string, name: string, price: number) => void;
}


const Menu: React.FC<MenuProps> = ({onAdd}) => {
    return (
        <div className='menuDiv'>
            {menuMassive.map(dish => (
                <DishButton
                    key={dish.id}
                    id={dish.id}
                    name={dish.name}
                    price={dish.price}
                    onAdd={onAdd}
                />
            ))}
        </div>
    );
};

export default Menu;

