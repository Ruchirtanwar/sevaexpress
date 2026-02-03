import React from "react";

const ContactUs = () => {
  return (
    <div className="px-6 md:px-20 py-12 bg-white text-gray-700">
      <h1 className="text-3xl md:text-4xl font-bold text-center text-blue-700 mb-6">
        Contact Us
      </h1>

      <p className="text-center max-w-2xl mx-auto mb-12">
        Have questions or need assistance? Our support team and medical staff are here to help.
        Reach out to us through the form below or visit our clinic.
      </p>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Contact Form */}
        <form className="bg-gray-50 shadow-md p-6 rounded-xl space-y-4">
          <input type="text" placeholder="Full Name" className="w-full border p-3 rounded-md" />
          <input type="email" placeholder="Email" className="w-full border p-3 rounded-md" />
          <input type="text" placeholder="Phone Number" className="w-full border p-3 rounded-md" />
          <textarea placeholder="Your Message" rows="4" className="w-full border p-3 rounded-md"></textarea>

          <button type="submit" className="w-full bg-blue-700 text-white py-3 rounded-md hover:bg-blue-800 transition">
            Send Message
          </button>
        </form>

        {/* Clinic Info */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-blue-600">Clinic Address</h2>
            <p>Jaipur,Rajasthan, India</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-blue-600">Phone</h2>
            <p>+91 98765 43210</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-blue-600">Email</h2>
            <p>sevaexpress@gmail.com</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-blue-600">Working Hours</h2>
            <p>24*7</p>
          </div>

          {/* Map Placeholder */}
          <div className="h-48 bg-gray-200 rounded-md flex items-center justify-center text-gray-500">
            Google Map Placeholder
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
