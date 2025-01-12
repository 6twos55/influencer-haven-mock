import Link from "next/link";
import React from "react";
import CreateFolder from "./components/CreateFolder";

const SavedFolder = () => {
  const folders = [
    {
      id: 1,
      title: "Voice Over",
      description: "(5 Influencers)",
      images: [
        {
          url: "https://images.pexels.com/photos/15838266/pexels-photo-15838266/free-photo-of-camping-among-trees-with-city-behind-at-night.jpeg?auto=compress&cs=tinysrgb&w=800&lazy=load",
          alt: "Camping among trees with city behind at night",
        },
        {
          url: "https://images.pexels.com/photos/29699865/pexels-photo-29699865/free-photo-of-surfer-headed-to-ocean-at-santa-barbara-beach.jpeg?auto=compress&cs=tinysrgb&w=800&lazy=load",
          alt: "Surfer headed to ocean at Santa Barbara beach",
        },
        {
          url: "https://images.pexels.com/photos/29588752/pexels-photo-29588752/free-photo-of-vibrant-yellow-industrial-building-exterior.jpeg?auto=compress&cs=tinysrgb&w=800&lazy=load",
          alt: "Vibrant yellow industrial building exterior",
        },
      ],
    },
    {
      id: 2,
      title: "Verified Influencers",
      description: "(8 Influencers)",
      images: [
        {
          url: "https://images.pexels.com/photos/15838266/pexels-photo-15838266/free-photo-of-camping-among-trees-with-city-behind-at-night.jpeg?auto=compress&cs=tinysrgb&w=800&lazy=load",
          alt: "Camping among trees with city behind at night",
        },
        {
          url: "https://images.pexels.com/photos/29699865/pexels-photo-29699865/free-photo-of-surfer-headed-to-ocean-at-santa-barbara-beach.jpeg?auto=compress&cs=tinysrgb&w=800&lazy=load",
          alt: "Surfer headed to ocean at Santa Barbara beach",
        },
        {
          url: "https://images.pexels.com/photos/29588752/pexels-photo-29588752/free-photo-of-vibrant-yellow-industrial-building-exterior.jpeg?auto=compress&cs=tinysrgb&w=800&lazy=load",
          alt: "Vibrant yellow industrial building exterior",
        },
      ],
    },
  ];

  return (
    <div className="px-4 py-4 font-raleway lg:px-8 lg:py-6 xl:px-16 xl:py-6">
      <div className="flex justify-between items-center">
        <div className="text-[3rem] font-medium">Saved</div>
        <CreateFolder />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-10 mt-8">
        {folders.map((folder) => (
          <Link
            key={folder.id}
            href={`/saved_folder/${folder.id}`}
            className="flex flex-col cursor-pointer items-start w-full gap-2 group "
          >
            <div className="relative max-w-sm w-full h-56 mx-auto">
              {folder.images.map((image, index) => (
                <div
                  key={index}
                  className="absolute top-0 left-0 w-full h-full"
                  style={{
                    transform: `translate(${index * 8}px, ${index * -8}px)`,
                    zIndex: folder.images.length - index,
                  }}
                >
                  <img
                    src={image.url}
                    alt={image.alt}
                    className={`w-full transition-all duration-300 ease-in-out rounded-lg shadow-md h-full object-cover    
                    ${index === 1 ? "group-hover:-rotate-2" : ""}
                    ${index === 2 ? "group-hover:rotate-2" : ""} `}
                  />
                </div>
              ))}
            </div>

            <div className="flex items-start flex-col">
              <span className="text-[1.4rem]">{folder.title}</span>
              <span className="text-[14px] text-gray-400">
                {folder.description}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SavedFolder;
