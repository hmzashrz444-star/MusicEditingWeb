import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth, db } from '../firebaseConfig';
import { doc, setDoc } from 'firebase/firestore';
import { errorToast, successToast } from '@/helpers/Toast';

export const signUpWithGoogle = async () => {
    const provider = new GoogleAuthProvider();

    try {

        const result = await signInWithPopup(auth, provider);
        const user = result.user;
        await setDoc(doc(db, "users", user.uid), {
            uid: user.uid,
            name: user.displayName,
            email: user.email,
            role: 'user',
            userStatus:'inActive',
            createdAt: new Date().toISOString(),
        });
        successToast('Account created successfully!')
        return user;

    } catch (error) {
        errorToast('Something went wrong. Please try again later.')
        console.log('Google sign-up error:', error);
        // throw error;
    }
};
