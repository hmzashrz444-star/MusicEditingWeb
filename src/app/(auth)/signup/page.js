'use client';
import { svgImages } from '@/assets/utils/utils';
import GradientAuthBorder from '@/components/GradientAuthBorder';
import GradientBtn from '@/components/GradientBtn';
import InputField from '@/components/InputField';
import SimpleBtn from '@/components/SimpleBtn';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { SignUpWithEmailPassword } from '@/firebase/authEmailPassword/firebaseSignUp';
import { signUpWithGoogle } from '@/firebase/authGoogle/signUpGoogle';
import { useDispatch } from 'react-redux';
import { setLoader } from '@/redux/Slice';

const page = () => {
  const dispatch = useDispatch()
  const [showPassword, setShowPassword] = useState(null);
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const router = useRouter(); // To navigate

  const formConfig = [
    { key: 'name', label: 'Name', type: 'text', placeHolder: 'Lorem Ipsum' },
    { key: 'email', label: 'Email Address', type: 'email', placeHolder: 'loremipsum@gmail.com' },
    { key: 'password', label: 'Password', type: 'password', placeHolder: '........' },
    { key: 'confirmPassword', label: 'Confirm Password', type: 'password', placeHolder: '........' },
  ];

  const handleChange = (value, key) => {
    setUserData({ ...userData, [key]: value });
  };

  const isValid = () => {
    const { name, email, password, confirmPassword } = userData;
    const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

    if (name !== '' && email !== '' && password !== '' && confirmPassword !== '') {
      if (emailRegex.test(email)) {
        if (password === confirmPassword) {
          setErrors({
            name: false,
            email: false,
            password: false,
            confirmPassword: false,
          });
          return true;
        } else {
          setErrors({
            name: false,
            email: false,
            password: true,
            confirmPassword: true,
          });
          return false;
        }
      } else {
        setErrors({
          name: false,
          email: true,
          password: false,
          confirmPassword: false,
        });
        return false;
      }
    } else {
      setErrors({
        name: name === '' ? true : false,
        email: email === '' ? true : false,
        password: password === '' ? true : false,
        confirmPassword: confirmPassword === '' ? true : false,
      });
      return false;
    }
  };

  const handleSubmit = async () => {
    if (isValid()) {
      dispatch(setLoader(true))
      await SignUpWithEmailPassword(userData?.name, userData?.email, userData?.password, router);
      dispatch(setLoader(false))
    }
  };

  const handleGoogleSignup = async () => {
    try {
      dispatch(setLoader(true))
      const user = await signUpWithGoogle();
      router.push('/login');
    } catch (error) {
      console.error('Error signing up with Google:', error);
    } finally {
      dispatch(setLoader(false))
    }
  };

  return (
    <GradientAuthBorder>
      <h1 className='text-center text-[40px] font-semibold leading-[48.41px] '>Sign Up</h1>
      <h3 className='text-center text-[25px] font-normal leading-[30.26px] pt-1.5'>Create your Account</h3>
      <div className='w-[90%] mx-auto mt-6 '>
        {
          formConfig?.map((item, index) => (
            <div key={index} className='flex relative flex-col gap-1 mt-7'>
              <p className={`${errors[item?.key] ? 'text-appRed00' : 'text-white'} text-xl font-normal leading-[24.2px]`}>
                {item?.label}
              </p>
              <InputField
                type={(item?.type === 'password' && showPassword) ? 'text' : item?.type}
                placeHolder={item?.placeHolder}
                name={item?.key}
                onchange={(value) => handleChange(value, item.key)}
                borderColor={errors[item?.key] ? 'border-appRed00' : 'border-appGreyC9'}
              />
              {item?.type === 'password' && (
                <Image
                  alt='icon'
                  onClick={() => setShowPassword(!showPassword)}
                  className='absolute right-0  h-4 w-4 bottom-2.5 cursor-pointer'
                  src={showPassword ? svgImages.showPassword : svgImages.hidePassword}
                />
              )}
            </div>
          ))
        }
        <p className='text-[22px] font-semibold text-center my-5 leading-[26.63px]'>OR</p>
        <div className='w-[70%] mx-auto flex justify-center items-center'>
          <SimpleBtn
            onClick={handleGoogleSignup}
            text='Continue with Google'
            image={svgImages.devicon_google}
            textStyle={'text-[22px] font-normal leading-[26.63px]'}
          />
        </div>
        <div className='bg-appGreyC9 h-[1px] mt-6 mb-4' />
        <p className='text-center font-normal text-sm leading-[16.94px]'>
          Already have an Account?
          <Link href='/login' className='pl-1.5 text-appBlueFF underline'>Log in</Link>
        </p>
        <div className='flex items-end justify-end mt-4 py-2 pr-2'>
          <GradientBtn onclick={() => { handleSubmit() }} text='Sign Up' textstyle={'px-7 py-1 text-base font-semibold text-center'} />
        </div>
      </div>
    </GradientAuthBorder>
  );
};

export default page;
