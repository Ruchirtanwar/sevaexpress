// import React from "react";
// import Categories from "../componets/Categories";
// import WellnessEssentials from "../componets/WellnessEssentials";
// import FeaturedBrand from "../componets/FeaturedBrand";
// import HealthArticles from "../componets/HealthArticles";
// import whatsapplogo from "../assets/WhatsApp.svg";
// const Home = () => {
//   return (
//     <div className="mb-6 ">
//       <Categories />
//       <WellnessEssentials />
//       <FeaturedBrand />
//       <HealthArticles />

//       <div className=" fixed bottom-6 right-6 z-50 ">
//         <img
//           width={50}
//           height={50}
//           className=" cursor-pointer
//    m-5 mr-6"
//           src={whatsapplogo}
//           alt="WhatsApp Chat"
//         />
//       </div>
//     </div>
//   );
// };

// export default Home;
import React from "react";
import whatsapplogo from "../assets/WhatsApp.svg";

const Home = () => {
  return (
    <div className="w-full text-white bg-linear-to-br from-indigo-700 to-purple-800">

      {/* ================= HERO SECTION ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            SEVA EXPRESS
          </h1>
          <p className="mt-2 text-xl font-semibold">
            Integrated Home Healthcare Platform
          </p>

          <p className="mt-6 text-gray-200 leading-relaxed">
            A single digital platform delivering end-to-end home-based clinical
            care including dialysis, physiotherapy, diagnostics and
            teleconsultation — reducing hospital dependency and improving
            continuity of care.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-white text-indigo-700 px-6 py-3 cursor-pointer rounded-lg font-semibold">
              Explore Services
            </button>
            <button className="border cursor-pointer border-white px-6 py-3 rounded-lg">
              Book Home Care
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="bg-white p-4 rounded-2xl shadow-xl w-[260px]">
            <p className="text-indigo-700 font-bold text-center">
              Seva Express App
            </p>
          </div>
        </div>
      </section>

      {/* ================= SERVICES & SOP ================= */}
      <section className="bg-white text-gray-800 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Services & Standard Operating Procedures
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Home Dialysis Services",
                desc: "Structured home dialysis care for chronic kidney patients with protocol-driven clinical safety."
              },
              {
                title: "Home Physiotherapy",
                desc: "Post-operative, neurological and geriatric rehabilitation to restore mobility and function."
              },
              {
                title: "Home Diagnostics",
                desc: "Sample collection and portable diagnostic services for chronic disease monitoring."
              },
              {
                title: "Teleconsultation",
                desc: "Remote medical consultations integrated with on-ground home healthcare services."
              },
              {
                title: "Recruitment & Operations",
                desc: "Doctor onboarding, nurse recruitment and centralized operational management."
              },
            ].map((service, index) => (
              <div
                key={index}
                className="border rounded-xl p-6 hover:shadow-lg transition"
              >
                <h3 className="font-semibold text-lg mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-600">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY SEVA EXPRESS ================= */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Seva Express Will Work
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              "Multi-service digital healthcare platform",
              "Scalable business model with recurring revenue",
              "Addresses gaps in hospital-centric healthcare",
              "Compliant with telemedicine & clinical regulations",
              "Cost-effective and patient-first approach"
            ].map((point, i) => (
              <div
                key={i}
                className="bg-indigo-600 p-6 rounded-xl"
              >
                {point}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WORKFLOW ================= */}
      <section className="bg-white text-gray-800 py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-8">
            Platform Workflow
          </h2>

          <p className="text-gray-600">
            Patient Request → Digital Booking → Resource Allocation → Home
            Service → Follow-up & Monitoring
          </p>
        </div>
      </section>

      {/* ================= FOOTER NOTE =================
      <section className="py-10 text-center text-sm text-gray-200">
        <p>Presented by Group 3 | College Project</p>
      </section> */}

      {/* ================= WHATSAPP FLOAT ================= */}
      <div className="fixed bottom-6 right-6 z-50">
        <img
          src={whatsapplogo}
          alt="WhatsApp"
          width={50}
          height={50}
          className="cursor-pointer"
        />
      </div>
    </div>
  );
};

export default Home;
