import Image from "next/image"

const GradientBtn = ({ text, textstyle, image, onclick = () => { } }) => {
    return (
        <div onClick={() => { onclick() }} className="relative shadow-[0px_0px_10px_3px_#80009C50] rounded-full cursor-pointer">
            <div className={`z-10 relative ${image ? 'bg-gradient-to-br flex items-center justify-center h-10 w-10' : 'bg-gradient-to-r'} from-gradientBlue0  to-gradientPurple100 rounded-full`}>
                {image ? <Image alt='icon' className={textstyle} src={image} /> : <h1 className={textstyle}>{text}</h1>}
            </div>
            <div className="absolute -inset-[1px] bg-gradient-to-r from-gradientBlue0 via-gradientIndigo50 to-gradientPurple100  rounded-full"></div>
        </div>
    )
}

export default GradientBtn