import { createSlice } from '@reduxjs/toolkit';


const userSlice = createSlice({
    name: 'user',
    initialState: {
        loader: false,
        token: null,
        userInfo: null,
        multiTrackCurrentTime: 0,
        playedChordList: null,
        copyAudio: null,
        usersList: [],
        isUserUpdate: false
    },
    reducers: {
        setLoader: (state, action) => {
            state.loader = action?.payload;
        },
        setToken: (state, action) => {
            state.token = action.payload;
        },
        setUserInfo: (state, action) => {
            state.userInfo = action.payload;
        },
        setMultiTrackCurrentTime: (state, action) => {
            state.multiTrackCurrentTime = action?.payload;
        },
        setPlayedChordList: (state, action) => {
            state.playedChordList = action?.payload;
        },
        setCopyAudio: (state, action) => {
            state.copyAudio = action.payload
        },
        setUsersList: (state, action) => {
            state.usersList = action.payload
        },
        setIsUserUpdate: (state, action) => {
            state.isUserUpdate = action.payload
        }
    },
});

export const { setLoader, setToken, setUserInfo, setMultiTrackCurrentTime, setPlayedChordList, setCopyAudio, setUsersList,setIsUserUpdate } = userSlice.actions;
export default userSlice.reducer;
