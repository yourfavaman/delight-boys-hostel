
import { CheckCircle } from 'lucide-react';
import aman from '@/assets/images/aman.png';

const About = () => {
  const advantages = [
    "Prime location near educational institutions",
    "Safe and secure environment",
    "Comfortable and modern facilities",
    "Supportive and caring staff",
    "Nutritious home-cooked meals",
    "Study-friendly environment"
  ];

  return (
    <section id="about" className="bg-secondary/50 py-16 md:py-24">
      <div className="container-section">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-xl">
              <img
                src={aman}
                alt="Delight Boys Hostel Common Area"
                className="w-full h-[500px] object-cover"
              />
            </div>

            <div className="absolute top-8 -right-8 bg-white p-2 rounded-xl shadow-lg z-20 max-w-[180px] hidden md:block animate-float">
              <p className="text-base font-serif font-semibold mb-1">
                Established in 2025
              </p>

              <p className="text-xs text-muted-foreground">
                Dedicated to providing a safe and welcoming home for students/professionals from day one.
              </p>
            </div>
          </div>

          <div className="flex flex-col space-y-6">
            <span className="text-sm font-medium text-primary">
              About Us
            </span>

            <h2 className="heading-secondary">
              A Home Where <span className="text-primary">Dreams Flourish</span>
            </h2>

            <p className="text-muted-foreground">
              Delight Boys Hostel was founded with a vision to create a safe, nurturing environment 
              where young women can focus on their studies and personal growth. Located in the heart of 
              Islamabad, our hostel offers comfortable accommodation with all the amenities needed for a 
              fulfilling student life.
            </p>

            <p className="text-muted-foreground">
              Our dedicated team ensures that every resident feels at home, with 24/7 support, 
              nutritious meals, and a community that fosters lifelong friendships.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {advantages.map((advantage, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle className="text-primary h-5 w-5" />
                  <span className="text-sm">{advantage}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;