/**
 * mockData.ts
 *
 * Central source of truth for all demo/portfolio mock data.
 * Replaces live API calls so the site is fully functional without a backend.
 *
 * Exported helpers provide stable, ID-consistent subsets for profile pages.
 */

import {
  packageCardProps,
  UserProfileDataProps,
  InfluencerReviewsProps,
  GetMyFaq,
  NewFaqData,
  InfluencerRateInfo,
  PaginationData,
} from "../../utils/type";

// ---------------------------------------------------------------------------
// Shared avatar / cover image pool (all resolved from /public)
// ---------------------------------------------------------------------------
const AVATARS = [
  "/Profile_avatar_placeholder.png",
  "/feedbacklady.png",
  "/feedbackman.png",
];

const COVER_IMAGES = [
  "/dummy_image.jpg",
  "/platform_instagram.jpg",
  "/platform_tiktok.jpg",
  "/platform_youtube.jpg",
  "/platform_twitter.jpg",
];

// Deterministic picks so the same index always gets the same image
const avatar = (i: number) => AVATARS[i % AVATARS.length];
const cover = (i: number) => COVER_IMAGES[i % COVER_IMAGES.length];

// ---------------------------------------------------------------------------
// MOCK INFLUENCER USERS  (used on /influencers page)
// ---------------------------------------------------------------------------
export const MOCK_INFLUENCERS: UserProfileDataProps[] = [
  {
    _id: "mock-user-01",
    id: "mock-user-01",
    profile: {
      username: "alexcreates",
      firstname: "Alex",
      lastname: "Carter",
      averageRating: 4.8,
    },
    description:
      "Crypto educator & DeFi analyst. Turning complex blockchain concepts into digestible content.",
    category: ["Crypto", "Tech", "Personal Finance"],
    avatar: avatar(0),
    backdrop: cover(1),
    socialMedia: { instagram: true, twitter: true },
    isActive: true,
    verified: true,
    accountType: "influencing",
  },
  {
    _id: "mock-user-02",
    id: "mock-user-02",
    profile: {
      username: "sophiestyle",
      firstname: "Sophia",
      lastname: "Lane",
      averageRating: 4.6,
    },
    description:
      "Fashion-forward content creator. Outfit inspo, brand deals & styling tips.",
    category: ["Fashion", "Beauty & Skincare", "Vlogging"],
    avatar: avatar(1),
    backdrop: cover(2),
    socialMedia: { instagram: true, tiktok: true },
    isActive: true,
    verified: true,
    accountType: "influencing",
  },
  {
    _id: "mock-user-03",
    id: "mock-user-03",
    profile: {
      username: "fitwithjordan",
      firstname: "Jordan",
      lastname: "Miles",
      averageRating: 4.9,
    },
    description:
      "Certified PT and nutrition coach. Helping you build your best body — one rep at a time.",
    category: ["Fitness", "Health & Fitness", "Self Development"],
    avatar: avatar(2),
    backdrop: cover(3),
    socialMedia: { youtube: true, instagram: true },
    isActive: true,
    verified: false,
    accountType: "influencing",
  },
  {
    _id: "mock-user-04",
    id: "mock-user-04",
    profile: {
      username: "techwithtara",
      firstname: "Tara",
      lastname: "Singh",
      averageRating: 4.7,
    },
    description:
      "Tech reviewer & gadget enthusiast. Honest reviews before you buy.",
    category: ["Tech", "Gaming", "Educational"],
    avatar: avatar(0),
    backdrop: cover(4),
    socialMedia: { youtube: true, twitter: true },
    isActive: false,
    verified: true,
    accountType: "influencing",
  },
  {
    _id: "mock-user-05",
    id: "mock-user-05",
    profile: {
      username: "chefmarco",
      firstname: "Marco",
      lastname: "Rossi",
      averageRating: 4.5,
    },
    description:
      "Italian chef sharing authentic recipes, restaurant reviews & food photography.",
    category: ["Food & Cooking", "Travel", "Photography & videography"],
    avatar: avatar(1),
    backdrop: cover(0),
    socialMedia: { instagram: true, tiktok: true, youtube: true },
    isActive: true,
    verified: true,
    accountType: "influencing",
  },
  {
    _id: "mock-user-06",
    id: "mock-user-06",
    profile: {
      username: "gamerwolf",
      firstname: "Ryan",
      lastname: "Wolf",
      averageRating: 4.3,
    },
    description:
      "Competitive gamer & streamer. FPS, RPG, reviews & gaming news.",
    category: ["Gaming", "Tech", "Vlogging"],
    avatar: avatar(2),
    backdrop: cover(1),
    socialMedia: { youtube: true, tiktok: true },
    isActive: true,
    verified: false,
    accountType: "influencing",
  },
  {
    _id: "mock-user-07",
    id: "mock-user-07",
    profile: {
      username: "travelnomad",
      firstname: "Priya",
      lastname: "Kapoor",
      averageRating: 4.9,
    },
    description:
      "Full-time traveller. Luxury & budget destinations, travel hacks and cultural immersion.",
    category: ["Travel", "Photography & videography", "Vlogging"],
    avatar: avatar(0),
    backdrop: cover(2),
    socialMedia: { instagram: true, youtube: true },
    isActive: true,
    verified: true,
    accountType: "influencing",
  },
  {
    _id: "mock-user-08",
    id: "mock-user-08",
    profile: {
      username: "artbyelena",
      firstname: "Elena",
      lastname: "Vasquez",
      averageRating: 4.4,
    },
    description:
      "Digital artist & illustrator. Commissions open. Art tutorials and process videos.",
    category: ["Art", "DIY & Crafts", "Educational"],
    avatar: avatar(1),
    backdrop: cover(3),
    socialMedia: { instagram: true, tiktok: true },
    isActive: true,
    verified: false,
    accountType: "influencing",
  },
  {
    _id: "mock-user-09",
    id: "mock-user-09",
    profile: {
      username: "finwithkev",
      firstname: "Kevin",
      lastname: "Brooks",
      averageRating: 4.6,
    },
    description:
      "Personal finance coach. Budgeting, investing & building wealth from zero.",
    category: ["Personal Finance", "Entrepreneurship", "Self Development"],
    avatar: avatar(2),
    backdrop: cover(4),
    socialMedia: { youtube: true, twitter: true },
    isActive: true,
    verified: true,
    accountType: "influencing",
  },
  {
    _id: "mock-user-10",
    id: "mock-user-10",
    profile: {
      username: "beautybynadia",
      firstname: "Nadia",
      lastname: "Hassan",
      averageRating: 4.8,
    },
    description:
      "Makeup artist & skincare enthusiast. Tutorials, honest product reviews & glam looks.",
    category: ["Beauty & Skincare", "Fashion", "Vlogging"],
    avatar: avatar(0),
    backdrop: cover(0),
    socialMedia: { instagram: true, tiktok: true, youtube: true },
    isActive: false,
    verified: true,
    accountType: "influencing",
  },
  {
    _id: "mock-user-11",
    id: "mock-user-11",
    profile: {
      username: "autowithdave",
      firstname: "Dave",
      lastname: "Nguyen",
      averageRating: 4.2,
    },
    description:
      "Car enthusiast & mechanic. Reviews, modifications, and buying guides.",
    category: ["Automotive", "Tech", "Vlogging"],
    avatar: avatar(1),
    backdrop: cover(1),
    socialMedia: { youtube: true, instagram: true },
    isActive: true,
    verified: false,
    accountType: "influencing",
  },
  {
    _id: "mock-user-12",
    id: "mock-user-12",
    profile: {
      username: "musicbylaila",
      firstname: "Laila",
      lastname: "Adams",
      averageRating: 4.7,
    },
    description:
      "Singer-songwriter & music producer. Covers, originals & music production tips.",
    category: ["Music & Instruments", "Art", "Educational"],
    avatar: avatar(2),
    backdrop: cover(2),
    socialMedia: { youtube: true, instagram: true, tiktok: true },
    isActive: true,
    verified: true,
    accountType: "influencing",
  },
];

