export interface ValidationErrors {
  email?: string;
  password?: string;
  confirmPassword?: string;
  newPassword?: string;
  oldPassword?: string;
  firstname?: string;
  lastname?: string;
  username?: string;
  otpInput?: string;

  category?: string;
  price?: string;
  question?: string;
  answer?: string;
  priceValue?: string;
  selectedPlatform?: string;
  selectedCategory?: string;
  selectedDuration?: string;
  description?: string;
  rating?: string;

  folderName?: string;
}

export interface SinglePackageData {
  packageId: string;
  display: string | null;
  description: string;
  platform: string;
  price: number;
  duration: number;
  total_views: number;
  createdBy?: CreatedBy;
}

export type CoinOption = {
  value: string;
  labelText: string;
  label: React.JSX.Element;
};
export interface PaymentData {
  price_amount?: number;
  pay_address: string;
  pay_amount: number;
  network?: string;
  currency?: string;
}

export interface UserProfileDataProps {
  email?: string;
  id?: string;
  _id?: string;
  profile?: {
    averageRating?: number;
    username?: string;
    firstname?: string;
    lastname?: string;
    mobileNumber?: string;
    gender?: string;
  };
  balance?: Balance;
  verified?: boolean;
  accountType?: "influencing" | "searching";
  socialMedia?: SocialMedia;
  description?: string;
  category?: string[];
  avatar?: string;
  backdrop?: string;
  isActive?: boolean;
}

export interface Balance {
  refferalBalance?: number;
  mainBalance?: number;
}
export interface Settings {
  isTwoFactorAuth: {
    is2FAEnabled: boolean;
  };
  notification: {
    emailNotification: boolean;
    loginNotification: boolean;
    accountNotification: boolean;
    activityNotification: boolean;
  };
  vacationMode: boolean;
}

export interface SocialMedia {
  twitter?: boolean;
  youtube?: boolean;
  instagram?: boolean;
  tiktok?: boolean;
}

type Service = {
  platform: string;
  category: string;
};

export interface Profile {
  username?: string;
  firstname?: string;
  lastname?: string;
  mobileNumber?: string;
  gender?: string;
  averageRating?: number;
}

type CreatedBy = {
  profile: Profile;
  _id?: string;
  category?: string[];
  avatar?: string;
  isActive?: boolean;
};

export type packageCardProps = {
  _id: string;
  display: string | null;
  service: Service[];
  description: string;
  price: number;
  duration: number;
  createdBy?: CreatedBy;
};

export type InfluencerRateInfo = {
  averageRating?: number;
  totalReviews?: number;
  ratingDistribution?: {
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
  };
};

export type InfluencerReviewsProps = {
  createdBy: CreatedBy;
  rating: number;
  message: string;
  createdAt: string;
};

export type Filters = {
  priceRange: string;
  duration: string;
  platform: string;
  category: string;
};

export type GetMyFaq = {
  _id: string;
  answer: string;
  question: string;
};

export type GetSavedFolder = {
  _id: string;
  folderName: string;
  savedContent?: SavedContent[] | null;
};

export type GetSavedFolderContent = {
  folderId: string;
  folderName: string;
  _id?: string;
  savedContent?: SavedContent[];
};

export type SavedContent = {
  description: string;
  display: string;
  price: number;
  _id: string;
  packageId: string;
  createdBy: CreatedBy;
  service: Service[];
};

export type PaginationData = {
  totalItems: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
};

export type NewFaqData = {
  faqId: string;
  answer: string;
  question: string;
};

export type profilePropsComponent = {
  loading: boolean;
  error: string | null;
  owned: boolean;
  edit?: boolean;
  canEdit: boolean;
  userData: UserProfileDataProps;
  packages: packageCardProps[];
  getFaqs: NewFaqData[];
  getInfluencerRateInfo: InfluencerRateInfo;
  packagePaginationData: PaginationData;
  paginationReviewsData: PaginationData;
  getInfluencerReviews: InfluencerReviewsProps[];

  closeFunc?: () => void;
  fetchPackages?: () => void;
  fetchInfluencerRateInfo?: () => void;
  fetchInfluencerReviews?: () => void;
  fetchFaqs?: () => void;
  fetchUser?: () => void;
  pageChange: (value: number) => void;
  pageChangeReviews: (value: number) => void;
  messageStarter?: () => void;
  messageLoading?: boolean;
};

export interface IsProfileComplete {
  regularProfile: boolean;
  influencerSet: boolean;
}

export interface wallet {
  currency: string;
  walletAddress: string;
  usdcBalance: number;
}

export interface Referrals {
  referralId: string;
  referredBy: string;
  totalReferred: number;
}

export interface Participant {
  _id: string;
  profile: Profile;
  avatar: string;
  isActive: boolean;
}

export interface LastMessage {
  lastSender: boolean;
  includeImage: boolean;
  includeAudio: boolean;
  includeVideo: boolean;
  includeFile: boolean;
  unread: boolean;
  unreadCount: number;
  message?: string;
  audio?: boolean;
}

export interface MessageChatList {
  conversationId: string;
  lastMessage: LastMessage;
  updatedAt: string;
  participants: Participant[];
}

export interface MessageChat {
  role: "agent" | "user";
  messageId: string;
  unread: boolean;
  content: string;
  date: string;
  time: string;
  imageSrc?: string[];
  videoSrc?: string[];
  documentSrc?: string[];
  audioSrc?: string;
}

export interface AllBookedOrder {
  executor?: {
    _id: string;
    avatar: string;
    isActive: boolean;
    profile: {
      firstname: string;
      lastname: string;
    };
  };
  createdBy?: {
    _id: string;
    avatar: string;
    isActive: boolean;
    profile: {
      firstname: string;
      lastname: string;
    };
  };
  price: number;
  status: string;
  accepted: null | string;
  completed: null | string;
  paymentDetails: {
    paymentStatus: string;
  };
  createdAt: string;
  orderId: string;
  packageImage: string;
  canMakePayment: boolean;
  canAcceptOrder: boolean;
  canCompleteOrder: boolean;
  canApprove: boolean;
  metaData?: {
    note: string;
  };
  package: {
    display: string;
    service?: Service[];
    description: string;
  };
}

export interface OrderStatistics {
  totalOrders: number;
  orderPaymentDetailsPaymentStatusPending: number;
  paymentConfirmed: number;
  orderAwaitingApproval: number;
  orderCompleted: number;
  totalOrderPrice: number;
}

export interface SingleOrder {
  createdBy?: {
    _id: string;
    avatar: string;
    profile: {
      username: string;
      firstname: string;
      lastname: string;
      mobileNumber: string;
      gender: string;
      averageRating: number;
    };
  };
  executor?: {
    _id: string;
    avatar: string;
    profile: {
      username: string;
      firstname: string;
      lastname: string;
      mobileNumber: string;
      gender: string;
      averageRating: number;
    };
  };
  package: {
    isEnabled: boolean;
    display: string;
    service: {
      platform: string;
      category: string;
    }[];
    description: string;
  };
  referenceId: string;
  price: number;
  status: string;
  accepted: boolean | null;
  completed: boolean | null;
  paymentCreated: boolean;
  duration: number;
  paymentDetails: {
    paymentType: string | null;
    cryptoPayments: string | null;
    paymentStatus: string;
    paid: boolean;
    expirationTimeSet: boolean;
    expirationTime: string | null;
  };
  metaData: {
    note: string;
  };
  createdAt: string;
  orderId: string;
  canAcceptOrder: boolean;
  canApprove: boolean;
  canCompleteOrder: boolean;
  canMakePayment: boolean;
  packageImage: string;
}
