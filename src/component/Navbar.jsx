import React from 'react';
import { TiShoppingCart } from 'react-icons/ti';

const Navbar = () => {
    return (
        <div className="navbar bg-base-600  shadow-sm lg:px-15 ">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <li><a>Product</a></li>
                        <li><a>Feature</a></li>
                        <li><a>Pricing</a></li>
                        <li><a>Testimonials</a></li>
                        <li><a>FAQ</a></li>


                    </ul>
                </div>
                <a className="lg:text-3xl text-xl  font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary py-1 ">DigiTools</a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    <li><a>Product</a></li>
                    <li><a>Feature</a></li>
                    <li><a>Pricing</a></li>
                    <li><a>Testimonials</a></li>
                    <li><a>FAQ</a></li>

                </ul>
            </div>
            <div className="navbar-end flex gap-5  ">
                <TiShoppingCart className='text-3xl' />
                <a className="btn rounded-full bg-gradient-to-r from-primary to-secondary text-white   ">Button</a>
            </div>
        </div>
    );
};

export default Navbar;