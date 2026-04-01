import React from 'react';

const Pricing = () => {
    return (
        <div className='w-10/12  mx-auto lg:mt-25 mt-15  '>
            <h1 className='lg:text-3xl text-2xl  text-center  font-bold'>Simple, Transparent Pricing</h1>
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
                    <div className=' bg-gradient-to-r from-primary to-secondary text-white  rounded-md bg-gray-100  p-2   text-left  lg:w-68  '>

                        <div className='py-3 px-5 '>

                            <h1 className='text-2xl font-bold  '>Pro </h1>
                            <p className='text-sm my-1  '>Best for professionals</p>
                            <h1 className='text-2xl font-bold'>$29/<span className='text-sm font-normal  '>Month</span> </h1>

                            {/* True icon with text */}
                            <div className='text-sm my-1'>
                                <p>↪️ Access to all premium tools </p>
                                <p>↪️ Basic Templetes </p>
                                <p>↪️ Priory Supports</p>
                                <p>↪️ Unlimited Project </p>
                                <p>↪️ Cloud sync</p>
                                <p>↪️ Advanced analytics</p>
                            </div>
                        </div>
                        <button className='btn  w-10/12  bg-gradient-to-r from-primary to-secondary text-white   mx-auto flex rounded-full   '>Start Pro Trial</button>
                    </div>
                </div>

                <div className='grid lg:grid-cols-3 gap-4 '>
                    <div className='  rounded-md bg-gray-100  p-2   text-left  lg:w-68  '>

                        <div className='py-3 px-5 '>

                            <h1 className='text-2xl font-bold  '>Enterprise </h1>
                            <p className='text-sm my-1  '>For teams and businesses</p>
                            <h1 className='text-2xl font-bold'>$99/<span className='text-sm font-normal '>Month</span> </h1>

                            {/* True icon with text */}
                            <div className='text-sm my-1'>
                                <p>↪️ Everything in Pro </p>
                                <p>↪️ Team collaboration </p>
                                <p>↪️ Custom integrations</p>
                                <p>↪️ Dedicated support</p>
                                <p>↪️ SLA guarantee</p>
                                <p>↪️ Custom branding</p>
                            </div>
                        </div>
                        <button className='btn  w-10/12  bg-gradient-to-r from-primary to-secondary text-white   mx-auto flex rounded-full   '>Contact Sales</button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Pricing;