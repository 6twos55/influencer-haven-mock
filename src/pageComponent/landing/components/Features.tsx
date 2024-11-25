import FeaturesBox from "@/modules/landing/FeaturesBox";
import { StaticImageData } from "next/image";
import { ReactNode } from "react";

interface Features {
  features: {
    icon: StaticImageData,
    title: string,
    body: string
  }[];
}

const Features = ({features}: Features) => {
  return (
    <section className="my-28 sm:my-32 md:my-36 lg:my-64 mx-4 sm:mx-8 md:mx-14 xl:mx-32 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7 lg:gap-10 xl:gap-14">
        {features.map((feature, index) => (
          <FeaturesBox
            key={index}
            icon={feature.icon}
            title={feature.title}
            body={feature.body}
          />
        ))}
      </section>
  )
}

export default Features;