import React from 'react';
import { CgProfile } from 'react-icons/cg';

const GetStart = () => {
    return (
        <div className='w-10/12 mx-auto lg:my-10 text-center lg:mt-30 mt-15   '>
            <h1 className='text-3xl font-bold   '>Get Started in 3 Steps</h1>
            <p className='mb-3 '>Start using premium digital tools in minutes, not hours.</p>

            {/* Cart */}
            <section className='grid lg:grid-cols-3 gap-5    '>
                <div className=' bg-base-300 py-8 px-10 rounded-sm   flex flex-col justify-center items-center  '>
                    <img className='p-3 rounded-full bg-gray-300 ' src="user.png" alt="" />
                    <h1 className='text-xl font-bold '>Create Account </h1>
                    <p>Sign up for free in seconds. No credit card required to get started.</p>
                </div>
                <div className='bg-base-300 py-8 px-10 rounded-sm   flex flex-col justify-center items-center  '>
                    <img className='p-3 rounded-full bg-gray-300 ' src="package.png" alt="" />
                    <h1 className='text-xl font-bold '>Choose Products </h1>
                    <p>Browse our catalog and select the tools that fit your needs.</p>
                </div>
                <div className='bg-base-300 py-8 px-10 rounded-sm   flex flex-col justify-center items-center  '>
                    <img className='p-3   rounded-full bg-gray-300 ' src="rocket.png" alt="" />
                    <h1 className='text-xl font-bold '>Start Creating </h1>
                    <p>Download and start using your premium tools immediately.</p>
                </div>
            </section>
        </div>
    );
};

export default GetStart;