
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import del from "@/assets/images/del.png";

import delight1 from "@/assets/images/delight1.jpg";
import delight7 from "@/assets/images/deligh7.png";
import delight6 from "@/assets/images/delighe6.jpg";
import washroom from "@/assets/images/washroom.jpg";
import delight5 from "@/assets/images/delight5.jpg";
import offic from "@/assets/images/offic.png";
import frontdeli from "@/assets/images/frontdeli.png";

const Gallery = () => {
  const images = [
    {
      url: offic,
      alt: "Delight Boys Hostel office",
    },
    {
      url: del,
      alt: "Delight Boys Hostel",
    },
    {
      url: delight7,
      alt: "Delight Boys Hostel room",
    },
    {
      url: delight6,
      alt: "Delight Boys Hostel interior",
    },
    
    
    {
      url: delight1,
      alt: "Delight Boys Hostel room",
    },
    {
      url: washroom,
      alt: "Hostel washroom",
    },
    {
      url: delight5,
      alt: "Delight Boys Hostel facilities",
    },
    {
      url: frontdeli,
      alt: "Delight Boys Hostel building",
    },
   
  ];

  return (
    <section
      id="gallery"
      className="container-section bg-secondary/30"
    >
      {/* Section Heading */}
      <div className="text-center mb-12">
        <span className="text-sm font-medium text-primary">
          Our Gallery
        </span>

        <h2 className="heading-secondary mt-2">
          Step Inside{" "}
          <span className="text-primary">
            Delight
          </span>
        </h2>

        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
          Take a virtual tour of our facilities and get a glimpse
          of the comfortable living spaces we offer to our residents.
        </p>
      </div>

      {/* Gallery Carousel */}
      <div className="relative mx-auto max-w-5xl px-8">
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {images.map((image, index) => (
              <CarouselItem
                key={index}
                className="basis-full sm:basis-1/2 lg:basis-1/3"
              >
                <div className="group relative aspect-square overflow-hidden rounded-xl shadow-md">
                  <img
                    src={image.url}
                    alt={image.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                    decoding="async"
                  />

                  {/* Image overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  {/* Image number */}
                  <div className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {index + 1} / {images.length}
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="left-0 lg:-left-5" />
          <CarouselNext className="right-0 lg:-right-5" />
        </Carousel>
      </div>
    </section>
  );
};

export default Gallery;