import { svgImages } from '@/assets/utils/utils'
import Image from 'next/image'
import React from 'react'

const SearchField = ({ search, setSearch }) => {
    return (
        <div className='relative'>
            <input
                value={search}
                onChange={(e) => { setSearch(e.target.value) }}
                placeholder="Search Category..."
                type='text'
                name='search'
                // onKeyPress={(e) => { console.log(e.key) }}
                className='w-full px-2 py-0.5 rounded font-light text-sm placeholder:text-white text-white bg-gradient-to-r from-gradientBlue0 to-gradientPurple100 focus:outline-none'
            />
            <Image className='absolute top-1 right-1' alt='searchicon' height={18} width={18} src={svgImages.searchIcon} />
        </div>
    )
}

export default SearchField