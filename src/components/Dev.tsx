import { useState } from 'react';
import { Mail, Phone, ChevronDown, ChevronUp } from 'lucide-react';
import kaleem_image from '@/assets/images/ibad.png';
import ehtisham_image from '@/assets/images/me.jpeg';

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
    <div className="bg-white rounded-xl shadow-md overflow-hidden transform transition-all duration-300 hover:shadow-lg hover:translate-y-[-5px]">
      <div className="relative h-72">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
          loading="lazy"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent"></div>

        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="text-2xl font-serif font-semibold">{name}</h3>
          <p className="text-primary-foreground/90 font-medium">{role}</p>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-serif font-medium">{name}</h4>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center text-sm font-medium text-primary gap-1 hover:underline"
          >
            {isExpanded ? (
              <>
                Less info <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                More info <ChevronDown className="h-4 w-4" />
              </>
            )}
          </button>
        </div>

        {isExpanded && (
          <div className="mt-4 animate-fade-in">
            <p className="text-muted-foreground text-sm mb-4">
              {description}
            </p>

            <div className="flex flex-col space-y-3 bg-muted/40 rounded-lg p-4">
              <h5 className="font-medium text-sm">
                Contact Information:
              </h5>

              <a
                href={`mailto:${contact.email}`}
                className="flex items-center space-x-2 text-sm hover:text-primary transition-colors group"
              >
                <Mail className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                <span>{contact.email}</span>
              </a>

              <a
                href={`tel:${contact.phone}`}
                className="flex items-center space-x-2 text-sm hover:text-primary transition-colors group"
              >
                <Phone className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                <span>{contact.phone}</span>
              </a>
            </div>
          </div>
        )}

        {!isExpanded && (
          <p className="text-muted-foreground text-sm line-clamp-2">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

const Dev = () => {
  const teamMembers: TeamMemberProps[] = [
    {
      name: 'Aman Aziz',
      role: 'Czn of CEO',
      image: ehtisham_image,
      description: "I'm a MERN stack developer by profession",
      contact: {
        email: 'waziraman28@gmail.com',
        phone: '+92 3161187586',
      },
    },
    {
      name: 'Ibad Qureshi',
      role: 'CTO OF FIT Computer institute',
      image: kaleem_image,
      description: 'He is mern stack developer',
      contact: {
        email: 'ibadqureshihhhh@gmail.com',
        phone: '+92 3445701828',
      },
    },
  ];

  return (
    <section id="team" className="container-section bg-secondary/10">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-sm font-medium text-primary">
          Aman Aziz – MERN Stack Developer
        </span>

        <h2 className="heading-secondary mt-2 mb-4">
          Creative{' '}
          <span className="text-primary">
            Frontend & Backend Developer
          </span>
        </h2>

        <p className="text-muted-foreground">
          A skilled MERN Stack Developer creating fast and modern web
          applications.
        </p>
      </div>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {teamMembers.map((member, index) => (
          <TeamMember
            key={index}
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

export default Dev;