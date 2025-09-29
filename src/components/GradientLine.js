import React from 'react'

const GradientLine = ({ width = 'w-[100%]', reverse = false, from = 'from-gradientBlue0', via = 'via-gradientIndigo50', to = 'to-gradientPurple100' }) => {
    return (
        <div className={`${width}  ${reverse && 'rotate-180'} mx-auto h-[1px] bg-gradient-to-r ${from} ${via} ${to} `} />
    )
}

export default GradientLine