// ---------------------------------------------------------------------------
// MOCK PACKAGES  (used on landing & /discover pages)
// ---------------------------------------------------------------------------
export const MOCK_PACKAGES: packageCardProps[] = [
  {
    _id: "mock-pkg-01",
    display: cover(1),
    description:
      "Sponsored Instagram post with story highlight and link-in-bio for 48 hours. Includes creative brief consultation.",
    price: 320,
    duration: 3,
    service: [{ platform: "Instagram", category: "Fashion" }],
    createdBy: {
      _id: "mock-user-02",
      profile: { firstname: "Sophia", lastname: "Lane", username: "sophiestyle" },
      avatar: avatar(1),
      isActive: true,
    },
  },
  {
    _id: "mock-pkg-02",
    display: cover(2),
    description:
      "TikTok product integration video (60 s). Authentic storytelling format with trending audio. Delivered in 2 days.",
    price: 180,
    duration: 2,
    service: [{ platform: "Tiktok", category: "Crypto" }],
    createdBy: {
      _id: "mock-user-01",
      profile: { firstname: "Alex", lastname: "Carter", username: "alexcreates" },
      avatar: avatar(0),
      isActive: true,
    },
  },
  {
    _id: "mock-pkg-03",
    display: cover(3),
    description:
      "YouTube dedicated review video (8–12 min). Full product walkthrough, pros/cons and CTA in the description.",
    price: 750,
    duration: 5,
    service: [{ platform: "Youtube", category: "Tech" }],
    createdBy: {
      _id: "mock-user-04",
      profile: { firstname: "Tara", lastname: "Singh", username: "techwithtara" },
      avatar: avatar(0),
      isActive: false,
    },
  },
  {
    _id: "mock-pkg-04",
    display: cover(4),
    description:
      "X (Twitter) thread + pinned promotional tweet for 72 hours. Ideal for brand launches and product announcements.",
    price: 95,
    duration: 1,
    service: [{ platform: "X", category: "Personal Finance" }],
    createdBy: {
      _id: "mock-user-09",
      profile: { firstname: "Kevin", lastname: "Brooks", username: "finwithkev" },
      avatar: avatar(2),
      isActive: true,
    },
  },
  {
    _id: "mock-pkg-05",
    display: cover(0),
    description:
      "Full fitness challenge collab on Instagram Reels (3 videos over 5 days). Tagged product placement with workout plan.",
    price: 440,
    duration: 5,
    service: [{ platform: "Instagram", category: "Fitness" }],
    createdBy: {
      _id: "mock-user-03",
      profile: { firstname: "Jordan", lastname: "Miles", username: "fitwithjordan" },
      avatar: avatar(2),
      isActive: true,
    },
  },
  {
    _id: "mock-pkg-06",
    display: cover(1),
    description:
      "TikTok 'Day in my life' vlog integration. Natural, non-scripted promotion reaching 50k+ engaged followers.",
    price: 210,
    duration: 2,
    service: [{ platform: "Tiktok", category: "Vlogging" }],
    createdBy: {
      _id: "mock-user-07",
      profile: { firstname: "Priya", lastname: "Kapoor", username: "travelnomad" },
      avatar: avatar(0),
      isActive: true,
    },
  },
  {
    _id: "mock-pkg-07",
    display: cover(2),
    description:
      "YouTube cooking tutorial featuring your product as the key ingredient. Recipe shared on all social channels.",
    price: 580,
    duration: 4,
    service: [{ platform: "Youtube", category: "Food & Cooking" }],
    createdBy: {
      _id: "mock-user-05",
      profile: { firstname: "Marco", lastname: "Rossi", username: "chefmarco" },
      avatar: avatar(1),
      isActive: true,
    },
  },
  {
    _id: "mock-pkg-08",
    display: cover(3),
    description:
      "Instagram beauty tutorial featuring your product. Step-by-step tutorial Reel + static post + story sequence.",
    price: 390,
    duration: 3,
    service: [{ platform: "Instagram", category: "Beauty & Skincare" }],
    createdBy: {
      _id: "mock-user-10",
      profile: { firstname: "Nadia", lastname: "Hassan", username: "beautybynadia" },
      avatar: avatar(0),
      isActive: false,
    },
  },
  {
    _id: "mock-pkg-09",
    display: cover(4),
    description:
      "TikTok gaming unboxing + first impressions (3–5 min). High-energy format with giveaway integration option.",
    price: 260,
    duration: 2,
    service: [{ platform: "Tiktok", category: "Gaming" }],
    createdBy: {
      _id: "mock-user-06",
      profile: { firstname: "Ryan", lastname: "Wolf", username: "gamerwolf" },
      avatar: avatar(2),
      isActive: true,
    },
  },
  {
    _id: "mock-pkg-10",
    display: cover(0),
    description:
      "YouTube car review or product integration for automotive brands. Covers specs, real-world usage & buying advice.",
    price: 890,
    duration: 5,
    service: [{ platform: "Youtube", category: "Automotive" }],
    createdBy: {
      _id: "mock-user-11",
      profile: { firstname: "Dave", lastname: "Nguyen", username: "autowithdave" },
      avatar: avatar(1),
      isActive: true,
    },
  },
  {
    _id: "mock-pkg-11",
    display: cover(1),
    description:
      "X (Twitter) crypto project deep-dive thread. Technical analysis, tokenomics breakdown and community Q&A.",
    price: 120,
    duration: 1,
    service: [{ platform: "X", category: "Crypto" }],
    createdBy: {
      _id: "mock-user-01",
      profile: { firstname: "Alex", lastname: "Carter", username: "alexcreates" },
      avatar: avatar(0),
      isActive: true,
    },
  },
  {
    _id: "mock-pkg-12",
    display: cover(2),
    description:
      "Instagram digital art showcase featuring your brand logo reimagined. Custom illustration posted to 80k followers.",
    price: 150,
    duration: 2,
    service: [{ platform: "Instagram", category: "Art" }],
    createdBy: {
      _id: "mock-user-08",
      profile: { firstname: "Elena", lastname: "Vasquez", username: "artbyelena" },
      avatar: avatar(1),
      isActive: true,
    },
  },
  {
    _id: "mock-pkg-13",
    display: cover(3),
    description:
      "YouTube music original or cover featuring your product placement. Organic integration into music video narrative.",
    price: 660,
    duration: 4,
    service: [{ platform: "Youtube", category: "Music & Instruments" }],
    createdBy: {
      _id: "mock-user-12",
      profile: { firstname: "Laila", lastname: "Adams", username: "musicbylaila" },
      avatar: avatar(2),
      isActive: true,
    },
  },
  {
    _id: "mock-pkg-14",
    display: cover(4),
    description:
      "TikTok travel destination feature. Your hotel, experience or product showcased during a real travel vlog.",
    price: 340,
    duration: 3,
    service: [{ platform: "Tiktok", category: "Travel" }],
    createdBy: {
      _id: "mock-user-07",
      profile: { firstname: "Priya", lastname: "Kapoor", username: "travelnomad" },
      avatar: avatar(0),
      isActive: true,
    },
  },
  {
    _id: "mock-pkg-15",
    display: cover(0),
    description:
      "Instagram Reels 3-part series on entrepreneurship, featuring your SaaS or business tool as part of the workflow.",
    price: 480,
    duration: 4,
    service: [{ platform: "Instagram", category: "Entrepreneurship" }],
    createdBy: {
      _id: "mock-user-09",
      profile: { firstname: "Kevin", lastname: "Brooks", username: "finwithkev" },
      avatar: avatar(2),
      isActive: true,
    },
  },
  {
    _id: "mock-pkg-16",
    display: cover(1),
    description:
      "YouTube educational tutorial using your EdTech or course platform. Curriculum walkthrough + student testimonial format.",
    price: 520,
    duration: 3,
    service: [{ platform: "Youtube", category: "Educational" }],
    createdBy: {
      _id: "mock-user-04",
      profile: { firstname: "Tara", lastname: "Singh", username: "techwithtara" },
      avatar: avatar(0),
      isActive: false,
    },
  },
];

