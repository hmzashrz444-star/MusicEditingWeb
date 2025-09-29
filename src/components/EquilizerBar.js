import { svgImages } from '@/assets/utils/utils';
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';

const EquilizerBar = ({ currentTime = 0, totalDuration = 60 }) => {
    const lineRef = useRef(null);
    const parentDivRef = useRef(null);
    const [translateX, setTranslateX] = useState(0);
    
    useEffect(() => {
        const parentWidth = parentDivRef?.current?.offsetWidth - 16;

        if (translateX <= parentWidth) {
            const timer = setInterval(() => {
                const remainingTime = totalDuration - currentTime;
                const increment = remainingTime > 0 ? (parentWidth / totalDuration) : 1;
                setTranslateX(prevTranslateX => prevTranslateX + increment);
            }, 1000);

            return () => clearInterval(timer);
        }
    }, [currentTime, totalDuration, translateX]);

    useEffect(() => {
        if (lineRef.current) {
            lineRef.current.style.transform = `translateX(${Math.floor(translateX)}px)`;
        }
    }, [translateX]);
    // console.log(translateX <= parentDivRef?.current?.offsetWidth,'div width');
    // console.log(Math.floor(translateX),'transate x');

    return (
        <div className="relative rounded-xl mx-8 mt-3" >
            <div ref={parentDivRef} className="z-10 rounded-xl relative bg-black px-2 py-0">
                <Image alt='baricon' className='w-full object-cover' src={svgImages.equilizarBar} />
                <Image ref={lineRef} alt='lineicon' className='absolute top-0 transition-all' src={svgImages.blueLine} />
            </div>
            <div className="absolute -inset-[1px] bg-gradient-to-l from-gradientBlue0 via-gradientIndigo50 to-gradientPurple100 rounded-xl"></div>
        </div>
    );
};

export default EquilizerBar;
