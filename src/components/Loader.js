import React from 'react'

const Loader = () => {
    return (
        <div className='absolute bg-black bg-opacity-70 flex items-center justify-center left-0 top-0 z-50 w-full h-screen'>
            <div className="flex space-x-2">
                <div className="dot1 w-4 h-4 bg-gradient-to-r from-gradientBlue0 to-gradientPurple100 rounded-full animate-bounce"></div>
                <div className="dot2 w-4 h-4 bg-gradient-to-r from-gradientBlue0 to-gradientPurple100 rounded-full animate-bounce animation-delay-200"></div>
                <div className="dot3 w-4 h-4 bg-gradient-to-r from-gradientBlue0 to-gradientPurple100 rounded-full animate-bounce animation-delay-400"></div>
            </div>
        </div>
    )
}

export default Loader