// ---------------------------------------------------------------------------
// MOCK REVIEWS  (used in ViewPackageDetails & ViewUser)
// ---------------------------------------------------------------------------
export const MOCK_REVIEWS: InfluencerReviewsProps[] = [
  {
    createdBy: {
      _id: "reviewer-01",
      profile: { firstname: "James", lastname: "Okafor", username: "jamesokafor" },
      avatar: avatar(1),
      isActive: true,
    },
    rating: 5,
    message:
      "Absolutely phenomenal work. Delivered ahead of schedule and the engagement on the post was 3× our average. Will definitely rebook.",
    createdAt: "2025-11-10T08:23:00Z",
  },
  {
    createdBy: {
      _id: "reviewer-02",
      profile: { firstname: "Claire", lastname: "Dubois", username: "clairedubois" },
      avatar: avatar(2),
      isActive: false,
    },
    rating: 4,
    message:
      "Great collaboration. The content was high quality and on-brand. Small revision was needed but handled quickly and professionally.",
    createdAt: "2025-10-22T14:05:00Z",
  },
  {
    createdBy: {
      _id: "reviewer-03",
      profile: { firstname: "Olumide", lastname: "Adeyemi", username: "olumide_a" },
      avatar: avatar(0),
      isActive: true,
    },
    rating: 5,
    message:
      "Our campaign conversion rate jumped 40% during the promotion window. Highly recommend for any brand in the tech/crypto space.",
    createdAt: "2025-09-14T11:47:00Z",
  },
  {
    createdBy: {
      _id: "reviewer-04",
      profile: { firstname: "Hannah", lastname: "Kim", username: "hannahk" },
      avatar: avatar(1),
      isActive: true,
    },
    rating: 4,
    message:
      "Honest, creative and very responsive. The audience engagement was authentic — real comments, not bots. Would work with again.",
    createdAt: "2025-08-30T09:12:00Z",
  },
  {
    createdBy: {
      _id: "reviewer-05",
      profile: { firstname: "Carlos", lastname: "Mendez", username: "carlosm" },
      avatar: avatar(2),
      isActive: true,
    },
    rating: 5,
    message:
      "Top-tier influencer. Understood our brand voice immediately and didn't need many rounds of feedback. The video got 200k views.",
    createdAt: "2025-07-19T16:33:00Z",
  },
  {
    createdBy: {
      _id: "reviewer-06",
      profile: { firstname: "Amara", lastname: "Nwosu", username: "amara_nwosu" },
      avatar: avatar(0),
      isActive: false,
    },
    rating: 3,
    message:
      "Content quality was good but delivery was a day late. Communication could improve. Still a net positive for our brand awareness.",
    createdAt: "2025-06-05T10:01:00Z",
  },
  {
    createdBy: {
      _id: "reviewer-07",
      profile: { firstname: "Leo", lastname: "Fischer", username: "leofischer" },
      avatar: avatar(1),
      isActive: true,
    },
    rating: 5,
    message:
      "This influencer went above and beyond. Provided analytics screenshots, suggested posting times, and the ROI was exceptional.",
    createdAt: "2025-05-28T13:22:00Z",
  },
  {
    createdBy: {
      _id: "reviewer-08",
      profile: { firstname: "Zoe", lastname: "Wright", username: "zoewright" },
      avatar: avatar(2),
      isActive: true,
    },
    rating: 4,
    message:
      "Reliable and professional. Our product got genuine coverage that resonated with their audience. Sales bumped noticeably.",
    createdAt: "2025-04-12T07:55:00Z",
  },
];

