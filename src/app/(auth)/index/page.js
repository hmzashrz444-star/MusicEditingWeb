"use client";
import { socialIcons, svgImages } from '@/assets/utils/utils'
import GradientBtn from '@/components/GradientBtn'
import GradientLine from '@/components/GradientLine'
import Header from '@/components/Header';
import Image from 'next/image'
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React from 'react'

const page = () => {
  const router = useRouter()
  return (
    <div className='bg-[url("../assets/images/bgLanding.png")] bg-no-repeat bg-cover w-full h-screen '>
      <Header image={true} onclick={() => { router.push('/login') }} />

      <div className='mx-10 mt-32 '>
        <div className='px-4 mb-6'>
          <h1 className='text-6xl font-semibold leading-[72.61px]'>
            {`Where Every Note Finds`}<br /> {`its Harmony`}
          </h1>
          <p className='text-[25px] font-normal leading-[40px] mt-3'>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor <br /> incididunt ut labore et dolore magna aliqua.
          </p>
          <div className='inline-flex items-center justify-center gap-3 mt-6 '>
            <GradientBtn onclick={() => { router.push('/login') }} text='Create your own Music' textstyle={'px-5 py-2 text-[18px] font-semibold text-center'} />
            <GradientBtn image={svgImages.solidPlayBtn} textstyle='w-[13.5px] h-[15.59px] object-contain' />
          </div>
        </div>
        <GradientLine reverse={true} />
      </div>

      <div className='flex items-center gap-5 mx-14 mt-5'>
        {
          socialIcons.map((icon, index) => {
            return (
              <Image alt='icons' key={index} src={icon?.icon} />
            )
          })
        }
      </div>

    </div>
  )
}

export default page