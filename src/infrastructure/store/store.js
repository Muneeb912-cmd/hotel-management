// src/infrastructure/store/store.js
import thunk from "redux-thunk"; // middleware for handling async actions
import hotelReducer from "./reducers/hotelReducer"; // hotel reducer
import roomReducer from "./reducers/roomReducer"; // room reducer
import userReducer from "./reducers/userReducer";
import imageReducer from "./reducers/imageReducer";
import settingsReducer from "./reducers/settingsReducer";
import checkinReducer from "./reducers/checkinReducer";
import checkoutReducer from "./reducers/checkoutReducer";
import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer, createTransform } from "redux-persist";
import AsyncStorage from "@react-native-async-storage/async-storage";
import thunk from "redux-thunk"; // redux-thunk middleware

const persistHotelTransform = createTransform(
  (inboundState) => {
    return { currentHotel: inboundState.currentHotel };
  },
  (outboundState) => {
    return { currentHotel: outboundState.currentHotel };
  },
  { whitelist: ["hotel"] }
);

const persistConfig = {
  key: "root",
  storage: AsyncStorage,
  whitelist: ["hotel", "rooms",],
  transforms: [persistHotelTransform],
};

const persistedHotelReducer = persistReducer(persistConfig, hotelReducer);
const persistedRoomReducer = persistReducer(persistConfig, roomReducer);
const persisteduserReducer = persistReducer(persistConfig, userReducer);
const persistedimageReducer = persistReducer(persistConfig, imageReducer);
const persistedsettingsReducer = persistReducer(persistConfig, settingsReducer);
const persistedcheckinReducer = persistReducer(persistConfig, checkinReducer);
const persistedcheckoutReducer = persistReducer(persistConfig, checkoutReducer);

export const store = configureStore({
  reducer: {
    hotel: persistedHotelReducer,
    rooms: persistedRoomReducer,
    users: persisteduserReducer,
    images: persistedimageReducer,
    setting: persistedsettingsReducer,
    checkin: persistedcheckinReducer,
    checkout: persistedcheckoutReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }).concat(thunk),
});

export const persistor = persistStore(store);
