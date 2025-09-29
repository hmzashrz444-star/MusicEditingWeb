import { configureStore } from '@reduxjs/toolkit';
import userReducer from './Slice';
import storage from 'redux-persist/lib/storage';
import { persistReducer, persistStore } from 'redux-persist';


const persistConfig = {
  key: 'root', 
  storage,
  whitelist: ['userInfo'],
};

const persistedReducer = persistReducer(persistConfig, userReducer);


const store = configureStore({
  reducer: {
    user: persistedReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);
export default store;
