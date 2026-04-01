import React from 'react';
import { PiVideoDuotone } from 'react-icons/pi';
import TrustedCard from './TrustedCard';

const Hero = () => {
    return (
        <>
            <div className='lg:flex lg:w-10/14 w-12/14 mx-auto lg:h-screen my-auto '>
                {/* Header Text */}
                <section className='flex-1 mx-auto my-auto'>
                    <p className='bg-gray-600/30 text-primary-content  p-2 text-secondary rounded-full lg:w-10/14 text-center lg:mt-0 mt-10  '>New: Al powered tools available</p>
                    <h1 className='lg:text-5xl text-3xl my-2 font-bold '>Supercharge Your Digital Workflow</h1>
                    <p>Access premium AI tools, design assets, templates, and productivity
                        software—all in one place. Start creating faster today.
                        Explore Products</p>
                    <div className='flex gap-1 my-2 mx-auto'>
                        <button className='btn text-white  bg-gradient-to-r from-primary to-secondary rounded-full '>Explore Products</button>
                        <button className='btn btn-outline   rounded-full '><PiVideoDuotone />Watch Demo </button>

                    </div>
                </section>

                {/* Image section */}
                <section className='flex-1 mx-auto my-auto  '>
                    <img src="/src/assets/banner.png" alt="" />
                </section>
            </div>
            <TrustedCard />

        </>
    );
};

export default Hero;