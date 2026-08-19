
import { Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import delig0 from '@/assets/images/delig0.png';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen pt-20 flex items-center">
      {/* Background gradient elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-zaynoor-lavender/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 z-0"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-zaynoor-softPink/30 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 z-0"></div>
      
      <div className="container-section relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col space-y-6 animate-fade-in">
            <div>
              <span className="px-4 py-2 rounded-full bg-secondary text-sm font-medium">
                Welcome to Delight Boys Hostel
              </span>
            </div>

            <h1 className="heading-primary">
              Comfort, Quality, and <span className="text-primary">Cleanliness</span> – All in One Place
            </h1>

            <p className="text-lg text-muted-foreground">
              Experience comfort, security, and community at Delight Boys Hostel. 
              The perfect accommodation for female students and professionals in Islamabad.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                asChild
                variant="custom"
                className="flex items-center justify-center gap-2 px-5 py-6"
              >
                <a href="#contact">
                  Contact Us <Mail size={18} />
                </a>
              </Button>

              <a
                href="#facilities"
                className="btn-secondary flex items-center justify-center"
              >
                Explore Facilities
              </a>
            </div>
            
            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="text-center">
                <p className="text-3xl font-serif font-bold text-primary">20+</p>
                <p className="text-sm text-muted-foreground">Rooms</p>
              </div>

              <div className="text-center">
                <p className="text-3xl font-serif font-bold text-primary">24/7</p>
                <p className="text-sm text-muted-foreground">Security</p>
              </div>

              <div className="text-center">
                <p className="text-3xl font-serif font-bold text-primary">100%</p>
                <p className="text-sm text-muted-foreground">Satisfaction</p>
              </div>
            </div>
          </div>
          
          <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl animate-fade-in">
            <img 
              src={delig0}
              alt="Delight Boys Hostel" 
              className="w-full h-full object-cover transition-transform duration-1000 scale-110 hover:scale-100"
            />

            <a
              href="#contact"
              className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6 cursor-pointer group"
            >
              <div className="bg-white/90 backdrop-blur-sm p-2 rounded-xl transition shadow-lg group-hover:bg-primary/90 group-hover:text-white">
                <p className="text-sm font-medium">Limited Spots Available</p>
                <p className="text-xs text-muted-foreground group-hover:text-white">
                  Secure your room today!
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;