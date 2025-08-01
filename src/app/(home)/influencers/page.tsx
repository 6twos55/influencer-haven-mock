"use client";

import InfluencersPage from "@/pageComponent/influencers";
import { useSearchParams } from "next/navigation";

const Page = () => {
  const searchParams = useSearchParams();
  const username = searchParams.get("username") || "";
  return <InfluencersPage username={username} />;
};

export default Page;
