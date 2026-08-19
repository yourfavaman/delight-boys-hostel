import React from "react";
import {
  Wifi,
  Shield,
  Utensils,
  WashingMachine,
  Bed,
  Bath,
  Droplets,
  Sparkles,
} from "lucide-react";

import { cn } from "@/lib/utils";

interface FacilityCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  className?: string;
}

const FacilityCard = ({
  icon: Icon,
  title,
  description,
  className,
}: FacilityCardProps) => {
  return (
    <div
      className={cn(
        "rounded-xl bg-white p-6 shadow-md transition-all duration-300",
        "hover:-translate-y-2 hover:shadow-xl",
        className
      )}
    >
      {/* Icon */}
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
        <Icon className="h-6 w-6 text-primary" />
      </div>

      {/* Title */}
      <h3 className="mb-2 font-serif text-xl font-semibold text-foreground">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
};

const Facilities = () => {
  const facilities: FacilityCardProps[] = [
    {
      icon: Wifi,
      title: "High-Speed WiFi",
      description:
        "24/7 high-speed internet access throughout the hostel for study and entertainment needs.",
      className: "bg-purple-50 hover:bg-purple-100",
    },
    {
      icon: Utensils,
      title: "3 Time Meals",
      description:
        "Nutritious and hygienic meals prepared fresh daily in our clean kitchen with flexible meal timings.",
      className: "bg-pink-50 hover:bg-pink-100",
    },
    {
      icon: Shield,
      title: "24/7 Security",
      description:
        "Round-the-clock security with CCTV surveillance and controlled access for maximum safety.",
      className: "bg-orange-50 hover:bg-orange-100",
    },
    {
      icon: WashingMachine,
      title: "Laundry Services",
      description:
        "Dedicated laundry area with washing machines and drying facilities for convenience.",
      className: "bg-purple-50 hover:bg-purple-100",
    },
    {
      icon: Bed,
      title: "Comfortable Rooms",
      description:
        "Quality mattresses and beds with proper ventilation for a good night's sleep.",
      className: "bg-pink-50 hover:bg-pink-100",
    },
    {
      icon: Bath,
      title: "Attached Bathrooms",
      description:
        "Clean and well-maintained attached bathrooms with regular cleaning.",
      className: "bg-orange-50 hover:bg-orange-100",
    },
    {
      icon: Droplets,
      title: "Mineral Water",
      description:
        "Fresh mineral water available around the clock, regularly tested for quality.",
      className: "bg-purple-50 hover:bg-purple-100",
    },
    {
      icon: Sparkles,
      title: "Daily Housekeeping",
      description:
        "Professional cleaning services to maintain hygiene throughout the hostel.",
      className: "bg-pink-50 hover:bg-pink-100",
    },
  ];

  return (
    <section id="facilities" className="container-section">
      {/* Section Heading */}
      <div className="mx-auto mb-16 max-w-3xl text-center">
        <span className="text-sm font-medium text-primary">
          Our Services
        </span>

        <h2 className="heading-secondary mt-2 mb-4">
          Premium Facilities for{" "}
          <span className="text-primary">Your Comfort</span>
        </h2>

        <p className="text-muted-foreground">
          At Delight Boys Hostel, we provide comprehensive facilities
          designed for comfort, security, and convenience. Every service
          is maintained to high standards of quality and cleanliness.
        </p>
      </div>

      {/* Facilities Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {facilities.map((facility) => (
          <FacilityCard
            key={facility.title}
            icon={facility.icon}
            title={facility.title}
            description={facility.description}
            className={facility.className}
          />
        ))}
      </div>
    </section>
  );
};

export default Facilities;