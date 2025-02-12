import React from 'react'

const Footer = () => {
    let currentyear = new Date().getFullYear();
    return (
        <footer className="bg-gray-800 text-white py-6">
            <div className="container max-w-[1140px] px-4 mx-auto text-center">
                <h5 className='text-lg font-semibold'>© {currentyear} VIP Number Plates. All Rights Reserved.</h5>                        
                <h6 className='text-sm mt-2'>
                    Contact: <a href="tel:+123456789" className="text-green-400 hover:underline">9812706391</a> | 
                    Email: <a href="mailto:support@vipplates.com" className="text-green-400 hover:underline">support@vipplates.com</a>
                </h6>
            </div>
        </footer>
    )
}

export default Footer
