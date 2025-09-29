import React, { useState } from 'react'
import CustomMuiSlider from './CustomMuiSlider'
import Image from 'next/image'
import { svgImages } from '@/assets/utils/utils'

const Presets = ({ presets, value, setValue, selectedTrackIndex, editList, setEditList }) => {
    const sliderNumber = [30, 27, 24, 21, 18, 15, 12, 9, 6, 3, 0]
    const [selectedPresets, setSelectedPresets] = useState([])

    const handlePresets = (item, index) => {
        const updatedList = [...editList]
        updatedList[selectedTrackIndex] = {
            ...updatedList[selectedTrackIndex],
            ...((item?.id == 5 || item?.id == 6) && { balance: item?.id == 5 ? -1 : 1 }),
            ...((item?.id == 3) && { flanger: true }),
            ...((item?.id == 12) && { bass: 12 }),
            ...((item?.id == 7 || item?.id == 8) && { pitch: item?.id == 7 ? 12 : -12 }),
            ...(item?.id == 11 && { chorus: true })
        };
        setEditList(updatedList)
        if (selectedPresets?.some(preset => preset.id == item.id)) {
            const filteredPresets = selectedPresets?.filter(preset => preset?.id != item?.id)
            setSelectedPresets(filteredPresets)
        } else {
            setSelectedPresets(prev => [...prev, item])
        }
    }

    return (
        <div className="relative  rounded-xl mx-6 mt-5">
            <div className={`z-10 rounded-xl relative bg-gradient-to-r from-gradientBlue4e via-gradientIndigo50 to-gradientBlue4e px-2 py-4`}>
                <p className='text-base font-semibold leading-[19.36px] border-b border-appGreyD3 pb-2 pt-1'>
                    Presets
                </p>
                <div className='mt-3 flex gap-4 flex-wrap'>
                    {
                        presets?.map((item, index) => {
                            return (
                                <p onClick={() => { if (selectedTrackIndex == 0 || selectedTrackIndex) { handlePresets(item, index) } }} key={index} className={`cursor-pointer border inline ${selectedPresets?.some(preset => preset.id == item.id) ? "bg-gradient-to-r border-gray-400" : 'bg-gradient-to-b border-transparent'} from-gradientBlue89 to-gradientPurple7b min-w-[82px] px-4 text-center py-[1px] rounded-[3px] select-none`}>{item?.name}</p>
                            )
                        })
                    }
                </div>
                {/* <div className='flex items-center  w-full mt-5'>
                    <Image alt='musicicon' height={12} width={12} src={svgImages.musicIcon} />
                    <div className='w-full flex flex-col gap-1'>
                        <div className='flex items-center justify-between mx-3 '>
                            {
                                sliderNumber?.map((num, index) => {
                                    return (
                                        <p className='text-[7px] font-light leading-[8.47px]' key={index} >{num}</p>
                                    )
                                })
                            }
                        </div>
                        <CustomMuiSlider value={value} handleChange={(val) => { setValue(val) }} min={0} max={30} width='100%' height='5px' />
                    </div>
                    <p className='font-medium text-xs leading-[14.52px]'>OUT</p>
                </div> */}

            </div>
            <div className="absolute -inset-[1px] bg-gradient-to-r from-gradientBlue0 via-gradientIndigo50 to-gradientPurple100  rounded-xl"></div>
        </div>
    )
}

export default Presets