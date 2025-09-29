
const InputField = ({ placeHolder = 'PlaceHolder',name ,type = 'text', onchange, borderColor = "border-appGreyC9" }) => {
    return (
        <input
            type={type}
            name={name}
            autoComplete={'on'}
            placeholder={placeHolder}
            onChange={(e) => onchange(e.target.value)}
            className={`font-light text-base text-appGreyD8 bg-transparent border-b ${borderColor} pb-1.5 w-full focus:outline-none`}
        />
    )
}

export default InputField