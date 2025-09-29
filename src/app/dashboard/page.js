'use client';
import { svgImages } from '@/assets/utils/utils'
import Header from '@/components/Header'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React from 'react'

const page = () => {
    const router = useRouter()
    // console.log("User Info ===== ")
    return (
        <div className='w-full h-screen bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1a042d] from-5%  via-[#1a042d] via-5% to-black to-50%'>
            <Header onclick={()=>router.push('/dashboard/create_music')} logoutBtn={true} />
            <section className='w-[93%] max-h-[85vh] mx-auto mt-10 overflow-scroll px-2 pt-2 pb-10 scrollbar-hide '>
                <h3 className='text-[25px] leading-[30.26px] font-semibold'>
                    My Projects
                </h3>
                <div className='flex items-center gap-x-4 gap-y-7 mt-6 flex-wrap'>
                    {
                        [1, 2]?.map((item, index) => {
                            return (
                                <div key={index} className={`w-[239px] h-[239px]  relative `}>
                                    {index != 1 ? <div className='w-full h-full rounded-[20px] overflow-hidden z-10 bg-[url("../assets/icons/bgProjectListIcon.svg")] bg-no-repeat bg-cover relative'>
                                        <div className='w-full border-b border-appGreyC9 flex items-start justify-end gap-3 px-2 pt-3 pb-1'>
                                            <Image className='cursor-pointer' width={15} height={15} alt='deleteicon' src={svgImages.deleteIcon} />
                                            <Image className='cursor-pointer' width={15} height={15} alt='editicon' src={svgImages.editIcon} />
                                        </div>
                                        <div className='absolute bottom-6 left-5'>
                                            <h1 className='font-semibold text-[25px] leading-[30.26px]'>
                                                Project 1
                                            </h1>
                                            <p className='font-normal text-[19px] leading-[22.99px] text-appGreyD8'>
                                                Lorem Ipsum
                                            </p>
                                        </div>

                                    </div> : <div onClick={() => { router.push('/dashboard/create_music') }} className={`z-10 cursor-pointer relative w-full h-full bg-gradient-to-br from-gradientBlue  to-gradientPurple rounded-[20px] flex items-center justify-center gap-2`}>
                                        <Image alt='plus icon' height={12} width={12} src={svgImages.plusIcon} />
                                        <p className='text-xl font-semibold leading-[24.2px] '>
                                            Create Music
                                        </p>
                                    </div>}
                                    <div className="absolute -inset-[1px] bg-gradient-to-br from-gradientBlue0 via-gradientIndigo50 to-gradientPurple100  rounded-[20px]"></div>
                                </div>
                            )
                        })}
                </div>
            </section>
        </div>
    )
}

export default page