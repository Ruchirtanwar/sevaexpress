import React from "react";

const AboutUs = () => {
  return (
    <div className="px-6 md:px-20 py-12 bg-gray-50 text-gray-700">
      {/* Hero Section */}
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-700">About Us</h1>
        <p className="mt-3 text-lg max-w-2xl mx-auto">
          We are committed to providing world-class medical care with experienced doctors,
          modern technology, and patient-centric services.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid md:grid-cols-2 gap-10 mt-12">
        <div className="bg-white shadow-md p-6 rounded-xl">
          <h2 className="text-2xl font-semibold text-blue-600 mb-3">Our Mission</h2>
          <p>
            To deliver affordable, accessible, and reliable healthcare services
            while ensuring compassion, transparency, and trust for every patient.
          </p>
        </div>

        <div className="bg-white shadow-md p-6 rounded-xl">
          <h2 className="text-2xl font-semibold text-blue-600 mb-3">Our Vision</h2>
          <p>
            To become one of the leading healthcare providers in the country with
            advanced treatments, skilled specialists, and a patient-first approach.
          </p>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="mt-16">
        <h2 className="text-2xl md:text-3xl font-semibold text-center text-blue-700">
          Why Choose Us?
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-10">
          <div className="bg-white shadow-md p-6 rounded-xl text-center">
            <h3 className="font-semibold text-xl text-blue-600 mb-2">Expert Doctors</h3>
            <p>Team of certified and experienced specialists across multiple medical fields.</p>
          </div>

          <div className="bg-white shadow-md p-6 rounded-xl text-center">
            <h3 className="font-semibold text-xl text-blue-600 mb-2">24×7 Support</h3>
            <p>Round-the-clock emergency care and online medical assistance.</p>
          </div>

          <div className="bg-white shadow-md p-6 rounded-xl text-center">
            <h3 className="font-semibold text-xl text-blue-600 mb-2">Modern Facilities</h3>
            <p>Advanced diagnostics, equipment, and digital patient record systems.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
