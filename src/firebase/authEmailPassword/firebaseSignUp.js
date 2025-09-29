import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebaseConfig";
import { doc, setDoc } from "firebase/firestore";
import { errorToast, successToast } from "@/helpers/Toast";

export const SignUpWithEmailPassword = async (name, email, password, router) => {
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        await setDoc(doc(db, "users", user.uid), {
            uid: user.uid,
            name: name,
            email: email,
            // password: password,
            role: 'user',
            userStatus:'inActive',
            createdAt: new Date(),
        });

        router.push('/login');
        successToast('Account created successfully!')
    } catch (error) {
        errorToast('Something went wrong. Please try again.')
        console.error("Error signing up: ", error.message);
    }
};
