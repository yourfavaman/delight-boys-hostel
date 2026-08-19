import { useState } from "react";
import { CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface PricingCardProps {
  title: string;
  price: string;
  description: string;
  features: string[];
  className?: string;
  isPopular?: boolean;
  isDaily?: boolean;
}

const PricingCard = ({
  title,
  price,
  description,
  features,
  isPopular = false,
  className,
  isDaily = false,
}: PricingCardProps) => {
  return (
    <div
      className={cn(
        "relative rounded-2xl bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.02] hover:bg-white/95",
        className,
        isPopular && "border-2 border-primary"
      )}
    >
      {isPopular && (
        <div className="absolute -top-5 left-0 right-0 mx-auto w-32 rounded-full bg-primary px-3 py-1 text-center text-sm font-medium text-white">
          Popular
        </div>
      )}

      <h3 className="text-xl font-serif font-semibold mb-2">
        {title}
      </h3>

      <p className="text-muted-foreground text-sm mb-4">
        {description}
      </p>

      <div className="mb-6">
        <p className="text-3xl font-serif font-bold">
          {price}{" "}
          <span className="text-sm font-normal text-muted-foreground">
            / {isDaily ? "day" : "month"}
          </span>
        </p>
      </div>

      <div className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start space-x-3">
            <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />

            <span className="text-sm">
              {feature}
            </span>
          </div>
        ))}
      </div>

      <a
        href="#contact"
        className={cn(
          "block text-center py-3 px-6 rounded-full font-medium transition-all duration-300",
          isPopular
            ? "bg-primary text-white hover:bg-primary/90 hover:scale-105"
            : "bg-secondary text-foreground hover:bg-secondary/80 hover:scale-105"
        )}
      >
        Contact Us
      </a>
    </div>
  );
};

