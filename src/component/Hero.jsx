import React from 'react';
import { PiVideoDuotone } from 'react-icons/pi';

const Hero = () => {
    return (
        <div className='flex w-10/14 mx-auto h-screen my-auto '>
            {/* Header Text */}
            <section className='flex-1 mx-auto my-auto'>
                <p className='bg-gray-600/30 text-primary-content  p-2 text-secondary rounded-full w-10/14 text-center  '>New: Al powered tools available</p>
                <h1 className='text-5xl my-2  '>Supercharge Your Digital Workflow</h1>
                <p>Access premium AI tools, design assets, templates, and productivity
                    software—all in one place. Start creating faster today.
                    Explore Products</p>
                <div className='flex gap-2 my-2'>
                    <button className='btn text-white  bg-gradient-to-r from-primary to-secondary rounded-full '>Explore Products</button>
                    <button className='btn btn-outline   rounded-full '><PiVideoDuotone />Watch Demo </button>
                    
                </div>
            </section>

            {/* Image section */}
            <section className='flex-1 mx-auto my-auto '>
                <img src="/src/assets/banner.png" alt="" />
            </section>
        </div>
    );
};

export default Hero;