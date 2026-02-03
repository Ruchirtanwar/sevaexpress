import React from "react";

/* ---------- Blog Data Array ---------- */
const healthBlogs = [
  {
    img: "https://www.kidney.org/sites/default/files/demystifying_dialysis.png",
    category: "Chronic Care",
    title: "Understanding Home Dialysis: Benefits, Safety & Patient Comfort",
    author: "Dr. Akash N. Shah",
  },
  {
    img: "https://www.goldmedalphysiotherapy.com/wp-content/uploads/2026/01/Post-surgery-physiotherapy-1024x683.png",
    category: "Physiotherapy",
    title: "Post-Surgery Physiotherapy at Home: Why Early Rehab Matters",
    author: "Dr. Anmol Batra",
  },
  {
    img: "https://stellarix.com/wp-content/uploads/2024/11/Home-Healthcare-and-Technology-Transforming-Patient-Care-e1760080280520.jpg",
    category: "Diagnostics",
    title: "Home Diagnostics: Making Preventive Healthcare More Accessible",
    author: "Dr. Riya Kapoor",
  },
  {
    img: "https://www.apollotelehealth.com/wp-content/uploads/2023/06/How-Telemedicine-is-Transforming-Healthcare.jpeg",
    category: "Telemedicine",
    title: "How Teleconsultation Is Transforming Home Healthcare in India",
    author: "Dr. Kunal Verma",
  },
  {
    img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef",
    category: "Wellness",
    title: "Managing Chronic Illness at Home: A Patient-Centric Approach",
    author: "Dr. Neha Sharma",
  },
  {
    img: "https://images.unsplash.com/photo-1584982751601-97dcc096659c",
    category: "Healthcare Systems",
    title: "The Future of Integrated Home Healthcare Platforms",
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
