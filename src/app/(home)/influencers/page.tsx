import InfluencersPage from "@/pageComponent/influencers";

const Page = ({ searchParams }: { searchParams: { username: string } }) => {
  return <InfluencersPage username={searchParams.username} />;
};

export default Page;
