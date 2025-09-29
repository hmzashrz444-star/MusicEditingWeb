'use client';
import { svgImages } from '@/assets/utils/utils';
import GradientAuthBorder from '@/components/GradientAuthBorder'
import GradientBtn from '@/components/GradientBtn';
import Image from 'next/image';
import { useRouter } from 'next/navigation'
import React from 'react'

const page = () => {
    const router = useRouter()
    return (
        <GradientAuthBorder>
            <Image alt='icon' className='mx-auto mt-14 mb-3.5' src={svgImages.passwordChangedTick} />
            <h1 className='text-center text-[40px] font-semibold leading-[48.41px] '>Congratulations!</h1>
            <h3 className='text-center text-[25px] font-normal leading-[30.26px] pt-1.5'>Password Reset Successfully</h3>
            <div className='flex items-center justify-center mt-6 py-2 pr-2'>
                <GradientBtn onclick={() => { router.push('/login') }} text='Go back to Login' textstyle={'px-7 py-1 text-base font-semibold text-center'} />
            </div>
        </GradientAuthBorder>
    )
}

export default page