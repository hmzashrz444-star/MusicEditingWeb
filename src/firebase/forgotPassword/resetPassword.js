import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { errorToast, successToast } from "@/helpers/Toast";


export const resetPassword = async (email, router) => {
    try {
        await sendPasswordResetEmail(auth, email);
        console.log('Password reset email sent successfully');
        router.push('/login')
        successToast('Password reset email sent! Check your inbox.')
        return { success: true, message: 'Password reset email sent successfully' };
    }
    catch (error) {
        console.log('Error sending password reset email:', error);
        let errorMessage;
        if (error.code === 'auth/invalid-email') {
            errorMessage = 'Invalid email address.';
            errorToast('Invalid email address.')
        }
        else if (error.code === 'auth/user-not-found') {
            errorMessage = 'No user found with this email.';
            errorToast('No user found with this email.')
        }
        else {
            errorMessage = 'Failed to send reset email. Please try again later.';
            errorToast('Failed to send reset email. Please try again later.')
        }
        return { success: false, message: errorMessage };

    }
};
