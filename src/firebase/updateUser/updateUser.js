import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { errorToast, successToast } from "@/helpers/Toast";

export const UpdateUser = async (uid, userStatus, dispatch) => {
    try {
        const userDocRef = doc(db, "users", uid);
        await updateDoc(userDocRef, { userStatus: userStatus });
        dispatch()
        successToast('User updated successfully.')
    } catch (error) {
        console.error("Error updating user: ", error.message);
        errorToast('Something went wrong. Please try again.')
    }
}