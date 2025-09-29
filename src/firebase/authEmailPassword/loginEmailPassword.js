import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../firebaseConfig';
import { setCookie } from 'nookies';
import { doc, getDoc } from 'firebase/firestore';

export const LoginWithEmailPassword = async (email, password, router, successToast, errorToast, dispatch) => {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        const token = user.accessToken;
        const userDetails = (await getDoc(doc(db, 'users', user.uid))).data();
        dispatch(userDetails)
        setCookie(null, 'token', token, {
            maxAge: 30 * 24 * 60 * 60, // Expires in 30 days
            path: '/',
        });
        setCookie(null, 'role', userDetails?.role, {
            maxAge: 30 * 24 * 60 * 60, // Expires in 30 days
            path: '/',
        });
        successToast('Logged In Successfully!')
        router.push('/dashboard');
    } catch (error) {
        if (error.code === 'auth/invalid-credential') {
            errorToast('Invalid Credentials');
        } else if (error.code === 'auth/too-many-requests') {
            errorToast('Your account has been temporarily disabled due to too many failed login attempts. Please try again later or reset your password.');
        } else {
            errorToast('Something went wrong. Please try again later.');
        }
        console.log("Error logging in: ", error.code);
    }
};
