import React from "react";
import { Link } from "react-router";

const categoriesName = [
  {
    title: "Must haves",
    img: "https://assets.pharmeasy.in/apothecary/images/category/must-have.png",
  },
  {
    title: "Personal care",
    img: "https://assets.pharmeasy.in/apothecary/images/category/personal-care.png",
  },
  {
    title: "Vitamins & supplements",
    img: "https://assets.pharmeasy.in/apothecary/images/category/vitamins.png",
  },
  {
    title: "Sexual wellness",
    img: "https://assets.pharmeasy.in/apothecary/images/category/sexual-wellness.png",
  },
  {
    title: "Health concerns",
    img: "https://assets.pharmeasy.in/apothecary/images/category/health-concerns.png",
  },
  {
    title: "Diabetes essentials",
    img: "https://assets.pharmeasy.in/apothecary/images/category/diabetes.png",
  },
  {
    title: "Health food and drinks",
    img: "https://assets.pharmeasy.in/apothecary/images/category/health-drinks.png",
  },
  {
    title: "Heart care",
    img: "https://assets.pharmeasy.in/apothecary/images/category/heart-care.png",
  },
  {
    title: "Explore More",
    img: "https://assets.pharmeasy.in/apothecary/images/category/heart-care.png",
  },
];

const Categories = () => {
  return (
    <div className="max-w-[1300px] mx-auto mt-10 px-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold mb-6">By Categories </h2>
       <Link to="/Allproducts">
        <p className="text-l text-blue-600">View All</p>
       </Link>
      </div>
      <div className="relative">
        {/* Horizontal Scroll Container */}
        <div
          id="categoryScroll"
          className="flex overflow-x-auto no-scrollbar gap-6 scroll-smooth snap-x"
        >
          {categoriesName.map((item, index) => (
            <div
              key={index}
              className="min-w-40 snap-start flex flex-col items-center cursor-pointer group"
            >
              <div className="w-40 h-40 bg-white rounded-xl shadow-md flex items-center justify-center transition-all group-hover:shadow-lg">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-24 h-24 object-contain"
                />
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
              const container = document.getElementById("categoryScroll");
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

export default Categories;