// ---------------------------------------------------------------------------
// MOCK FAQs  (used on /user/[id] profile pages)
// ---------------------------------------------------------------------------
const BASE_FAQS: NewFaqData[] = [
  {
    faqId: "faq-01",
    question: "What's included in your standard package?",
    answer:
      "My standard package includes one piece of primary content (post, video, or story), a creative brief consultation, up to two rounds of revisions, and a performance report 7 days after publication.",
  },
  {
    faqId: "faq-02",
    question: "How long does it take to deliver?",
    answer:
      "Delivery time depends on the package selected — typically 1–5 working days. I'll confirm exact timelines after reviewing the brief.",
  },
  {
    faqId: "faq-03",
    question: "Do you offer custom packages?",
    answer:
      "Absolutely. If you need something not listed — a campaign bundle, long-term partnership, or multi-platform strategy — send me a message and we'll work something out.",
  },
  {
    faqId: "faq-04",
    question: "What information do you need before starting?",
    answer:
      "A clear brief including your brand values, target audience, key message, any links or assets, and deadlines. The more context you provide, the better the output.",
  },
];

// ---------------------------------------------------------------------------
// MOCK RATE INFO  (used on /user/[id] profile pages)
// ---------------------------------------------------------------------------
const BASE_RATE_INFO: InfluencerRateInfo = {
  averageRating: 4.6,
  totalReviews: 34,
  ratingDistribution: { 1: 1, 2: 2, 3: 3, 4: 9, 5: 19 },
};

