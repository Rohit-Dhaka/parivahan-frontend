import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../assets/images/logo.png'

const Navbar = () => {
    const [show, setShow] = useState(false);

    return (
        <nav className='py-5 bg-gray-100 shadow-md relative '>
            <div className="container max-w-[1140px] px-4 mx-auto">
                <div className="flex justify-between items-center">
                    <a href="#" className="text-gray-800 font-bold text-lg">
                        <img src={Logo} alt="" />
                    </a>
                    
                    <div className={`${show ? 'right-0' : 'right-[-100%]'} menulist max-lg:absolute max-lg:w-full max-lg:h-screen max-lg:bg-gray-200 max-lg:top-0 max-lg:flex max-lg:justify-center max-lg:items-center duration-300 ease-linear z-10 `}>
                        <ul className='flex gap-[40px] text-gray-700 font-medium max-lg:flex-col max-lg:items-center'>
                        <Link to='/home' className='relative hover:text-indigo-500 after:content-[""] after:block after:w-full after:h-[2px] after:bg-indigo-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-middle'>Home</Link>
                            <Link to='/trackorder' className='relative hover:text-indigo-500 after:content-[""] after:block after:w-full after:h-[2px] after:bg-indigo-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-middle'>Track your order</Link>
                            <Link to='/PrivacyPolicy' className='relative hover:text-indigo-500 after:content-[""] after:block after:w-full after:h-[2px] after:bg-indigo-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-middle'>Privacy Policy</Link>
                            <Link to='/installation' className='relative hover:text-indigo-500 after:content-[""] after:block after:w-full after:h-[2px] after:bg-indigo-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-middle'>Home Installation</Link>
                            <Link to='/footer' className='relative hover:text-indigo-500 after:content-[""] after:block after:w-full after:h-[2px] after:bg-indigo-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-middle'>Contact Us</Link>                                                       
                        </ul>
                    </div>
                    
                    <div className="menuicon max-lg:block hidden z-10 cursor-pointer" onClick={() => setShow(!show)}>
                        <div className="w-[30px] h-[20px] flex flex-col justify-between transition-transform duration-300">
                            <span className={`block h-[3px] bg-gray-800 transition-all duration-300 ${show ? 'rotate-45 translate-y-[9px]' : ''}`}></span>
                            <span className={`block h-[3px] bg-gray-800 transition-all duration-300 ${show ? 'opacity-0' : ''}`}></span>
                            <span className={`block h-[3px] bg-gray-800 transition-all duration-300 ${show ? '-rotate-45 -translate-y-[9px]' : ''}`}></span>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
