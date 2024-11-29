import InputsAndSearch from "@/modules/home/InputsAndSearch";
import { FiltersAndCards } from "./components/FiltersAndCards";

export const DiscoverPage = () => {
  return (
    <main className="pt-44">
      <section className="h-48 sm:h-24 w-full flex flex-col px-3 sm:px-6 md:px-14 lg:px-20 xl:px-28">
        <InputsAndSearch />
      </section>

      <FiltersAndCards />
    </main>
  );
};
