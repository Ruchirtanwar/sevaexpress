
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const workflowSteps = [
  {
    step: "01",
    title: "Patient Request",
    desc: "Patient raises a healthcare request through the Seva Express platform.",
    img: "https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1200&auto=format&fit=crop",
  },
  {
    step: "02",
    title: "Digital Booking",
    desc: "Appointment scheduling and service confirmation via digital interface.",
    img: "https://5.imimg.com/data5/SELLER/Default/2025/8/539708848/HK/UB/LG/83026726/image-0901-17-500x500.jpg",
  },
  {
    step: "03",
    title: "Clinical Assessment",
    desc: "Initial evaluation through teleconsultation or medical review.",
    img: "https://ezovion.com/wp-content/uploads/2023/11/1000-x-600px_Teleconsultation-in-Healthcare-01.jpg.webp",
  },
  {
    step: "04",
    title: "Professional Allocation",
    desc: "Assignment of trained doctors, nurses, or healthcare technicians.",
    img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1200&auto=format&fit=crop",
  },
  {
    step: "05",
    title: "Home Service Delivery",
    desc: "Medical services safely delivered at the patient’s home.",
    img: "https://befittingyoumedsupply.com/wp-content/uploads/2025/10/healthcare-professional-delivering-medical-supplies-to-a-patient-at-home-showcasing-online-medical-supply-services-daee216e-8062-4328-af60-26c6c51b972d.jpg",
  },
  {
    step: "06",
    title: "Follow-up & Monitoring",
    desc: "Post-care tracking, reports, and continuous health monitoring.",
    img: "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=1200&auto=format&fit=crop",
  },
];

const WorkflowCarousel = () => {
  return (
    <section className="bg-white text-gray-800 py-20">
      <div className="max-w-6xl mx-auto px-6">

       

       
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 2800, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          spaceBetween={30}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {workflowSteps.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white rounded-xl shadow-lg overflow-hidden h-full">
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-52 w-full object-cover"
                />

                <div className="p-6 text-center">
                  <span className="text-indigo-600 font-bold text-sm">
                    STEP {item.step}
                  </span>

                  <h3 className="font-semibold text-lg mt-2 mb-2">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-600">
                    {item.desc}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
};

export default WorkflowCarousel;
