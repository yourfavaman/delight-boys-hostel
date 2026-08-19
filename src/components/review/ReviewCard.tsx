
import { Star, Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

interface ReviewProps {
  content: string;
  author: string;
  institute: string;
  rating: number;
  image: string;
  className?: string;
}

const ReviewCard = ({
  content,
  author,
  institute,
  rating,
  image,
  className,
}: ReviewProps) => {
  return (
    <Card
      className={cn(
        "group relative h-full overflow-hidden rounded-2xl",
        "border border-border/50 bg-card",
        "shadow-md transition-all duration-300",
        "hover:-translate-y-1 hover:shadow-xl",
        className
      )}
    >
      {/* Decorative corner */}
      <div className="absolute right-0 top-0 h-20 w-20 rounded-bl-[3rem] bg-primary/5" />

      {/* Quote */}
      <Quote className="absolute right-5 top-5 h-6 w-6 text-primary/20" />

      <CardContent className="relative px-6 pb-5 pt-7">
        {/* Stars */}
        <div className="mb-5 flex items-center gap-1">
          {[...Array(5)].map((_, index) => (
            <Star
              key={index}
              className={cn(
                "h-4 w-4",
                index < rating
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-gray-300"
              )}
            />
          ))}

          <span className="ml-2 text-xs font-medium text-muted-foreground">
            {rating}.0
          </span>
        </div>

        {/* Review */}
        <p className="min-h-[105px] text-sm leading-7 text-muted-foreground">
          “{content}”
        </p>
      </CardContent>

      {/* Student */}
      <CardFooter className="border-t border-border/40 px-6 py-5">
        <div className="flex items-center gap-3">
          {/* Student image */}
          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-primary/10 bg-secondary">
            <img
              src={image}
              alt={author}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Student information */}
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">
              {author}
            </p>

            <p className="truncate text-xs text-muted-foreground">
              {institute}
            </p>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
};

export default ReviewCard;