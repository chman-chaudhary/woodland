"use client";

import { useRef } from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Image from "next/image";
import { Divide } from "lucide-react";

const Page = () => {
  const plugin = useRef(
    Autoplay({
      delay: 3000,
      stopOnInteraction: false,
      stopOnMouseEnter: false,
    })
  );

  const slides = [
    "/images/carousel_banner_1.webp",
    "/images/carousel_banner_2.webp",
  ];

  return (
    <div className="overflow-x-hidden">
      <Carousel
        opts={{ loop: true }}
        plugins={[plugin.current]}
        className="w-full h-[90vh]"
      >
        <CarouselContent>
          {slides.map((slide, i) => (
            <CarouselItem key={i}>
              <div
                className="relative w-full h-[85vh]"
                onMouseEnter={plugin.current.stop}
                onMouseLeave={() => plugin.current.play()}
              >
                <Image
                  src={slide}
                  alt={`Slide ${i + 1}`}
                  fill
                  className="object-cover"
                  priority={i === 0}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

export default Page;
