import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  Balance,
  IsProfileComplete,
  Profile,
  Referrals,
  Settings,
  SocialMedia,
  wallet,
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
  wallet: wallet;
  settings: Settings;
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
    averageRating: 0,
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
  wallet: {
    currency: "",
    walletAddress: "",
    usdcBalance: 0,
  },
  settings: {
    isTwoFactorAuth: {
      is2FAEnabled: false,
    },
    notification: {
      emailNotification: false,
      loginNotification: false,
      accountNotification: false,
      activityNotification: false,
    },
    vacationMode: false,
  },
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

    updateUser(
      state,
      action: PayloadAction<{
        username?: string;
        avatar?: string;
        backdrop?: string;
        description?: string;
      }>
    ) {
      return {
        ...state,
        profile: {
          ...state.profile,
          username: action.payload.username || state.profile.username,
        },
        avatar: action.payload.avatar || state.avatar,
        backdrop: action.payload.backdrop || state.backdrop,
        description: action.payload.description || state.description,
      };
    },

    clearState: () => initialState,
  },
});

export const { setUser, clearState, updateUser } = authSlice.actions;

export default authSlice.reducer;
