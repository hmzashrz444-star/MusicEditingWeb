import { svgImages } from '@/assets/utils/utils'
import Image from 'next/image'
import React from 'react'
import { useDrag } from 'react-dnd';

const AudioList = ({ music }) => {
    const [{ isDragging }, drag] = useDrag({
        type: 'music',
        item: { music },
        collect: (monitor) => ({
            isDragging: monitor.isDragging(),
        }),
    });
    return (
        <div ref={drag} className={`${isDragging && 'opacity-50'} bg-[#DDDDDD59] bg-opacity-35 w-full h-auto my-2 p-3 rounded-[7px] flex flex-row gap-2 cursor-move`}>
            <div className='flex flex-col  gap-1'>
                <span className='text-[14px] font-medium text-[#FFFF]'> {music.title}</span>
                <span className='text-[12px] font-light text-[#FFFF]'>{music.artist}</span>
            </div>

            <div className='w-[90%] h-auto '>
                <Image src={svgImages.songWaveEqualizer} alt='musicEqualizer' height={10} width={10} className='object-contain h-full w-full' />
            </div>

            <div className='flex items-center justify-center cursor-pointer'>
                <Image src={svgImages.songPlayIcon} alt='playIcon' height={18} width={18} className='object-contain h-12 w-12 ' />
            </div>
        </div>
    )
}

export default AudioList