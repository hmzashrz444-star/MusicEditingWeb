import React from 'react'

const GradientAuthBorder = ({ children }) => {
    return (
        <div className='flex h-screen items-center justify-center'>
            <div className={`w-[33.3%]  relative `}>
                <div className={`z-10 relative w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1a042d] from-5%  via-[#1a042d] via-5% to-black to-50% rounded-[20px] py-7`}>
                    {children}
                </div>
                <div className="absolute -inset-[1px] bg-gradient-to-br from-gradientBlue0 via-gradientIndigo50 to-gradientPurple100  rounded-[20px]"></div>
            </div>
        </div>
    )
}

export default GradientAuthBorder