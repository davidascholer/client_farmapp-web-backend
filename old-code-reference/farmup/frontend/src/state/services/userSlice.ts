import { UserFarmonProfileType } from "@/shared/types";
import { createSlice } from "@reduxjs/toolkit";

const initialState: UserFarmonProfileType & { signedIn: boolean } = {
  id: -1,
  email: "",
  first_name: "",
  last_name: "",
  phone: "",
  address: "",
  birth_date: "",
  profile_picture_url: "",
  last_visit: "",
  date_joined: "",
  saved_farms: [],
  notifications: [],
  messages: [],
  settings: {
    theme: "dark",
  },
  is_farmer: false,
  signedIn: false,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserDetails: (state, action) => {
      state.id = action.payload.user.id;
      state.email = action.payload.user.email;
      state.first_name = action.payload.user.first_name;
      state.last_name = action.payload.user.last_name;
      state.phone = action.payload.user.phone;
      state.address = action.payload.user.address;
      state.birth_date = action.payload.user.birth_date;
      state.profile_picture_url = action.payload.user.profile_picture_url;
      state.last_visit = action.payload.user.last_visit;
      state.date_joined = action.payload.user.date_joined;
      state.settings = action.payload.user.settings;
      state.signedIn = true;
    },
    setExpandedUserDetails: (state, action) => {
      state.saved_farms = action.payload.profile.saved_farms;
      state.notifications = action.payload.profile.notifications;
      state.messages = action.payload.profile.messages;
      state.is_farmer = action.payload.profile.is_farmer;
    },
    setUserFirstName: (state, action) => {
      state.first_name = action.payload;
    },
    setUserLastName: (state, action) => {
      state.last_name = action.payload;
    },
    setUserPhone: (state, action) => {
      state.phone = action.payload;
    },
    setUserAddress: (state, action) => {
      state.address = action.payload;
    },
    setUserBirthDate: (state, action) => {
      state.birth_date = action.payload;
    },
    setUserProfilePictureUrl: (state, action) => {
      state.profile_picture_url = action.payload;
    },
    setUserSavedFarms: (state, action) => {
      state.saved_farms = action.payload;
    },
    setUserNotifications: (state, action) => {
      state.notifications = action.payload;
    },
    setUserMessages: (state, action) => {
      state.messages = action.payload;
    },
    replaceUserSettings: (state, action) => {
      state.settings = action.payload;
    },
    setUserSettingsTheme: (state, action) => {
      state.settings.theme = action.payload;
    },
    signOut: (state) => {
      state.signedIn = false;
      state.email = "";
    },

  },
});

export const { setUserDetails, setExpandedUserDetails, setUserFirstName, setUserLastName, setUserPhone, setUserAddress, setUserBirthDate, setUserProfilePictureUrl, setUserSavedFarms, setUserNotifications, setUserMessages, replaceUserSettings, setUserSettingsTheme, signOut } = userSlice.actions;

export default userSlice.reducer;
