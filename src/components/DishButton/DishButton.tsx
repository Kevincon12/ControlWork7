import React from 'react';

interface Props {
    id: string;
    name: string;
    price: number;
    onAdd: (id: string, name: string, price: number) => void;
}

const DishButton: React.FC<Props> = ({ id, name, price, onAdd }) => {
    return (
        <button className='foodButton' type='button' onClick={() => onAdd(id, name, price)}>
            <p className='foodTitle'>{name}</p>
            <p className='foodPrice'>Price: {price} som</p>
        </button>
    );
};

export default DishButton;