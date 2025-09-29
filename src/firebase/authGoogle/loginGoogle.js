import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth, db } from '../firebaseConfig';
import { setCookie } from 'nookies';
import { errorToast, successToast } from '@/helpers/Toast';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export const loginWithGoogle = async (dispatch) => {
    const provider = new GoogleAuthProvider();
    try {
        const result = await signInWithPopup(auth, provider);
        const credential = GoogleAuthProvider.credentialFromResult(result);
        const token = credential.accessToken;
        const user = result.user;
        let userDetails = (await getDoc(doc(db, 'users', user.uid))).data();
        if (!userDetails) {
            userDetails = {
                uid: user.uid,
                name: user.displayName,
                email: user.email,
                role: 'user',
                userStatus: 'inActive',
                createdAt: new Date().toISOString(),
            }
            await setDoc(doc(db, "users", user.uid), userDetails);
        }
        dispatch(userDetails)
        // Store token in cookies
        setCookie(null, 'token', token, {
            maxAge: 30 * 24 * 60 * 60, // Expires in 30 days
            path: '/',
        });
        setCookie(null, 'role', userDetails?.role, {
            maxAge: 30 * 24 * 60 * 60, // Expires in 30 days
            path: '/',
        });
        successToast('Logged In Successfully!')
        return user;
    } catch (error) {
        if (error.code === 'auth/unauthorized-domain') {
            errorToast('Invalid Credentials');
        } else {
            errorToast('Something went wrong. Please try again later.');
        }
        console.log('Google login error:', error);
        // throw error;
    }
};
