import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebaseConfig";
import { doc, setDoc } from "firebase/firestore";
import { errorToast, successToast } from "@/helpers/Toast";

export const CreateUser = async (payload, setIsAddUser,dispatch) => {
    try {
        const { firstName, lastName, email, password } = payload
        const userCredential = await createUserWithEmailAndPassword(auth, email.trim(), password);
        const user = userCredential.user;
        await setDoc(doc(db, 'users', user.uid), {
            uid: user.uid,
            email: email.trim(),
            name: firstName.trim() + ' ' + lastName.trim(),
            role: 'user',
            userStatus:'inActive',
            createdAt: new Date(),
        });
        dispatch()
        successToast('Account created successfully!')
        setIsAddUser()
    } catch (error) {
        if (error.code === 'auth/email-already-in-use') { // Fixed the string comparison
            errorToast('Email already exist');
        } else if (error.code === 'auth/weak-password') {
            errorToast('Password should be at least 6 characters');
        } else {
            errorToast('Something went wrong. Please try again.')
        }
    }
}