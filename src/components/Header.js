'use client';
import React from 'react'
import GradientLine from './GradientLine'
import GradientBtn from './GradientBtn'
import Image from 'next/image'
import Link from 'next/link'
import { svgImages } from '@/assets/utils/utils'
import { logout } from '@/firebase/signOut/signOut';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { setLoader, setUserInfo } from '@/redux/Slice';

const Header = ({ logo = 'Logo', image = false, onclick, logoutBtn = false }) => {
    const { userInfo } = useSelector(state => state.user)
    const dispatch = useDispatch()
    const router = useRouter()

    const dispatchLoader = (bool) => {
        dispatch(setLoader(bool))
    }
    return (
        <>
            <header className='flex justify-between px-12 items-center h-[79px] '>
                <h1 className='font-semibold text-xl'>{logo}</h1>
                <div className='flex gap-5 items-center'>
                    {image && <Link href='/login' className='flex items-center justify-center gap-1 cursor-pointer'>
                        <Image alt='loginicon' height={12} width={12} src={svgImages.loginIcon} />
                        <h1 className='text-base font-normal'>Sign in</h1>
                    </Link>}
                    {(logoutBtn && userInfo?.role == 'superAdmin') && <div onClick={() => { logo == 'Logo' ? router.push('/adminDashboard') : router.push('/dashboard') }} className='flex items-center gap-1.5 p-1 pr-7 border-r border-[#A0A0A0] cursor-pointer'>
                        <Image className={`${logo == 'Logo' ? 'rotate-0' : 'rotate-180'}`} height={16} width={16} alt='icon' src={svgImages.adminPortal} />
                        <p className='text-base text-[#838383]'>{logo == 'Logo' ? 'Admin' : 'Music'} Portal</p>
                    </div>}
                    {logoutBtn && <div onClick={() => { logout(router, dispatchLoader, () => dispatch(setUserInfo(null))) }} className='flex items-center cursor-pointer gap-1.5 px-2 hover:bg-gradient-to-r from-gradientBlue0 to-gradientPurple100 rounded py-1 '>
                        <Image height={16} width={16} alt='icon' src={svgImages.logoutIcon} />
                        <p className='font-normal text-base leading-[19.36px]'>
                            Log Out
                        </p>
                    </div>}
                    {logo == 'Logo' && <GradientBtn onclick={() => onclick()} text='Create your own Music' textstyle={'px-5 py-1 text-base font-semibold text-center'} />}
                </div>
            </header>
            <GradientLine width='w-[98%]' />
        </>
    )
}

export default Header