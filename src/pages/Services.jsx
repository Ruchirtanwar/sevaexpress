import React from "react";
import { motion } from "framer-motion";
import {
  FaProcedures,
  FaUserNurse,
  FaMicroscope,
  FaVideo,
  FaHospitalUser,
  FaClipboardCheck,
} from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const Services = () => {
  return (
    <div className="w-full bg-gray-50 text-gray-800">

      {/* ================= HEADER ================= */}
      <section className="bg-linear-to-br from-indigo-700 to-purple-800 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold"
          >
            Services & Standard Operating Procedures
          </motion.h1>

          <p className="mt-4 text-indigo-200 max-w-3xl mx-auto">
            Seva Express delivers structured, protocol-driven home healthcare
            services ensuring safety, regulatory compliance, and consistent
            clinical outcomes.
          </p>
        </div>
      </section>

      {/* ================= SERVICES LIST ================= */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">

          {/* SERVICE CARD */}
          {[
            {
              icon: <FaProcedures />,
              title: "Home Dialysis Services",
              desc:
                "Structured home dialysis support for chronic kidney disease patients, reducing dependency on hospital-based dialysis units.",
              points: [
                "Protocol-driven clinical care",
                "Trained dialysis technicians",
                "Improved patient comfort & safety",
              ],
            },
            {
              icon: <FaUserNurse />,
              title: "Home Physiotherapy Services",
              desc:
                "Comprehensive rehabilitation services including orthopedic, neurological, geriatric, and post-operative care.",
              points: [
                "Post-surgery rehabilitation",
                "Neurological & geriatric care",
                "Reduced hospital readmissions",
              ],
            },
           
            {
              icon: <FaVideo />,
              title: "Teleconsultation Services",
              desc:
                "Remote medical consultations enabling continuous care for chronic patients and post-discharge follow-ups.",
              points: [
                "Doctor video consultations",
                "Chronic disease management",
                "Integrated with home services",
              ],
            },
            {
              icon: <FaHospitalUser />,
              title: "Recruitment & Operations",
              desc:
                "Centralized recruitment, onboarding, and operational management of healthcare professionals.",
              points: [
                "Doctor & nurse onboarding",
                "Operational workforce planning",
                "Centralized scheduling system",
              ],
            },
           
          ].map((service, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              className="bg-white rounded-xl shadow-md p-8"
            >
              <div className="text-indigo-600 text-4xl mb-4">
                {service.icon}
              </div>

              <h3 className="text-xl font-semibold mb-3">
                {service.title}
              </h3>

              <p className="text-gray-600 mb-4">
                {service.desc}
              </p>

              <ul className="space-y-2 text-sm">
                {service.points.map((point, idx) => (
                  <li key={idx} className="flex gap-2 items-start">
                    <span className="text-indigo-600 mt-1">✔</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= FOOTER NOTE ================= */}
      <section className="py-10 text-center text-sm text-gray-500">
        <p>
          Seva Express services are designed for academic demonstration and
          conceptual healthcare delivery models.
        </p>
      </section>
    </div>
  );
};

export default Services;
