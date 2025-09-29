import { svgImages } from '@/assets/utils/utils'
import Image from 'next/image'
import React from 'react'
import CustomMuiSlider from './CustomMuiSlider'
import { logout } from '@/firebase/signOut/signOut'
import { useRouter } from 'next/navigation'
import { useDispatch } from 'react-redux'
import { setLoader, setUserInfo } from '@/redux/Slice'

const SideBar = ({ selectedTrackIndex, sideBar = [], handleSelectTools, dropdown, setSideBar }) => {
    const dispatch = useDispatch()
    const router = useRouter()

    const dispatchLoader = (bool) => {
        dispatch(setLoader(bool))
    }
    // h-[calc(100vh-80px)]
    return (
        <div className='h-screen w-[14.5%] overflow-scroll scrollbar-hide bg-gradient-to-b from-gradientBlue  to-gradientPurple '>
            <h1 className='text-base font-semibold px-6 py-2 border-b border-appGreyC9 '>
                Editing Tools
            </h1>
            <div className='flex flex-col justify-between h-[calc(100vh-60px)] mx-5'>
                <div >
                    {
                        sideBar?.map((item, parentIndex) => {
                            return (
                                <div key={parentIndex} className='my-3'>
                                    <div className="relative  cursor-pointer">
                                        <div onClick={() => handleSelectTools(item)} className={`flex cursor-pointer items-center justify-between relative z-10 ${dropdown?.some(drop => drop?.name == item?.name) && 'bg-gradient-to-r'} hover:bg-gradient-to-r from-gradientBlue0 to-gradientPurple100 px-2 rounded py-1 `} >
                                            <div className='flex items-center gap-2'>
                                                <Image height={13} width={13} alt='icon' src={item?.icon} />
                                                <p className={`${parentIndex == sideBar?.length - 2 ? 'text-appBlueFF' : 'text-white'} font-normal text-sm leading-[16.94px] select-none`}>{item?.name}</p>
                                            </div>
                                            {item?.dropdown && <Image className='select-none' alt='dropdownIcon' height={4.5} width={9} src={svgImages.dropdownarrow} />}
                                        </div>
                                        {dropdown?.some(drop => drop?.name == item?.name) && <div className="absolute -inset-[1px] bg-gradient-to-r from-gradientBlue0 via-gradientIndigocf to-gradientPurple100  rounded"></div>}
                                    </div>
                                    <div className={`relative mt-2 transition-all duration-300 rounded-[4px] ease-in-out ${(item?.dropdown && dropdown?.some(drop => drop?.name == item?.name)) ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'} `}>
                                        <div className={`z-10 ${(item?.id == 2 || item?.id == 7) && 'flex'} ${item?.id == 7 && 'justify-between px-4'} relative bg-gradient-to-br from-gradientBlue6c to-gradientPurple65  rounded-[4px] overflow-hidden `}>
                                            {(item?.id == 2) && <div className='flex flex-col gap-[25px] w-8 mr-8 pl-2 pt-8'>
                                                <p className='font-normal text-[10px] leading-[12.1px] text-right'>High</p>
                                                <p className='font-normal text-[10px] leading-[12.1px] text-right'>Med</p>
                                                <p className='font-normal text-[10px] leading-[12.1px] text-right'>Low</p>
                                            </div>}
                                            {item?.dropdownItem?.map((editType, childIndex) => {
                                                return (
                                                    (item?.id == 2 || item?.id == 7) ? <div className={`flex flex-col ${item?.id == 2 && 'w-full'}   gap-2.5 py-3 `} key={childIndex}>
                                                        <p className='text-[12px]  leading-[14.52px] font-normal'>
                                                            {editType?.name}
                                                        </p>
                                                        <CustomMuiSlider selectedTrackIndex={selectedTrackIndex} step={editType?.step} min={editType?.range[0]} max={editType?.range[1]} height='80px' orientation='vertical' sideBar={sideBar} parentIndex={parentIndex} childIndex={childIndex} value={editType} setSideBar={setSideBar} />
                                                        <p className={`font-normal text-[10px] leading-[12.1px] ${item?.id == 7 ? 'pl-0' : 'pl-2'}`}>{editType?.speed}</p>
                                                    </div> : <div onClick={() => handleSelectTools(editType, parentIndex, childIndex)} key={childIndex} className={`flex ${(selectedTrackIndex != null && !editType?.slider && editType?.apply[selectedTrackIndex]) && 'bg-gradient-to-l from-gradientBlue0 to-gradientPurple100'} items-center gap-1 border-b-[0.5px]  border-appGray77 px-2 py-2`}>
                                                        <div className='w-[5px] h-[5px] rounded-full border border-white' />
                                                        <div className={`flex ${parentIndex == 4 ? 'flex-col items-start gap-2' : 'items-center'} justify-between w-full`}>
                                                            <p className='text-[12px] leading-[14.52px] font-normal'>
                                                                {editType?.name}
                                                            </p>
                                                            {editType?.slider && <CustomMuiSlider selectedTrackIndex={selectedTrackIndex} step={editType?.step} min={editType?.range[0]} max={editType?.range[1]} width={parentIndex == 4 ? '160px' : '100px'} sideBar={sideBar} parentIndex={parentIndex} childIndex={childIndex} value={editType} setSideBar={setSideBar} />}
                                                        </div>
                                                    </div>
                                                )
                                            })
                                            }
                                        </div>
                                        <div className="absolute -inset-[1px] bg-gradient-to-r from-gradientBlueeb via-gradientIndigocf to-gradientPurplebc  rounded-[4px]" />
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>

                <div onClick={() => { logout(router, dispatchLoader,()=>dispatch(setUserInfo(null))) }} className='flex items-center cursor-pointer gap-1.5 px-2 hover:bg-gradient-to-r from-gradientBlue0 to-gradientPurple100 rounded py-1 '>
                    <Image height={16} width={16} alt='icon' src={svgImages.logoutIcon} />
                    <p className='font-normal text-base leading-[19.36px]'>
                        Log Out
                    </p>
                </div>

            </div>
        </div>
    )
}

export default SideBar