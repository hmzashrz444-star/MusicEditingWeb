'use client';
import GradientAuthBorder from '@/components/GradientAuthBorder'
import GradientBtn from '@/components/GradientBtn';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react'
import OtpInput from 'react-otp-input';


const page = () => {
    const router = useRouter()
    const [otp, setOtp] = useState('');

    const handleSubmit = () => {
        router.push('/passwordchanged')
    }

    return (
        <GradientAuthBorder>
            <h1 className='text-center text-[40px] font-semibold leading-[48.41px] '>Verification Code</h1>
            <h3 className='text-center text-[25px] font-normal leading-[30.26px] pt-1.5'>Enter 4 digits verification code</h3>
            <OtpInput
                value={otp}
                onChange={(val) => setOtp(val)}
                onPaste={(event) => {
                    const data = event.clipboardData.getData('text');
                    if (!/^\d+$/.test(data)) {
                        event.preventDefault();
                    } else {
                        setOtp(data)
                    }
                }}
                inputType='tel'
                numInputs={4}
                renderSeparator={<span className='w-4' />}
                renderInput={(props,index) => <input name={index} autoComplete='on' {...props} />}
                containerStyle={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '40px 0px'
                }}
                inputStyle={{
                    backgroundColor: 'transparent',
                    border: '1px solid white',
                    borderRadius: '7px',
                    color: 'white',
                    fontSize: '32px',
                    textAlign: 'center',
                    width: '65px',
                    height: '83px',
                    outline: 'none'
                }}
            />
            <div className='flex items-center justify-center mt-4 py-2 pr-2'>
                <GradientBtn onclick={() => { handleSubmit() }} text='Reset Password' textstyle={'px-7 py-1 text-base font-semibold text-center'} />
            </div>

        </GradientAuthBorder>
    )
}

export default page