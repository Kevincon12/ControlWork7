import React from 'react';

interface Props {
    id: string;
    name: string;
    price: number;
}

const DishButton: React.FC<Props> = ({ name, price }) => {
    return (
        <button className='foodButton'>
            <p className='foodTitle'>{name}</p>
            <p className='foodPrice'>Price: {price} som</p>
        </button>
    );
};

export default DishButton;