
import React from "react";
import { motion } from "framer-motion";
import {
  FaUserNurse,
  FaProcedures,
  FaMicroscope,
  FaVideo,
  FaHospitalUser,
  FaCheckCircle,
} from "react-icons/fa";
import whatsapplogo from "../assets/WhatsApp.svg";
import WorkflowCarousel from "../componets/Carousal";
// import HomeImageCarousel from "../componets/Carousal.jsx";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const Home = () => {
  return (
    <div className="w-full bg-linear-to-br from-indigo-700 to-purple-800 text-white overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold">
            SEVA EXPRESS
          </h1>

          <p className="mt-2 text-xl font-semibold text-indigo-200">
            Integrated Home Healthcare Platform
          </p>

          <p className="mt-6 text-gray-200 leading-relaxed">
            Seva Express is a unified digital healthcare platform designed to
            deliver clinical-grade medical services directly at patients’ homes.
            It integrates technology, trained professionals, and standardized
            operating procedures to reduce hospital dependency.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-white text-indigo-700 px-6 py-3 rounded-lg font-semibold hover:scale-105 transition">
              Explore Services
            </button>
            <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-indigo-700 transition">
              Book Home Care
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
     
          <img
  src="https://www.maxathome.in/img/nursingCareBG.png"
  alt="Home Healthcare"
  className="rounded-2xl shadow-2xl object-cover w-full max-w-md"
/>

        </motion.div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="bg-white text-gray-800 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center uppercase mb-4">
            Services 
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Our services follow standardized operating procedures ensuring
            safety, regulatory compliance, and consistent quality of care
            delivered at home.
          </p>


          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <FaProcedures />,
                title: "Home Dialysis",
                desc: "Protocol-driven dialysis support at home for chronic kidney patients, reducing hospital visits."
              },
              {
                icon: <FaUserNurse />,
                title: "Home Physiotherapy",
                desc: "Post-surgery, neurological and geriatric rehabilitation to restore functional mobility."
              },
              {
                icon: <FaMicroscope />,
                title: "Home Diagnostics",
                desc: "Sample collection and portable diagnostic testing for chronic disease monitoring."
              },
              {
                icon: <FaVideo />,
                title: "Teleconsultation",
                desc: "Remote consultations with doctors integrated with on-ground home care services."
              },
            
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                className="border rounded-xl p-6 shadow-sm hover:shadow-xl transition"
              >
                <div className="text-indigo-600 text-3xl mb-4">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= what makes seva express ================= */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
           What Makes Seva Express Effective
          </h2>

       <div className="grid md:grid-cols-2 gap-12 items-center">

            {[
              "End-to-end integrated home healthcare ecosystem",
              "Scalable and cost-efficient service delivery model",
              "Addresses gaps in hospital-centric healthcare",
              "Regulatory-compliant telemedicine practices",
              "Technology-enabled operations and monitoring",
            ].map((point, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className="bg-indigo-600 p-6 rounded-xl flex gap-4 items-start"
              >
                <FaCheckCircle className="text-white mt-1" />
                <p>{point}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= WORKFLOW ================= */}
      <section className="bg-white text-gray-800 py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Platform Workflow
          </h2>

          <p className="text-gray-600 leading-relaxed">
            Patient Request → Digital Booking → Clinical Assessment →
            Professional Allocation → Home Service Delivery →
            Follow-up & Continuous Monitoring
          </p>
        </div>
      </section>
{/* carousal part */}
     {/* <HomeImageCarousel/> */}
     <WorkflowCarousel/>
<section className="bg-indigo-50 py-20">
  <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
    
    <img
      src="https://keystone.health/images/resources/woman-walking-with-elderly-patient.jpg"
      alt="Care at Home"
      className="rounded-2xl shadow-xl"
    />

    <div>
      <h3 className="text-3xl font-bold text-indigo-700 mb-4">
        Care That Comes Home
      </h3>
      <p className="text-gray-700 leading-relaxed">
        Seva Express focuses on delivering compassionate, professional healthcare
        services directly to patients’ homes—ensuring comfort, dignity, and
        continuity of care.
      </p>
    </div>

  </div>
</section>

      {/* ================= WHATSAPP ================= */}
      <div className="fixed bottom-6 right-6 z-50">
        <img
          src={whatsapplogo}
          alt="WhatsApp"
          width={50}
          height={50}
          className="cursor-pointer hover:scale-110 transition"
        />
      </div>
    </div>
  );
};

export default Home;
