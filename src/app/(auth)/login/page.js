'use client';
import { svgImages } from '@/assets/utils/utils';
import GradientAuthBorder from '@/components/GradientAuthBorder'
import GradientBtn from '@/components/GradientBtn';
import InputField from '@/components/InputField'
import SimpleBtn from '@/components/SimpleBtn';
import { LoginWithEmailPassword } from '@/firebase/authEmailPassword/loginEmailPassword';
import { loginWithGoogle } from '@/firebase/authGoogle/loginGoogle';
import { errorToast, successToast } from '@/helpers/Toast';
import { setLoader, setUserInfo } from '@/redux/Slice';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';

const page = () => {
  const { loader: isReduxLoader } = useSelector(state => state.user)
  const dispatch = useDispatch()
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(null)
  const [errors, setErrors] = useState({})
  const [userData, setUserData] = useState({
    // name: '',
    email: '',
    password: '',
  })

  const formConfig = [
    // { key: 'name', label: 'Name', type: 'text', placeHolder: 'Lorem Ipsum' },
    { key: 'email', label: 'Email Address', type: 'email', placeHolder: 'loremipsum@gmail.com' },
    { key: 'password', label: 'Password', type: 'password', placeHolder: '........' },
  ]

  const handleChange = (value, key) => {
    userData[key] = value
  }

  const isValid = () => {
    const { email, password } = userData
    const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i

    if (email != '' && password != '') {
      if (emailRegex.test(email)) {
        setErrors({
          // name: false,
          email: false,
          password: false,
        })
        return true
      } else {
        setErrors({
          // name: false,
          email: true,
          password: false,
        })
        return false
      }

    } else {
      // name == '' ? setErrors({ name: true }) :
      (email == '' && password == '') ? setErrors({ email: true, password: true }) : email == '' ? setErrors({ email: true }) : password == '' && setErrors({ password: true })
      return false
    }

  }

  const handleSubmit = async () => {
    if (isValid()) {
      dispatch(setLoader(true))
      await LoginWithEmailPassword(userData?.email, userData?.password, router, successToast, errorToast, (userDetails) => dispatch(setUserInfo(userDetails)));
      dispatch(setLoader(false))
    }
  }

  const handleGoogleLogin = async () => {
    try {
      dispatch(setLoader(true))
      const user = await loginWithGoogle((userDetails) => dispatch(setUserInfo(userDetails)));
      router.push('/dashboard');
    } catch (error) {
      console.error('Error logging in with Google:', error);
    } finally {
      dispatch(setLoader(false))
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      handleSubmit()
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);


  return (
    <GradientAuthBorder>
      <h1 className='text-center text-[40px] font-semibold leading-[48.41px] '>Log In</h1>
      <h3 className='text-center text-[25px] font-normal leading-[30.26px] pt-1.5'>Login to your Account</h3>
      <div className='w-[90%] mx-auto mt-6 '>
        {
          formConfig?.map((item, index) => {
            return (
              <div key={index} className='flex relative flex-col gap-1 mt-7'>
                <p className={`${errors[item?.key] ? 'text-appRed00' : 'text-white'} text-xl font-normal leading-[24.2px]`}>{item?.label}</p>
                <InputField
                  type={(item?.type == 'password' && showPassword) ? 'text' : item?.type}
                  name={item?.key}
                  placeHolder={item?.placeHolder}
                  onchange={(value) => { handleChange(value, item.key) }}
                  borderColor={errors[item?.key] ? 'border-appRed00' : 'border-appGreyC9'}
                />
                {item?.type == 'password' && <p><Link href='/resetpassword' className='text-sm font-normal leading-[16.94px] text-appTextPurple mt-1'>Forgot Password</Link></p>}
                {item?.type == 'password' && <Image alt='icon' onClick={() => setShowPassword(!showPassword)} className='absolute right-0  h-4 w-4 bottom-8 cursor-pointer' src={showPassword ? svgImages.showPassword : svgImages.hidePassword} />}
              </div>
            )
          })
        }
        <p className='text-[22px] font-semibold text-center my-5 leading-[26.63px]'>OR</p>
        <div className='w-[70%] mx-auto flex justify-center items-center '>
          <SimpleBtn
            onClick={handleGoogleLogin}
            text='Continue with Google'
            image={svgImages.devicon_google}
            textStyle={'text-[22px] font-normal leading-[26.63px]'}
          />
        </div>
        <div className='bg-appGreyC9 h-[1px] mt-6 mb-4' />
        <p className='text-center font-normal text-sm leading-[16.94px]'>
          Don’t have an Account?
          <Link href='/signup' className='pl-1.5 text-appBlueFF underline'>Sign Up</Link>
        </p>
        <div className='flex items-end justify-end mt-4 py-2 pr-2'>
          <GradientBtn onclick={() => { handleSubmit() }} text='Log In' textstyle={'px-7 py-1 text-base font-semibold text-center'} />
        </div>

      </div>
    </GradientAuthBorder>
  )
}

export default page