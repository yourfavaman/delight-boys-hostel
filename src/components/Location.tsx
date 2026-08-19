
import { MapPin, Clock } from 'lucide-react';

const Location = () => {
  return (
    <section id="location" className="container-section">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-sm font-medium text-primary">
          Our Location
        </span>

        <h2 className="heading-secondary mt-2 mb-4">
          Strategically <span className="text-primary">Located</span>
        </h2>

        <p className="text-muted-foreground">
          Delight Boys Hostel is situated in a peaceful neighborhood with easy
          access to educational institutions, markets, and transport facilities.
        </p>
      </div>

      <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Google Map */}
        <div className="h-[500px] rounded-xl overflow-hidden shadow-lg relative order-2 lg:order-1 hover:shadow-xl transition-all duration-300">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3321.533874959368!2d73.157671!3d33.643326099999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfebc9e4883e1f%3A0x85f1bdde7b4e473!2sDelight%20Boys%20Hostel%20Islamabad!5e0!3m2!1sen!2s!4v1784450446069!5m2!1sen!2s"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Delight Boys Hostel Location"
            aria-label="Google Maps showing Delight Boys Hostel location"
            className="z-10"
          />
        </div>

        {/* Location Information */}
        <div className="flex flex-col space-y-8 order-1 lg:order-2">

          {/* Address */}
          <div className="flex space-x-4 bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
            <div className="circle-badge bg-delight-softPink/20 flex-shrink-0">
              <MapPin className="h-6 w-6 text-primary" />
            </div>

            <div>
              <h3 className="text-xl font-serif font-semibold mb-2">
                Address
              </h3>

              <p className="text-muted-foreground">
                Delight Boys Hostel, Tarlai kalan, <br />
                Near abid marriage hall <br />
                Chak shahazad, Islamabad, Pakistan
              </p>

              <a
                href="https://www.google.com/maps/place/Delight+Boys+Hostel+Islamabad/@33.6433261,73.157671,17z"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-medium text-sm mt-2 inline-flex items-center gap-1 hover:underline"
              >
                <MapPin className="h-4 w-4" />
                Get Directions
              </a>
            </div>
          </div>

          {/* Office Hours */}
          <div className="flex space-x-4 bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
            <div className="circle-badge bg-delight-lavender/20 flex-shrink-0">
              <Clock className="h-6 w-6 text-primary" />
            </div>

            <div>
              <h3 className="text-xl font-serif font-semibold mb-2">
                Office Hours
              </h3>

              <p className="text-muted-foreground">
                Monday - Friday: 9:00 AM - 10:00 PM <br />
                Saturday: 10:00 AM - 11:00 PM <br />
                Sunday: 10:00 AM - 11:00 PM
              </p>

              <p className="text-primary/80 text-sm mt-2">
                You can always reach out to our numbers for confirmation and
                queries.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Location;