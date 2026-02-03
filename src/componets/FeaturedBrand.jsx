import React from "react";

const Brands= [

  { title: "Cipla", img: "/assets/brands/cipla.png" },
  { title: "Apollo Pharmacy", img: "/assets/brands/apollo.png" },
  { title: "PharmEasy", img: "/assets/brands/pharmeasy.png" },
  { title: "Netmeds", img: "/assets/brands/netmeds.png" },
  { title: "Dabur", img: "/assets/brands/dabur.png" },
  { title: "Himalaya Wellness", img: "/assets/brands/himalaya.png" },
  { title: "Sun Pharma", img: "/assets/brands/sunpharma.png" },
  { title: "Dr. Reddy’s", img: "/assets/brands/drreddy.png" },
  { title: "Zydus Healthcare", img: "/assets/brands/zydus.png" },
  { title: "Johnson & Johnson", img: "/assets/brands/jnj.png" },
  { title: "Abbott", img: "/assets/brands/abbott.png" },
  { title: "Bayer", img: "/assets/brands/bayer.png" },
  { title: "GlaxoSmithKline (GSK)", img: "/assets/brands/gsk.png" },
  { title: "Pfizer", img: "/assets/brands/pfizer.png" },
  { title: "Himalaya", img: "/assets/brands/himalaya.png" }

];

const FeaturedBrand = () => {
  return (
    <div className="max-w-[1300px] mx-auto mt-10 px-4">
   <div className="flex justify-between items-center">
      <h2 className="text-2xl font-semibold mb-6">Featured Brand</h2>
{/* <p className="text-l text-blue-600">View All</p> */}
   </div>

      <div className="relative">
        {/* Horizontal Scroll Container */}
        <div id="featuredScroll" className="flex overflow-x-auto no-scrollbar gap-6 scroll-smooth snap-x">
          {Brands.map((item, index) => (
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
              const container = document.getElementById("featuredScroll");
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

export default FeaturedBrand;
