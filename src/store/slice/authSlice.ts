import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  Balance,
  IsProfileComplete,
  Profile,
  Referrals,
  SocialMedia,
} from "../../../utils/type";

interface UserState {
  id: string;
  email: string;
  profile: Profile;
  balance: Balance;
  influencer: boolean;
  verified: boolean;
  accountType: string;
  socialMedia: SocialMedia;
  description: string;
  category: string[];
  avatar: string;
  backdrop: string;
  referrals: Referrals;
  isProfileComplete: IsProfileComplete;
  isAuthenticated: boolean;
}

const initialState: UserState = {
  id: "",
  email: "",
  profile: {
    username: "",
    firstname: "",
    lastname: "",
    mobileNumber: "",
    gender: "",
  },
  balance: {
    refferalBalance: 0,
    mainBalance: 0,
  },
  influencer: false,
  verified: false,
  accountType: "",
  socialMedia: {
    twitter: false,
    youtube: false,
    instagram: false,
    tiktok: false,
  },
  description: "",
  category: [],
  avatar: "",
  backdrop: "",
  referrals: {
    referralId: "",
    referredBy: "",
    totalReferred: 0,
  },
  isProfileComplete: {
    regularProfile: false,
    influencerSet: false,
  },
  isAuthenticated: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<Partial<UserState>>) {
      return {
        ...state,
        ...action.payload,
      };
    },

    clearState: () => initialState,
  },
});

export const { setUser, clearState } = authSlice.actions;

export default authSlice.reducer;
