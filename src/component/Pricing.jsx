import React from 'react';

const Pricing = () => {
    return (
        <div className='w-10/12  mx-auto lg:mt-15 '>
            <h1 className='text-3xl text-center  font-bold'>Simple, Transparent Pricing</h1>
            <p className='text-sm   text-center mb-5  '> Choose the plan that fits your needs. Upgrade or downgrade anytime.</p>

            <section className='grid lg:grid-cols-3 gap-4 '>
                {/* Card */}
                <div className='grid lg:grid-cols-3 gap-4 '>
                    <div className='  rounded-md bg-gray-100  p-2   text-left  lg:w-68  '>

                        <div className='py-3 px-5 '>

                            <h1 className='text-2xl font-bold  '>Starter </h1>
                            <p className='text-sm my-1  '>Perfect for getting started</p>
                            <h1 className='text-2xl font-bold'>$0/<span className='text-sm '>Month</span> </h1>

                            {/* True icon with text */}
                            <div className='text-sm my-1'>
                                <p>↪️ Access to 10 free tools </p>
                                <p>↪️ Basic Templetes </p>
                                <p>↪️ Community Supports</p>
                                <p>↪️ 1 Project Par Manth</p>
                            </div>
                        </div>
                        <button className='btn  w-10/12  bg-gradient-to-r from-primary to-secondary text-white   mx-auto flex rounded-full   '>Get Start Free</button>
                    </div>
                </div>

                <div className='grid lg:grid-cols-3 gap-4 '>
                    <div className='  rounded-md bg-gray-100  p-2   text-left  lg:w-68  '>

                        <div className='py-3 px-5 '>

                            <h1 className='text-2xl font-bold  '>Starter </h1>
                            <p className='text-sm my-1  '>Perfect for getting started</p>
                            <h1 className='text-2xl font-bold'>$0/<span className='text-sm '>Month</span> </h1>

                            {/* True icon with text */}
                            <div className='text-sm my-1'>
                                <p>↪️ Access to 10 free tools </p>
                                <p>↪️ Basic Templetes </p>
                                <p>↪️ Community Supports</p>
                                <p>↪️ 1 Project Par Manth</p>
                            </div>
                        </div>
                        <button className='btn  w-10/12  bg-gradient-to-r from-primary to-secondary text-white   mx-auto flex rounded-full   '>Get Start Free</button>
                    </div>
                </div>

                <div className='grid lg:grid-cols-3 gap-4 '>
                    <div className='  rounded-md bg-gray-100  p-2   text-left  lg:w-68  '>

                        <div className='py-3 px-5 '>

                            <h1 className='text-2xl font-bold  '>Starter </h1>
                            <p className='text-sm my-1  '>Perfect for getting started</p>
                            <h1 className='text-2xl font-bold'>$0/<span className='text-sm '>Month</span> </h1>

                            {/* True icon with text */}
                            <div className='text-sm my-1'>
                                <p>↪️ Access to 10 free tools </p>
                                <p>↪️ Basic Templetes </p>
                                <p>↪️ Community Supports</p>
                                <p>↪️ 1 Project Par Manth</p>
                            </div>
                        </div>
                        <button className='btn  w-10/12  bg-gradient-to-r from-primary to-secondary text-white   mx-auto flex rounded-full   '>Get Start Free</button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Pricing;