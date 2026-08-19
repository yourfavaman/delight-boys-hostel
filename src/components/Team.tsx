import { useState } from "react";
import {
  Mail,
  Phone,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import kaleemImage from "@/assets/images/11.png";
import ehtishamImage from "@/assets/images/i.png";

interface TeamMemberProps {
  name: string;
  role: string;
  image: string;
  description: string;
  contact: {
    email: string;
    phone: string;
  };
}

const TeamMember = ({
  name,
  role,
  image,
  description,
  contact,
}: TeamMemberProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Image */}
      <div className="relative h-72">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover"
          loading="lazy"
        />

        {/* Image overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent" />

        {/* Name + Role */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="font-serif text-2xl font-semibold">
            {name}
          </h3>

          <p className="font-medium text-white/90">
            {role}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h4 className="font-serif font-medium">
            {name}
          </h4>

          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            aria-expanded={isExpanded}
          >
            {isExpanded ? (
              <>
                Less info
                <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                More info
                <ChevronDown className="h-4 w-4" />
              </>
            )}
          </button>
        </div>

        {/* Expanded Information */}
        {isExpanded ? (
          <div className="mt-4">
            <p className="mb-4 text-sm text-muted-foreground">
              {description}
            </p>

            <div className="space-y-3 rounded-lg bg-muted/40 p-4">
              <h5 className="text-sm font-medium">
                Contact Information
              </h5>

              {/* Email */}
              <a
                href={`mailto:${contact.email}`}
                className="group flex items-center gap-2 text-sm transition-colors hover:text-primary"
              >
                <Mail className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                <span>{contact.email}</span>
              </a>

              {/* Phone */}
              <a
                href={`tel:${contact.phone}`}
                className="group flex items-center gap-2 text-sm transition-colors hover:text-primary"
              >
                <Phone className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                <span>{contact.phone}</span>
              </a>
            </div>
          </div>
        ) : (
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

const Team = () => {
  const teamMembers: TeamMemberProps[] = [
    {
      name: "Noor Wazir",
      role: "Owner & CEO",
      image: ehtishamImage,
      description:
        "Committed to offering a premium hostel experience focused on safety, comfort, and personal growth.",
      contact: {
        email: "delightboyshostel@gmail.com",
        phone: "+92 336 9600592",
      },
    },
    {
      name: "Arslan",
      role: "Son of CEO",
      image: kaleemImage,
      description:
        "Helping create a secure, homely, and friendly environment where residents can study, relax, and grow with confidence.",
      contact: {
        email: "delightboyshostel@gmail.com",
        phone: "+92 336 9600592",
      },
    },
  ];

  return (
    <section
      id="team"
      className="container-section bg-secondary/10"
    >
      {/* Heading */}
      <div className="mx-auto mb-16 max-w-3xl text-center">
        <span className="text-sm font-medium text-primary">
          Our Management
        </span>

        <h2 className="heading-secondary mt-2 mb-4">
          Meet Our{" "}
          <span className="text-primary">
            Leadership Team
          </span>
        </h2>

        <p className="text-muted-foreground">
          Our management team is committed to maintaining a
          comfortable, secure, and welcoming environment for
          all our residents.
        </p>
      </div>

      {/* Team Cards */}
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
        {teamMembers.map((member) => (
          <TeamMember
            key={member.name}
            name={member.name}
            role={member.role}
            image={member.image}
            description={member.description}
            contact={member.contact}
          />
        ))}
      </div>
    </section>
  );
};

export default Team;