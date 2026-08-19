
import the_css_institute_logo from '@/assets/images/the_css_institute_isb.jpg';
import hamdard_university_logo from '@/assets/images/HamdardUni.png';
import iqra_university_logo from '@/assets/images/iu.jpg';
import comsats_logo from '@/assets/images/COMSATS_logo.jpg';
import shifa_tameer_millat_logo from '@/assets/images/Shifa-Tameer-e-Millat-University.png';
import abasyn_university_logo from '@/assets/images/abasyn_uni.png';
import khyber_medical_university_logo from '@/assets/images/KMU_Isb.jpg';

const affiliations = [
  {
    name: 'Hamdard University',
    logo: hamdard_university_logo,
  },
  {
    name: 'Iqra University',
    logo: iqra_university_logo,
  },
  {
    name: 'Shifa Tameer-e-Millat University',
    logo: shifa_tameer_millat_logo,
  },
  {
    name: 'COMSATS University Islamabad',
    logo: comsats_logo,
  },
  {
    name: 'The CSS Institute Islamabad',
    logo: the_css_institute_logo,
  },
  {
    name: 'Abasyn University Islamabad',
    logo: abasyn_university_logo,
  },
  {
    name: 'Khyber Medical University',
    logo: khyber_medical_university_logo,
  }
];

const CommunitySection = () => {
  return (
    <section id="community" className="container-section bg-white">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="text-sm font-medium text-primary">
          Our Community
        </span>

        <h2 className="heading-secondary mt-2 mb-4">
          Our <span className="text-primary">Affiliations & Residents</span>
        </h2>

        <p className="text-muted-foreground">
          Delight Boys Hostel is proud to have hosted students and professionals
          from these esteemed institutions and organizations.
        </p>
      </div>

      <div className="relative overflow-hidden py-10 bg-secondary/10 rounded-xl">
        <div className="animate-scroll-infinite flex">
          {[...affiliations, ...affiliations].map((item, idx) => (
            <div
              key={idx}
              className={
                "flex flex-col items-center justify-center w-44 h-44 bg-white rounded-lg shadow-md p-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
                + ((idx + 1) % affiliations.length !== 0 ? " mr-4" : "")
              }
            >
              <img
                src={item.logo}
                alt={item.name}
                className="h-16 w-16 object-contain mb-3"
              />

              <p className="text-sm text-center font-medium break-words whitespace-normal leading-tight">
                {item.name}
              </p>
            </div>
          ))}
        </div>

        <div className="absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-white to-transparent z-10"></div>

        <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-white to-transparent z-10"></div>
      </div>

      <div className="max-w-3xl mx-auto mt-12 text-center">
        <p className="text-base">
          Our residents represent a diverse community of students and professionals,
          creating a unique environment where academic pursuits and career ambitions
          thrive together.
        </p>
      </div>
    </section>
  );
};

export default CommunitySection;