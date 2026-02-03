import React from "react";

/* ---------- Blog Data Array ---------- */
const healthBlogs = [
  {
    img: "https://assets.pharmeasy.in/apothecary/images/category/must-have.png",
    category: "Diabetes",
    title: "8 Symptoms Of Diabetes In Children To Watch Out For!",
    author: "Dr. Akash N. Shah",
  },
  {
    img: "https://assets.pharmeasy.in/apothecary/images/category/personal-care.png",
    category: "Child Care",
    title: "Nasal Drops for Babies and Kids: Types, Uses, and Safety Tips",
    author: "Dr. Anmol Batra",
  },
  {
    img: "https://assets.pharmeasy.in/apothecary/images/category/health-concerns.png",
    category: "Heart Care",
    title: "How To Reduce Cholesterol Naturally With Lifestyle Changes",
    author: "Dr. Riya Kapoor",
  },
  {
    img: "https://assets.pharmeasy.in/apothecary/images/category/vitamins.png",
    category: "Nutrition",
    title: "Are You Getting Enough Vitamin D? Signs, Symptoms & Fixes",
    author: "Dr. Kunal Verma",
  },
  {
    img: "https://assets.pharmeasy.in/apothecary/images/category/diabetes.png",
    category: "Wellness",
    title: "Benefits Of Early Morning Walk For Your Health",
    author: "Dr. Neha Sharma",
  },
  {
    img: "https://assets.pharmeasy.in/apothecary/images/category/sexual-wellness.png",
    category: "Lifestyle",
    title: "How Sleep Impacts Your Metabolism: Expert Explains",
    author: "Dr. Manish Patel",
  },
];

/* ---------- Blog Card Component ---------- */
const BlogCard = ({ img, category, title, author }) => {
  return (
    <div className="w-full bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition cursor-pointer">
      {/* Image */}
      <div className="h-56 w-full">
        <img src={img} alt={title} className="w-full h-full object-cover" />
      </div>

      {/* Content */}
      <div className="p-4">
        <span className="text-[13px] tracking-wide font-semibold text-green-700 uppercase">
          {category}
        </span>

        <h2 className="font-bold text-[18px] mt-2 line-clamp-2">{title}</h2>

        <p className="text-sm mt-2">
          <span className="font-semibold text-gray-700">By</span>{" "}
          <span className="text-blue-600">{author}</span>
        </p>
      </div>
    </div>
  );
};

/* ---------- Main Page Section ---------- */
const HealthBlog = () => {
  return (
    <div className="max-w-[1300px] mx-auto px-4 my-16">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Latest Blogs</h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {healthBlogs.map((item, index) => (
          <BlogCard key={index} {...item} />
        ))}
      </div>
    </div>
  );
};

export default HealthBlog;
