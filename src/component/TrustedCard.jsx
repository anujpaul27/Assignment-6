import React from 'react';

const TrustedCard = () => {
    return (
        <div className='lg:h-40 h-20 text-white bg-gradient-to-r from-primary to-secondary text-white  my-auto  mx-auto flex justify-around  bg-primary '>
            <div className='my-auto '>
                <h1 className='lg:text-5xl text-2xl font-bold'>50K+</h1>
                <p>Active User</p>
            </div>

            <div className='my-auto'>
                <h1 className='lg:text-5xl text-2xl font-bold'>200</h1>
                <p>Premium Tools </p>
            </div>

            <div className='my-auto '>
                <h1 className='lg:text-5xl text-2xl font-bold'>4.9</h1>
                <p>Rating</p>
            </div>

        </div>
    );
};

export default TrustedCard;