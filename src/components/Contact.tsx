
import { Phone, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';

const Contact = () => {
  return (
    <section
      id="contact"
      className="container-section bg-gradient-to-b from-white via-slate-50 to-blue-50/30"
    >
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-sm font-semibold tracking-wide text-blue-600">
          Get In Touch
        </span>

        <h2 className="heading-secondary mt-2 mb-4 text-slate-900">
          Contact <span className="text-blue-700">Delight Boys Hostel</span>
        </h2>

        <p className="text-slate-500 leading-relaxed">
          Have questions or ready to book your stay? Reach out to us and our team will be happy to assist you.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="flex flex-col space-y-8">

          {/* Phone Card */}
          <div className="bg-white rounded-2xl shadow-[0_10px_40px_rgba(15,23,42,0.08)] p-6 border border-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(15,23,42,0.12)]">
            <div className="flex items-start space-x-4">

              <div
                className={cn(
                  "circle-badge bg-blue-50 flex-shrink-0",
                  "w-12 h-12 ring-1 ring-blue-100"
                )}
              >
                <Phone className="h-5 w-5 text-blue-600" />
              </div>

              <div>
                <h3 className="text-xl font-serif font-semibold mb-2 text-slate-900">
                  Call Us
                </h3>

                <p className="text-slate-500 mb-2">
                  For bookings and inquiries:
                </p>

                <a
                  href="tel:+923369600592"
                  className="text-blue-700 font-semibold hover:text-blue-800 transition-colors"
                >
                  +92 336 9600592
                </a>
              </div>
            </div>
          </div>

          {/* Email Card */}
          <div className="bg-white rounded-2xl shadow-[0_10px_40px_rgba(15,23,42,0.08)] p-6 border border-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(15,23,42,0.12)]">
            <div className="flex items-start space-x-4">

              <div
                className={cn(
                  "circle-badge bg-sky-50 flex-shrink-0",
                  "w-12 h-12 ring-1 ring-sky-100"
                )}
              >
                <Mail className="h-5 w-5 text-sky-600" />
              </div>

              <div>
                <h3 className="text-xl font-serif font-semibold mb-2 text-slate-900">
                  Email Us
                </h3>

                <p className="text-slate-500 mb-2">
                  For general inquiries and bookings:
                </p>

                <a
                  href="mailto:delightboyshostel@gmail.com"
                  className="text-blue-700 font-semibold hover:text-blue-800 transition-colors"
                >
                  delightboyshostel@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Process */}
        <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 rounded-2xl p-6 flex flex-col justify-center shadow-[0_15px_50px_rgba(15,23,42,0.18)] border border-slate-800">
          <h3 className="text-xl font-serif font-semibold mb-4 text-white">
            Booking Process
          </h3>

          <ol className="space-y-3">

            <li className="flex items-start space-x-3">
              <span className="bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-semibold shadow-lg shadow-blue-500/20">
                1
              </span>

              <span className="text-sm text-slate-200">
                Call or email us directly
              </span>
            </li>

            <li className="flex items-start space-x-3">
              <span className="bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-semibold shadow-lg shadow-blue-500/20">
                2
              </span>

              <span className="text-sm text-slate-200">
                Schedule a visit to view the facilities (optional)
              </span>
            </li>

            <li className="flex items-start space-x-3">
              <span className="bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-semibold shadow-lg shadow-blue-500/20">
                3
              </span>

              <span className="text-sm text-slate-200">
                Complete the registration form and submit required documents
              </span>
            </li>

            <li className="flex items-start space-x-3">
              <span className="bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-semibold shadow-lg shadow-blue-500/20">
                4
              </span>

              <span className="text-sm text-slate-200">
                Pay the security deposit to secure your room
              </span>
            </li>

            <li className="flex items-start space-x-3">
              <span className="bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-semibold shadow-lg shadow-blue-500/20">
                5
              </span>

              <span className="text-sm text-slate-200">
                Move in on your scheduled date
              </span>
            </li>

          </ol>
        </div>
      </div>
    </section>
  );
};

export default Contact;