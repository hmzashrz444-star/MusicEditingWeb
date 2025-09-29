
import { signOut } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import { destroyCookie } from 'nookies';
import { errorToast, successToast } from '@/helpers/Toast';

export const logout = async (router, dispatchLoader, dispatch) => {
    try {
        dispatchLoader(true)
        await signOut(auth);
        await destroyCookie(null, 'token');
        await destroyCookie(null, 'role');
        dispatch && dispatch()
        router.push('/login');
        dispatchLoader(false)
        successToast('Logged out successfully!')
    } catch (error) {
        errorToast('Something went wrong. Please try again.')
        console.error('Error signing out:', error);
    }
};