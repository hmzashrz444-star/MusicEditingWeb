'use client'
import { svgImages } from '@/assets/utils/utils'
import AddUser from '@/components/AddUser'
import Header from '@/components/Header'
import Loader from '@/components/Loader'
import UserTable from '@/components/UserTable'
import { GetAllUsers } from '@/firebase/getUsers/getUsers'
import { exportUsersToCSV } from '@/redux/reducer'
import { setLoader, setUsersList } from '@/redux/Slice'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const page = () => {
  const { userInfo, loader, isUserUpdate, usersList } = useSelector(state => state.user)
  const dispatch = useDispatch()
  const [isAddUser, setIsAddUser] = useState(false)

  const handleExportCSV = () => {
    dispatch(exportUsersToCSV(usersList))
  }

  useEffect(() => {
    GetAllUsers((usersList) => dispatch(setUsersList(usersList)), userInfo, (bool) => { dispatch(setLoader(bool)) });
  }, [isUserUpdate])
  return (
    <div className='w-full h-screen bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1a042d] from-5%  via-[#1a042d] via-5% to-black to-50%'>
      {loader && <Loader />}
      <Header logoutBtn={true} logo='Admin Dashboard' />

      <section className='w-[93%] max-h-[83vh] mx-auto mt-7 overflow-scroll scrollbar-hide  '>
        <div className='w-[calc(100%-8px)] bg-[#232323] flex items-center justify-between overflow-auto scrollbar-hide py-3 px-7'>
          <p className='text-lg font-medium text-appGrayE3'>User Info</p>
          <div className='flex items-center gap-8'>
            <div onClick={() => setIsAddUser(true)} className='flex items-center gap-1 cursor-pointer'>
              <Image alt='icon' height={16} width={16} src={svgImages.plusIconGray} />
              <p className='text-appGrayC2 text-sm font-normal p-0'>Add User</p>
            </div>
            <div onClick={() => handleExportCSV()} className='flex items-center gap-1 cursor-pointer'>
              <Image alt='icon' height={18} width={18} src={svgImages.exportIconGray} />
              <p className='text-appGrayC2 text-sm font-normal p-0'>Export CSV</p>
            </div>
          </div>
        </div>
        <UserTable />
        {isAddUser && <div onClick={() => setIsAddUser(false)} className='absolute bg-black bg-opacity-80 top-0 left-0 w-full h-full z-10 flex items-center justify-center'>
          <AddUser setIsAddUser={setIsAddUser} />
        </div>}

      </section>
    </div>
  )
}

export default page