import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebaseConfig";

export const GetAllUsers = async (dispatch, userInfo, dispatchLoader) => {
    try {
        dispatchLoader(true)
        const usersCollectionRef = collection(db, 'users');
        const querySnapshot = await getDocs(usersCollectionRef); // Fetch all users

        const usersList = querySnapshot.docs
            .filter(doc => doc.id !== userInfo.uid) // Filter out the current user
            .map(doc => ({
                ...doc.data(),
                createdAt: new Date(
                    doc.data().createdAt.seconds * 1000 +
                    doc.data().createdAt.nanoseconds / 1e6
                ),
            }));

        dispatch(usersList)
    } catch (error) {
        console.error("Error fetching users: ", error.message);
    } finally {
        dispatchLoader(false)
    }
}