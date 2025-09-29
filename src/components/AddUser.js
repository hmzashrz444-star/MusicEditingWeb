'use client'
import { CreateUser } from '@/firebase/addUser/addUser'
import { setIsUserUpdate, setLoader } from '@/redux/Slice'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Loader from './Loader'

const AddUser = ({ setIsAddUser }) => {
    const { loader, isUserUpdate } = useSelector(state => state.user)
    const dispatch = useDispatch()
    const [userData, setUserData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
    })

    const formConfig = [
        { name: 'First Name', key: 'firstName' },
        { name: 'Last Name', key: 'lastName' },
        { name: 'Email', key: 'email' },
        { name: 'Password', key: 'password', type: 'password' },
    ]

    const handleChange = (text, key) => {
        const updatedData = { ...userData }
        updatedData[key] = text
        setUserData(updatedData)
    }

    const isValid = () => {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        const { firstName, lastName, email, password } = userData
        if (firstName.trim() == '' || lastName.trim() == '' || email.trim() == '' || password.trim() == '') {
            return false
        }
        if (!emailRegex.test(email.trim())) {
            return false
        }
        return true
    }

    const handleAddUser = async () => {
        if (isValid()) {
            dispatch(setLoader(true))
            await CreateUser(userData, () => setIsAddUser(false), () => dispatch(setIsUserUpdate(!isUserUpdate)))
            dispatch(setLoader(false))
        }
    }

    return (
        <div onClick={(e) => e.stopPropagation()} className='bg-[url("../assets/images/addUserBg.png")] bg-no-repeat w-[359px] h-[348px] flex flex-col items-center justify-center'>
            {loader && <Loader />}
            <p className='text-lg font-medium text-white mb-2'>Add User</p>
            {
                formConfig.map((data, index) => {
                    return (
                        <div key={index} className='flex items-center justify-center mt-4 w-full'>
                            <p className='text-sm font-normal text-white w-[30%]'>{data?.name}</p>
                            <div className='bg-[url("../assets/images/inputFieldBorder.png")] w-[203px] h-[26px] px-2'>
                                <input value={userData[data.key]} onChange={(e) => { handleChange(e.target.value, data?.key) }} className='w-full text-xs bg-transparent border-0 focus:outline-none focus:border-none' />
                            </div>
                        </div>
                    )
                })
            }
            <div className='flex items-center justify-between w-[86%] mt-10'>
                <div onClick={() => setIsAddUser(false)} className='bg-[url("../assets/images/cancelBtnBg.png")] w-[96px] h-[27px] rounded flex items-center justify-center cursor-pointer'>
                    <p className='text-white text-sm font-normal'>Cancel</p>
                </div>
                <div onClick={() => handleAddUser()} className='bg-[url("../assets/images/addBtnBg.png")] w-[96px] h-[27px] rounded flex items-center justify-center cursor-pointer'>
                    <p className='text-white text-sm font-normal'>Add</p>
                </div>
            </div>
        </div>
    )
}

export default AddUser