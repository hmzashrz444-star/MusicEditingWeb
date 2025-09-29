import { svgImages } from '@/assets/utils/utils'
import Image from 'next/image'
import React from 'react'

const SimpleBtn = ({ text, image, textStyle, onClick }) => {
    return (
        <button onClick={() => { onClick() }} className='border rounded-[10px] border-white px-2 py-2 flex items-center justify-center gap-4'>
            {image && < Image alt="icon" height={26} width={26} className='object-contain' src={image} />}
            <p className={textStyle}>
                {text}
            </p>
        </button>
    )
}

export default SimpleBtn