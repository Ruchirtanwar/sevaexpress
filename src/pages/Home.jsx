import React from "react";
import Categories from "../componets/Categories";
import WellnessEssentials from "../componets/WellnessEssentials";
import FeaturedBrand from "../componets/FeaturedBrand";
import HealthArticles from "../componets/HealthArticles";
import whatsapplogo from "../assets/WhatsApp.svg";
const Home = () => {
  return (
    <div className="mb-6 ">
      <Categories />
      <WellnessEssentials />
      <FeaturedBrand />
      <HealthArticles />

      <div className=" fixed bottom-6 right-6 z-50 ">
        <img
          width={50}
          height={50}
          className=" cursor-pointer
   m-5 mr-6"
          src={whatsapplogo}
          alt="WhatsApp Chat"
        />
      </div>
    </div>
  );
};

export default Home;
