import React, { useState } from 'react'
import Slider from '@mui/material/Slider'; // For the Slider component
import { borderRadius, height, styled, width } from '@mui/system'; // For creating custom styled components
import VolumeDownIcon from '@mui/icons-material/VolumeDown'; // For the VolumeDown icon
import VolumeUpIcon from '@mui/icons-material/VolumeUp'; // For the VolumeUp icon
import { Stack } from '@mui/material';
import Image from 'next/image';
import { svgImages } from '@/assets/utils/utils';

const CustomMuiSlider = ({ selectedTrackIndex, orientation = 'horizontal', zoom = false, step = 1, sideBar = [], value, handleChange = (type) => {
    const updateSideBar = [...sideBar]
    if (updateSideBar[parentIndex]?.dropdownItem?.[childIndex]) {
        if (type == 'plus') {
            if (orientation == 'horizontal' && updateSideBar[parentIndex].dropdownItem[childIndex].name == 'Volume') {
                updateSideBar[parentIndex].dropdownItem[childIndex].value[selectedTrackIndex] += step;
            } else {
                updateSideBar[parentIndex].dropdownItem[childIndex].value += step;
            }
        } else if (type == 'minus') {
            if (orientation == 'horizontal' && updateSideBar[parentIndex].dropdownItem[childIndex].name == 'Volume') {
                updateSideBar[parentIndex].dropdownItem[childIndex].value[selectedTrackIndex] -= step;
            } else {
                updateSideBar[parentIndex].dropdownItem[childIndex].value -= step;
            }
        } else {
            console.log(updateSideBar[parentIndex]);
            if ((orientation == 'horizontal' && updateSideBar[parentIndex].dropdownItem[childIndex].name == 'Volume') || updateSideBar[parentIndex].dropdownItem[childIndex].name == 'Speed' || updateSideBar[parentIndex].dropdownItem[childIndex].name == 'Pitch' || updateSideBar[parentIndex].dropdownItem[childIndex].name == 'Compress' || updateSideBar[parentIndex].dropdownItem[childIndex].name == 'Distortion' || updateSideBar[parentIndex].dropdownItem[childIndex].speed == 'Bass' || updateSideBar[parentIndex].dropdownItem[childIndex].speed == 'Balance' || updateSideBar[parentIndex].dropdownItem[childIndex].speed == 'Gain') {
                updateSideBar[parentIndex].dropdownItem[childIndex].value[selectedTrackIndex] = type;
            } else {
                updateSideBar[parentIndex].dropdownItem[childIndex].value = type;
            }
        }
        setSideBar(updateSideBar);
    } else {
        console.error('Invalid parentIndex or childIndex.');
    }
}, setSideBar, parentIndex, childIndex, height = '0px', width = '0px', min = 0, max = 100 }) => {

    const CustomSlider = styled(Slider)(({ theme }) => ({
        '& .MuiSlider-track': {
            background: orientation == 'horizontal' ? 'linear-gradient(to right, #3220E5, #80009C)' : 'linear-gradient(to bottom, #3220E5, #80009C)',
            border: 'none'
        },
        '& .MuiSlider-rail': {
            backgroundColor: '#4E4E4E',
        },
        '& .MuiSlider-thumb': {
            width: orientation == 'vertical' ? '11px' : '6px',
            height: orientation == 'vertical' ? '6px' : '6px',
            borderRadius: orientation == 'vertical' && '0px',
            background: orientation == 'horizontal' ? 'linear-gradient(to bottom, #3220E5, #80009C)' : 'linear-gradient(to right, #3220E5, #80009C)',
        },
    }));


    return (
        <Stack spacing={0.5} direction="row" sx={{ mb: 0, width: width, height: height }} alignItems="center">
            {zoom ? <Image height={11.50} width={11.50} alt='zoomOut' src={svgImages.zoomOutIcon} className='cursor-pointer mx-1' onClick={() => { let newValue = value?.value - 10; handleChange(newValue) }} /> : (orientation == 'horizontal' && width != '160px') && <VolumeDownIcon className={`${value?.name == 'Volume' ? 'visible' : 'invisible'}`} onClick={() => { handleChange('minus') }} sx={{ width: '10px', height: '10px', cursor: 'pointer' }} />}
            <CustomSlider orientation={orientation} step={step} size='medium' min={min} max={max} value={Array.isArray(value?.value) ? selectedTrackIndex == null ? value?.value[0] : value?.value[selectedTrackIndex] : value?.value} onChangeCommitted={(e, newValue) => handleChange(newValue)} />
            {zoom ? <Image height={11.50} width={11.50} alt='zoomIn' src={svgImages.zoomInIcon} className='cursor-pointer mx-1' onClick={() => { let newValue = value?.value + 10; handleChange(newValue) }} /> : orientation == 'horizontal' && <VolumeUpIcon className={`${value?.name == 'Volume' ? 'visible' : 'invisible'}`} onClick={() => { handleChange('plus') }} sx={{ width: '10px', height: '10px', cursor: 'pointer' }} />}
        </Stack>
    )
}

export default CustomMuiSlider

