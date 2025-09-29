import React from 'react'
import GradientBtn from './GradientBtn'

const AlertInfoModal = ({ title, msg, handleClick, titleStyle = 'text-orange-400' }) => {
    return (
        <div onClick={handleClick} className='absolute top-0 left-0 w-full h-screen bg-black bg-opacity-80 z-20 flex items-center justify-center'>
            <div onClick={(e)=>e.stopPropagation()} className={`relative shadow-2xl`}>
                <div className={`flex flex-col gap-5 z-10 relative max-w-[520px] h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1a042d] from-5%  via-[#1a042d] via-5% to-black to-50% rounded-[20px] p-5`}>
                    <h1 className={`text-2xl font-bold ${titleStyle}`}>{title}</h1>
                    <p className='text-base font-semibold text-center'>{msg}</p>
                    <div className='flex justify-end `'>
                        <GradientBtn onclick={handleClick} textstyle={'text-center px-5 py-1'} text={"OK"} />
                    </div>
                </div>
                <div className="absolute -inset-[1px] bg-gradient-to-br from-gradientBlue0 via-gradientIndigo50 to-gradientPurple100  rounded-[20px]"></div>
            </div>
        </div>
    )
}

export default AlertInfoModal