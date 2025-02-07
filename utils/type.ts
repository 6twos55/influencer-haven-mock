export interface ValidationErrors {
  email?: string;
  password?: string;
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

  folderName?: string;
}

export type CoinOption = {
  value: string;
  labelText: string;
  label: React.JSX.Element;
};
export interface PaymentData {
  price_amount: number;
  pay_address: string;
  pay_amount: number;
  network: string;
}

export interface UserProfileDataProps {
  email?: string;
  profile?: {
    username?: string;
    firstname?: string;
    lastname?: string;
    mobileNumber?: string;
    gender?: string;
  };
  balance?: {
    refferalBalance?: number;
    mainBalance?: number;
  };
  verified?: boolean;
  accountType?: "influencing" | "searching";
  socialMedia?: {
    twitter?: boolean;
    youtube?: boolean;
    instagram?: boolean;
    tiktok?: boolean;
  };
  description?: string;
  category?: string[];
  avatar?: string;
  backdrop?: string;
}

type Service = {
  platform: string;
  category: string;
};

type CreatedBy = {
  profile: {
    username: string;
    firstname?: string;
    lastname?: string;
  };
  _id?: string;
  category?: string[];
  avatar?: string;
};

export type packageCardProps = {
  _id: string;
  display: string | null;
  service: Service[];
  description: string;
  price: number;
  duration: string;
  createdBy?: CreatedBy;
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
  createdBy: CreatedBy[];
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
  canEdit?: boolean;
  userData: UserProfileDataProps;
  packages: packageCardProps[];
  getFaqs: NewFaqData[];
  packagePaginationData: PaginationData;
  closeFunc?: () => void;
  fetchPackages?: () => void;
  fetchFaqs?: () => void;
  fetchUser?: () => void;
  pageChange: (value: number) => void;
};