// ---------------------------------------------------------------------------
// DEFAULT PAGINATION SHAPE
// ---------------------------------------------------------------------------
export const DEFAULT_PAGINATION: PaginationData = {
  totalItems: 0,
  currentPage: 1,
  totalPages: 1,
  pageSize: 10,
};

// ---------------------------------------------------------------------------
// HELPER FUNCTIONS
// Provides stable, ID-consistent data subsets for individual profile pages.
// ---------------------------------------------------------------------------

/**
 * Returns the mock influencer matching the given ID, or a sensible fallback
 * so the user page never renders empty even for unknown IDs.
 */
export function getMockUserById(id: string): UserProfileDataProps {
  return (
    MOCK_INFLUENCERS.find((u) => u._id === id) ??
    MOCK_INFLUENCERS[0]
  );
}

/**
 * Returns a deterministic slice of packages "owned" by the given user ID.
 * Falls back to the first 4 packages for unknown IDs.
 */
export function getMockPackagesByUserId(id: string): packageCardProps[] {
  const owned = MOCK_PACKAGES.filter((p) => p.createdBy?._id === id);
  return owned.length > 0 ? owned : MOCK_PACKAGES.slice(0, 4);
}

/**
 * Returns FAQs for any user (all share the same base FAQ list for the demo).
 */
export function getMockFaqsByUserId(_id: string): NewFaqData[] {
  return BASE_FAQS;
}

/**
 * Returns a deterministic slice of reviews for the given user ID.
 * Uses the ID string length as a seed for variety.
 */
export function getMockReviewsByUserId(id: string): InfluencerReviewsProps[] {
  const offset = id.length % MOCK_REVIEWS.length;
  const rotated = [
    ...MOCK_REVIEWS.slice(offset),
    ...MOCK_REVIEWS.slice(0, offset),
  ];
  return rotated.slice(0, 5);
}

/**
 * Returns mock rating info for any user (same base info with minor variance).
 */
export function getMockRateInfoByUserId(id: string): InfluencerRateInfo {
  // Vary average rating slightly per user using ID hash
  const variance = (id.charCodeAt(id.length - 1) % 5) * 0.1;
  return {
    ...BASE_RATE_INFO,
    averageRating: Math.min(5, +(BASE_RATE_INFO.averageRating! + variance - 0.2).toFixed(1)),
  };
}
