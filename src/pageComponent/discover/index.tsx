import InputsAndSearch from "@/modules/home/InputsAndSearch";
import { FiltersAndCards } from "./components/FiltersAndCards";

export const DiscoverPage = () => {
  return (
    <main className="px-4 py-4 font-raleway lg:px-8 lg:py-6 xl:px-16 xl:py-6">
      <div className="lg:text-[3rem] md:text-[2rem] text-[1rem] font-medium">
        Discover
      </div>
      <section className="h-48 sm:h-24 w-full flex flex-col">
        <InputsAndSearch />
      </section>

      <FiltersAndCards />
    </main>
  );
};
