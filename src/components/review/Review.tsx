



import { MessageSquareQuote } from "lucide-react";

import { reviewRows } from "./reviewsData";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

import ReviewCard from "./ReviewCard";

const Reviews = () => {
  const reviews = reviewRows.flatMap((row) => row.reviews);

  return (
    <section
      id="reviews"
      className="container-section bg-secondary/30"
    >
      {/* Section Header */}
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <div className="mb-4 flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <MessageSquareQuote className="h-6 w-6 text-primary" />
          </div>
        </div>

        <span className="text-sm font-medium text-primary">
          Student Testimonials
        </span>

        <h2 className="heading-secondary mt-2 mb-4">
          What Our{" "}
          <span className="text-primary">
            Residents Say
          </span>
        </h2>

        <p className="mx-auto max-w-2xl text-muted-foreground">
          Hear directly from students who have made Delight Boys
          Hostel their home while studying in Islamabad.
        </p>
      </div>

      {/* Reviews */}
      <div className="mx-auto max-w-6xl px-6">
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {reviews.map((review, index) => (
              <CarouselItem
                key={`${review.author}-${index}`}
                className="pl-4 md:basis-1/2 lg:basis-1/3"
              >
                <div className="h-full p-1">
                  <ReviewCard {...review} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Carousel Buttons */}
          <div className="mt-8 flex justify-center gap-3">
            <CarouselPrevious
              className="
                static translate-x-0 translate-y-0
                rounded-full border-border/60
                bg-background shadow-sm
                transition-all duration-300
                hover:bg-primary hover:text-primary-foreground
              "
            />

            <CarouselNext
              className="
                static translate-x-0 translate-y-0
                rounded-full border-border/60
                bg-background shadow-sm
                transition-all duration-300
                hover:bg-primary hover:text-primary-foreground
              "
            />
          </div>
        </Carousel>
      </div>
    </section>
  );
};

export default Reviews;