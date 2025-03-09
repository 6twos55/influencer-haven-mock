"use client";

import { useState } from "react";
import InputsAndSearch from "@/modules/home/InputsAndSearch";
import { FiltersAndCards } from "./components/FiltersAndCards";

export const DiscoverPage = () => {
  const defaultFilters = {
    priceRange: "",
    duration: "",
    platform: "",
    category: "",
  };
  const [filters, setFilters] = useState(defaultFilters);

  return (
    <main className="px-4 py-4 font-raleway lg:px-8 lg:py-6 xl:px-16 xl:py-6">
      <div className="lg:text-[3rem] text-[2rem] mb-4 font-medium">
        Discover
      </div>
      <section className="h-48 sm:h-24 w-full flex flex-col">
        <InputsAndSearch setFilters={setFilters} />
      </section>

      <FiltersAndCards
        defaultFilters={defaultFilters}
        filters={filters}
        setFilters={setFilters}
      />
    </main>
  );
};
