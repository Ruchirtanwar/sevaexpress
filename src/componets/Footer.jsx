import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white pt-10 pb-6 px-6 md:px-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* About Section */}
        <div>
          <h2 className="text-xl font-semibold mb-3 uppercase">Seva Express</h2>
          <p className="text-sm leading-6">
       Integrated Home Healthcare Platform
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Quick Links</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-blue-300">Home</a></li>
            <li><a href="/about" className="hover:text-blue-300">About Us</a></li>
            <li><a href="/doctors" className="hover:text-blue-300">Doctors</a></li>
            <li><a href="/appointment" className="hover:text-blue-300">Book Appointment</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Our Services</h2>
          <ul className="space-y-2 text-sm">
            <li>Home Dialysis Services</li>
            <li>Home Physiotherapy</li>
            <li>Home Diagnostics</li>
            <li>Teleconsultation</li>
            <li>Recruitment & Operations</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Contact Us</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2"><FaPhoneAlt /> +91 98765 43210</li>
            <li className="flex items-center gap-2"><FaEnvelope /> sevaexpress@gmail.com</li>
            <li className="flex items-center gap-2"><FaMapMarkerAlt /> Jaipur,Rajasthan, India</li>
          </ul>

          {/* Social Icons */}
          <div className="flex gap-4 mt-4 text-lg">
            <a href="#" className="hover:text-blue-300"><FaFacebook /></a>
            <a href="#" className="hover:text-blue-300"><FaInstagram /></a>
            <a href="#" className="hover:text-blue-300"><FaLinkedin /></a>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="text-center text-xs border-t border-gray-500 mt-8 pt-4">
        © {new Date().getFullYear()} All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
