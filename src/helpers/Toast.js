import toast from "react-hot-toast"

export const successToast = (msg = 'Success!') => {
    toast.success(msg)
}

export const errorToast = (msg = 'Error!') => {
    toast.error(msg)
}