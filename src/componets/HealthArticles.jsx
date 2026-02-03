import React from "react";
import { Link } from "react-router";
export const topics = [
  {
    title: "Top 10 Immunity-Boosting Foods You Should Add To Your Diet",
    img: "https://via.placeholder.com/300x200?text=Immunity+Boost",
  },
  {
    title: "How To Manage Stress And Anxiety Naturally",
    img: "https://via.placeholder.com/300x200?text=Stress+Relief",
  },
  {
    title: "Why Regular Health Checkups Are Important After Age 30",
    img: "https://via.placeholder.com/300x200?text=Health+Checkup",
  },
  {
    title: "Early Signs Of Heart Disease You Should Never Ignore",
    img: "https://via.placeholder.com/300x200?text=Heart+Health",
  },
  {
    title: "Diabetes: Causes, Symptoms & Prevention Tips",
    img: "https://via.placeholder.com/300x200?text=Diabetes+Care",
  },
  {
    title: "Best Home Remedies To Treat Cold & Cough",
    img: "https://via.placeholder.com/300x200?text=Cold+and+Cough",
  },
  {
    title: "How Much Water Should You Drink Daily? Doctor Explains",
    img: "https://via.placeholder.com/300x200?text=Hydration",
  },
  {
    title: "Common Nutrient Deficiencies And How To Fix Them",
    img: "https://via.placeholder.com/300x200?text=Nutrition",
  },
  {
    title: "Guide: Choosing The Right Supplements For Your Body",
    img: "https://via.placeholder.com/300x200?text=Supplements",
  },
];

const HealthArticles = () => {
  return (
    <div className="max-w-[1300px] mx-auto mt-10 px-4">
  <div className="flex justify-between items-center">
    <div>
      <h2 className="text-2xl font-semibold mb-3">Health Articles</h2>
<p className="text-lg text-gray-800 mb-3 "> Get up-to-date on our latest health updates</p>

    </div>
    <Link to="/healthblog">
<p className="text-l text-blue-600">View All</p>
    </Link>
   </div>
 
      <div className="relative">
        {/* Horizontal Scroll Container */}
        <div id="healtharticleScroll" className="flex overflow-x-auto no-scrollbar gap-6 scroll-smooth snap-x">
          {topics.map((item, index) => (
            <div
              key={index}
              className="min-w-40 snap-start flex flex-col items-center cursor-pointer group"
            >
              <div className="w-40 h-40 bg-white rounded-xl shadow-md flex items-center justify-center transition-all group-hover:shadow-lg">
                <img src={item.img} alt={item.title} className="w-24 h-24 object-contain" />
              </div>
              <p className="mt-3 text-center text-gray-700 text-sm font-medium">
                {item.title}
              </p>
            </div>
          ))}

          {/* Right Arrow Button */}
          <button
            className="absolute right-0 top-1/3 -translate-y-1/2 bg-gray-800 shadow-md w-10 h-10 rounded-full flex items-center justify-center text-3xl   text-white hover:bg-gray-700"
            onClick={() => {
              const container = document.getElementById("healtharticleScroll");
              container.scrollLeft += 300;
            }}
          >
             <span className="-mt-2 block">›</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default HealthArticles;