const Pricing = () => {
  const [monthlyWithMess, setMonthlyWithMess] = useState(true);
  const [dailyWithMess, setDailyWithMess] = useState(true);

  const standardRoomWithMess = {
    title: "Standard Room",
    price: "Rs 18,000",
    description: "Our most popular accommodation",
    features: [
      "2 persons per room",
      "Three meals daily",
      "WiFi access",
      "Quality mattress and bed",
      "Attached Bathroom",
      "Kitchen access",
    ],
    isPopular: true,
    className: "bg-delight-peach/5",
  };

  const standardRoomWithoutMess = {
    title: "Standard Room",
    price: "Rs 15,000",
    description: "Our most popular accommodation",
    features: [
      "2 persons per room",
      "WiFi access",
      "Quality mattress and bed",
      "Attached Bathroom",
      "Kitchen access",
    ],
    isPopular: true,
    className: "bg-delight-peach/5",
  };

  const privateRoomWithMess = {
    title: "Private Room",
    price: "Rs 25,000",
    description: "Luxury private accommodation",
    features: [
      "Single occupancy",
      "Three meals daily",
      "High-speed WiFi",
      "Quality mattress and bed",
      "Attached Bathroom",
      "Kitchen access",
    ],
    isPopular: false,
    className: "bg-delight-softPink/5",
  };

  const privateRoomWithoutMess = {
    title: "Private Room",
    price: "Rs 20,000",
    description: "Luxury private accommodation",
    features: [
      "Single occupancy",
      "High-speed WiFi",
      "Quality mattress and bed",
      "Attached Bathroom",
      "Kitchen access",
    ],
    isPopular: false,
    className: "bg-delight-softPink/5",
  };

  const monthlyPlans = monthlyWithMess
    ? [standardRoomWithMess, privateRoomWithMess]
    : [standardRoomWithoutMess, privateRoomWithoutMess];

  const dailyPlans = dailyWithMess
    ? [
        {
          ...standardRoomWithMess,
          price: "Rs 1,500",
        },
        {
          ...privateRoomWithMess,
          price: "Rs 2,000",
        },
      ]
    : [
        {
          ...standardRoomWithoutMess,
          price: "Rs 1,000",
        },
        {
          ...privateRoomWithoutMess,
          price: "Rs 1,500",
        },
      ];

  return (
    <section
      id="pricing"
      className="container-section bg-gradient-to-b from-white to-secondary/20"
    >
      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-sm font-medium text-primary">
          Our Pricing
        </span>

        <h2 className="heading-secondary mt-2 mb-4">
          Affordable{" "}
          <span className="text-primary">
            Accommodation
          </span>{" "}
          Options
        </h2>

        <p className="text-muted-foreground">
          Choose from our range of room options designed to suit
          different preferences and budgets. All plans include
          essential amenities to ensure a comfortable stay.
        </p>
      </div>

      <div className="max-w-7xl mx-auto space-y-16">
        {/* Monthly Pricing */}
        <div className="relative group">
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
            <div className="bg-primary/10 px-6 py-2 rounded-full transition-all duration-300 group-hover:bg-primary/20">
              <span className="text-sm font-medium text-primary">
                Monthly Stay
              </span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-primary/5 to-secondary/20 p-8 rounded-2xl border border-primary/10 transition-all duration-300 group-hover:from-primary/10 group-hover:to-secondary/30 group-hover:border-primary/20 group-hover:shadow-lg">
            {/* Monthly Toggle */}
            <div className="flex items-center justify-center space-x-3 mb-8">
              <Label
                htmlFor="monthly-mess-toggle"
                className={`text-sm font-medium ${
                  !monthlyWithMess
                    ? "text-muted-foreground"
                    : "text-primary"
                }`}
              >
                With Mess
              </Label>

              <Switch
                id="monthly-mess-toggle"
                checked={!monthlyWithMess}
                onCheckedChange={(checked) =>
                  setMonthlyWithMess(!checked)
                }
                className="data-[state=checked]:bg-primary"
              />

              <Label
                htmlFor="monthly-mess-toggle"
                className={`text-sm font-medium ${
                  monthlyWithMess
                    ? "text-muted-foreground"
                    : "text-primary"
                }`}
              >
                Without Mess
              </Label>
            </div>

            {/* Monthly Cards */}
            <div className="grid md:grid-cols-2 gap-8">
              {monthlyPlans.map((plan, index) => (
                <PricingCard
                  key={index}
                  title={plan.title}
                  price={plan.price}
                  description={plan.description}
                  features={plan.features}
                  className={plan.className}
                  isPopular={plan.isPopular}
                  isDaily={false}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Daily Pricing */}
        <div className="relative group">
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
            <div className="bg-primary/10 px-6 py-2 rounded-full transition-all duration-300 group-hover:bg-primary/20">
              <span className="text-sm font-medium text-primary">
                Daily Stay
              </span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-primary/5 to-secondary/20 p-8 rounded-2xl border border-primary/10 transition-all duration-300 group-hover:from-primary/10 group-hover:to-secondary/30 group-hover:border-primary/20 group-hover:shadow-lg">
            {/* Duration */}
            <div className="flex items-center justify-center space-x-8 mb-8">
              <div className="text-center">
                <div className="text-2xl font-serif font-bold text-primary">
                  1-3 Days
                </div>

                <div className="text-sm text-muted-foreground mt-1">
                  Short Visit
                </div>
              </div>

              <div className="h-12 w-px bg-primary/20"></div>

              <div className="text-center">
                <div className="text-2xl font-serif font-bold text-primary">
                  4-7 Days
                </div>

                <div className="text-sm text-muted-foreground mt-1">
                  Extended Stay
                </div>
              </div>

              <div className="h-12 w-px bg-primary/20"></div>

              <div className="text-center">
                <div className="text-2xl font-serif font-bold text-primary">
                  7+ Days
                </div>

                <div className="text-sm text-muted-foreground mt-1">
                  Long Term
                </div>
              </div>
            </div>

            {/* Daily Toggle */}
            <div className="flex items-center justify-center space-x-3 mb-8">
              <Label
                htmlFor="daily-mess-toggle"
                className={`text-sm font-medium ${
                  !dailyWithMess
                    ? "text-muted-foreground"
                    : "text-primary"
                }`}
              >
                With Mess
              </Label>

              <Switch
                id="daily-mess-toggle"
                checked={!dailyWithMess}
                onCheckedChange={(checked) =>
                  setDailyWithMess(!checked)
                }
                className="data-[state=checked]:bg-primary"
              />

              <Label
                htmlFor="daily-mess-toggle"
                className={`text-sm font-medium ${
                  dailyWithMess
                    ? "text-muted-foreground"
                    : "text-primary"
                }`}
              >
                Without Mess
              </Label>
            </div>

            {/* Daily Cards */}
            <div className="grid md:grid-cols-2 gap-8">
              {dailyPlans.map((plan, index) => (
                <PricingCard
                  key={index}
                  title={plan.title}
                  price={plan.price}
                  description={plan.description}
                  features={plan.features}
                  className={plan.className}
                  isPopular={plan.isPopular}
                  isDaily={true}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Information */}
      <div className="mt-12 bg-secondary/50 p-6 rounded-xl max-w-2xl mx-auto text-center hover:bg-secondary/60 transition-colors duration-300">
        <p className="text-sm mb-2">
          <span className="font-medium">
            Need more information?
          </span>{" "}
          Contact us to learn more about our accommodation options.
        </p>

        <a
          href="#contact"
          className="text-primary underline font-medium hover:text-primary/80 transition-colors"
        >
          Get in touch
        </a>
      </div>
    </section>
  );
};

export default Pricing;