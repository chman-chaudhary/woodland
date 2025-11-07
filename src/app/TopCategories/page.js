import Image from "next/image";
import React from "react";

const Page = () => {
  const cards = [
    {
      title: "Men's Apparel",
      img: "/images/top_category_2.webp",
    },
    {
      title: "Women's Apparel",
      img: "/images/top_category_3.webp",
    },
    {
      title: "Sneakers Apparel",
      img: "/images/top_category_4.webp",
    },
    {
      title: "Backpacks",
      img: "/images/top_category_5.webp",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pb-8">
      <h1 className="text-2xl font-bold mb-6">Top Categories</h1>
      <section className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr_1fr] gap-x-12 gap-y-4 items-stretch">
        {/* Left big card */}
        <div className="group relative rounded-md overflow-hidden shadow-md cursor-pointer order-1 md:order-0 aspect-9/10 md:aspect-4/5">
          <div className="absolute inset-0 z-0 overflow-hidden">
            <Image
              src="/images/top_category_1.webp"
              alt="Boots"
              fill
              className="object-cover w-full h-full transition-transform duration-500 ease-in-out group-hover:scale-110"
            />
          </div>

          <div className="absolute inset-0 z-10 pointer-events-none bg-linear-to-t from-black/60 via-black/10 to-transparent" />

          <div className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-100 bg-linear-to-b from-white/40 via-white/15 to-transparent transition-opacity duration-700 ease-in-out" />

          <div className="absolute bottom-6 left-6 z-30 text-white">
            <h4 className="text-base font-medium">Boots</h4>
            <p className="text-sm text-gray-200/90">Shop now</p>
          </div>
        </div>

        {/* Right side 4 smaller cards */}
        <div className="grid grid-cols-2 gap-4 md:col-span-2 order-2">
          {cards.map((card, index) => (
            <div
              key={index}
              className="group relative aspect-4/3 rounded-md overflow-hidden shadow-md cursor-pointer"
            >
              <div className="absolute inset-0 z-0 overflow-hidden">
                <Image
                  src={card.img}
                  alt={card.title}
                  fill
                  className="object-cover w-full h-full transition-transform duration-500 ease-in-out group-hover:scale-110"
                />
              </div>

              {/* Black gradient */}
              <div className="absolute inset-0 z-10 pointer-events-none bg-linear-to-t from-black/60 via-black/10 to-transparent" />

              {/* White hover gradient */}
              <div className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-100 bg-linear-to-b from-white/40 via-white/15 to-transparent transition-opacity duration-700 ease-in-out" />

              <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 z-30 text-white">
                <h4 className="text-sm md:text-base font-medium">
                  {card.title}
                </h4>
                <p className="text-xs md:text-sm text-gray-200/90">Shop now</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Page;
