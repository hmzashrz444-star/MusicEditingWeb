'use client';
import { svgImages } from '@/assets/utils/utils';
import GradientAuthBorder from '@/components/GradientAuthBorder'
import GradientBtn from '@/components/GradientBtn';
import InputField from '@/components/InputField'
import { resetPassword } from '@/firebase/forgotPassword/resetPassword';
import { setLoader } from '@/redux/Slice';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react'
import { useDispatch } from 'react-redux';

const page = () => {
    const dispatch = useDispatch()
    const router = useRouter()
    const [showPassword, setShowPassword] = useState(null)
    const [errors, setErrors] = useState({})
    const [userData, setUserData] = useState({
        email: '',
        // newPassword: '',
        // confirmPassword: ''
    })

    const formConfig = [
        { key: 'email', label: 'Email Address', type: 'email', placeHolder: 'loremipsum@gmail.com' },
        // { key: 'newPassword', label: 'Add New Password', type: 'password', placeHolder: '..........' },
        // { key: 'confirmPassword', label: 'Confirm Password', type: 'password', placeHolder: '........' },
    ]

    const handleChange = (value, key) => {
        userData[key] = value
    }

    const isValid = () => {
        const { email, newPassword, confirmPassword } = userData
        const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i

        if (email != '') {
            if (emailRegex.test(email)) {
                setErrors({
                    email: false,
                })
                return true
            } else {
                setErrors({
                    email: true,
                })
                return false
            }

        } else {
            email == '' && setErrors({ email: true })
            return false
        }

    }

    const handleSubmit = async (email) => {
        if (isValid()) {
            dispatch(setLoader(true))
            await resetPassword(email, router)
            dispatch(setLoader(false))
        }
    }

    return (
        <GradientAuthBorder>
            <h1 className='text-center text-[40px] font-semibold leading-[48.41px] '>Reset Password</h1>
            <h3 className='text-center text-[25px] font-normal leading-[30.26px] pt-1.5'>Reset your Password</h3>
            <div className='w-[90%] mx-auto mt-6 '>
                {
                    formConfig?.map((item, index) => {
                        return (
                            <div key={index} className='flex relative flex-col gap-1 mt-7'>
                                <p className={`${errors[item?.key] ? 'text-appRed00' : 'text-white'} text-xl font-normal leading-[24.2px]`}>{item?.label}</p>
                                <InputField
                                    type={(item?.type == 'password' && showPassword) ? 'text' : item?.type}
                                    placeHolder={item?.placeHolder}
                                    name={item?.key}
                                    onchange={(value) => { handleChange(value, item.key) }}
                                    borderColor={errors[item?.key] ? 'border-appRed00' : 'border-appGreyC9'}
                                />
                                {item?.type == 'password' && <Image alt='icon' onClick={() => setShowPassword(!showPassword)} className='absolute right-0  h-4 w-4 bottom-[7px] cursor-pointer' src={showPassword ? svgImages.showPassword : svgImages.hidePassword} />}
                            </div>
                        )
                    })
                }
                <div className='flex items-end justify-end mt-4 py-2 pr-2'>
                    <GradientBtn onclick={() => { handleSubmit(userData?.email) }} text='Reset Password' textstyle={'px-7 py-1 text-base font-semibold text-center'} />
                </div>
            </div>
        </GradientAuthBorder>
    )
}

export default page