import { BsArrowRight } from "react-icons/bs";
import ProductCard from "@/modules/landing/ProductCard";
import { Button } from "@/components/ui/button";

import { ReactNode } from "react";
import Link from "next/link";

interface PopularCard {
  popularCards: {
    id: number;
    name: string;
    username: string;
    coverImg: string;
    socials: string;
    price: number;
    market: string;
    description: string;
    stars: number;
  }[];
}

const Influencers = ({ popularCards }: PopularCard) => {
  return (
    <section className="flex flex-col ml-2 sm:ml-5 md:ml-10 lg:ml-[52px]">
      <div>
        <header className="mb-6 sm:mb-8 md:mb-12">
          <h2 className="text-[17.5px] sm:text-[22px] md:text-[25px] lg:text-[28px] font-bold">
            Social Media Influencers
          </h2>
        </header>

        {popularCards && popularCards.length > 0 ? (
          <>
            <div className="relative z-10 flex flex-col gap-9 sm:gap-14 md:gap-16">
              <section className="flex overflow-x-auto scrollbar-hide scroll-smooth">
                {popularCards.map((card) => (
                  <ProductCard
                    key={card.id}
                    name={card.name}
                    username={card.username}
                    coverImg={card.coverImg}
                    socials={card.socials}
                    price={card.price}
                    market={card.market}
                    description={card.description}
                    stars={card.stars}
                  />
                ))}
              </section>

              <section className="flex overflow-x-auto scrollbar-hide scroll-smooth">
                {popularCards.map((card) => (
                  <ProductCard
                    key={card.id}
                    name={card.name}
                    username={card.username}
                    coverImg={card.coverImg}
                    socials={card.socials}
                    price={card.price}
                    market={card.market}
                    description={card.description}
                    stars={card.stars}
                  />
                ))}
              </section>
            </div>
          </>
        ) : (
          <></>
        )}

        <div className="mr-2 sm:mr-0 mt-14 sm:mt-20 md:mt-24 flex justify-center">
          <Button variant="outline" asChild>
            <Link
              href={"/discover"}
              className="py-4 sm:py-6 px-4 sm:px-10 md:px-14 border-2 font-semibold !rounded-2xl flex gap-2 hover:gap-3 sm:gap-3 sm:hover:gap-4 hover:transition-all hover:duration-75 items-center"
            >
              <span className="text-[13px] sm:text-[15px] md:text-base">
                Search all influencers
              </span>
              <BsArrowRight className="text-xl" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Influencers;
