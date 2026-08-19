import React, { useEffect, useState } from "react";

import {
  MessageCircle,
  ArrowUp,
} from "lucide-react";

import {
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

import { cn } from "@/lib/utils";

interface SocialLinkProps {
  href: string;
  icon: React.ElementType;
  label: string;
  className?: string;
}

const SocialLink = ({
  href,
  icon: Icon,
  label,
  className,
}: SocialLinkProps) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-full",
        "bg-white/10 transition-all duration-300",
        "hover:scale-110 hover:bg-white/20",
        className
      )}
    >
      <Icon className="h-4 w-4" />
    </a>
  );
};

const Footer = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const currentProgress =
        documentHeight > 0
          ? (window.scrollY / documentHeight) * 100
          : 0;

      setScrollProgress(Math.min(currentProgress, 100));
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    // Set initial state
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative bg-primary text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-12">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-16">

          {/* Brand */}
          <div className="space-y-4 text-center">
            <div className="flex items-center justify-center gap-2">
              <span className="font-serif text-2xl font-bold">
                Delight
              </span>

              <span className="rounded-full bg-white/20 px-2 py-1 text-xs">
                Boys Hostel
              </span>
            </div>

            <p className="mx-auto max-w-xs text-sm leading-relaxed text-white/90">
              A safe, comfortable, and welcoming home away from
              home for students and professionals in Islamabad.
            </p>

            <div className="flex justify-center gap-2">
              <SocialLink
                href="https://facebook.com/delightboyshostel"
                icon={FaFacebook}
                label="Facebook"
              />

              <SocialLink
                href="https://instagram.com/delightboyshostel"
                icon={FaInstagram}
                label="Instagram"
              />

              <SocialLink
                href="https://wa.me/923352225720"
                icon={MessageCircle}
                label="WhatsApp"
              />
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-4 text-center">
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Contact Info
            </h3>

            <ul className="space-y-4 text-sm text-white/90">

              {/* Address */}
              <li className="flex flex-col gap-1">
                <span className="text-xs uppercase tracking-wider text-white/60">
                  Address
                </span>

                <span>
                  Tarlai Kalan, near Abid Marriage Hall,
                  Islamabad, Pakistan
                </span>
              </li>

              {/* Phone */}
              <li className="flex flex-col gap-1">
                <span className="text-xs uppercase tracking-wider text-white/60">
                  Phone
                </span>

                <a
                  href="tel:+923369600592"
                  className="transition-colors hover:text-white"
                >
                  +92 336 9600592
                </a>
              </li>

              {/* Email */}
              <li className="flex flex-col gap-1">
                <span className="text-xs uppercase tracking-wider text-white/60">
                  Email
                </span>

                <a
                  href="mailto:delightboyshostel@gmail.com"
                  className="break-all transition-colors hover:text-white"
                >
                  delightboyshostel@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4 text-center">
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Quick Links
            </h3>

            <ul className="space-y-2 text-sm text-white/90">
              <li>
                <a
                  href="#about"
                  className="transition-colors hover:text-white"
                >
                  About Us
                </a>
              </li>

              <li>
                <a
                  href="#facilities"
                  className="transition-colors hover:text-white"
                >
                  Our Facilities
                </a>
              </li>

              <li>
                <a
                  href="#pricing"
                  className="transition-colors hover:text-white"
                >
                  Room Pricing
                </a>
              </li>

              <li>
                <a
                  href="#team"
                  className="transition-colors hover:text-white"
                >
                  Our Team
                </a>
              </li>

              <li>
                <a
                  href="#community"
                  className="transition-colors hover:text-white"
                >
                  Community
                </a>
              </li>

              <li>
                <a
                  href="#reviews"
                  className="transition-colors hover:text-white"
                >
                  Testimonials
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="transition-colors hover:text-white"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div className="space-y-4 text-center">
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Working Hours
            </h3>

            <div className="space-y-4 text-sm text-white/90">
              <div>
                <p className="font-medium text-white">
                  Monday - Friday
                </p>

                <p>9:00 AM - 10:00 PM</p>
              </div>

              <div>
                <p className="font-medium text-white">
                  Saturday - Sunday
                </p>

                <p>10:00 AM - 11:00 PM</p>
              </div>

              <p className="pt-2 text-xs text-white/70">
                You can contact us anytime for bookings,
                questions, and availability.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="flex flex-col items-center gap-4">

            {/* Copyright */}
            <p className="text-center text-xs text-white/70">
              © {new Date().getFullYear()} Delight Boys Hostel.
              All rights reserved.
            </p>

            {/* Developer */}
            <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-white/70">
              <span>Developed with</span>

              <span
                className="animate-pulse text-red-400"
                aria-label="love"
              >
                ❤️
              </span>

              <span>by</span>

              <a
                href="http://futureittechnology.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white transition-colors hover:text-white/80"
              >
                FIT Computer Institute
              </a>
            </div>

            {/* Developer Social Links */}
            <div className="flex gap-4">
              <a
                href="http://futureittechnology.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-white/70 transition-all hover:scale-110 hover:text-white"
              >
                <FaGithub className="h-5 w-5" />
              </a>

              <a
                href="http://futureittechnology.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-white/70 transition-all hover:scale-110 hover:text-white"
              >
                <FaLinkedin className="h-5 w-5" />
              </a>

              <a
                href="http://futureittechnology.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-white/70 transition-all hover:scale-110 hover:text-white"
              >
                <FaInstagram className="h-5 w-5" />
              </a>

              <a
                href="http://futureittechnology.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-white/70 transition-all hover:scale-110 hover:text-white"
              >
                <FaFacebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll To Top */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={cn(
          "fixed bottom-6 right-6 z-50",
          "h-12 w-12 rounded-full",
          "bg-black/80 shadow-lg backdrop-blur-md",
          "transition-all duration-300",
          "hover:scale-110 hover:bg-black",
          isVisible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-10 opacity-0"
        )}
      >
        <div className="relative h-full w-full">

          {/* Progress Circle */}
          <svg
            className="h-full w-full -rotate-90"
            viewBox="0 0 48 48"
          >
            {/* Background */}
            <circle
              className="text-white/20"
              stroke="currentColor"
              strokeWidth="2"
              fill="transparent"
              r="20"
              cx="24"
              cy="24"
            />

            {/* Progress */}
            <circle
              className="text-white transition-all duration-300"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="125.6"
              strokeDashoffset={
                125.6 - (125.6 * scrollProgress) / 100
              }
              strokeLinecap="round"
              fill="transparent"
              r="20"
              cx="24"
              cy="24"
            />
          </svg>

          {/* Arrow */}
          <div className="absolute inset-0 flex items-center justify-center">
            <ArrowUp className="h-5 w-5 text-white transition-transform duration-300 group-hover:-translate-y-1" />
          </div>
        </div>
      </button>
    </footer>
  );
};

export default Footer;