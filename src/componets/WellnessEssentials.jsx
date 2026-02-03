import React from "react";

const products = [
  {
    img: "https://assets.pharmeasy.in/images/products/xxxxx.png",
    title: "Bontress Pro Plus Scalp Tetrapeptides | Serum",
    oldPrice: "₹1500.00",
    newPrice: "₹915.00",
    discount: "39%",
  },
  {
    img: "https://assets.pharmeasy.in/images/products/xxxxx.png",
    title: "Combiflam Ms Cream 30g | Deep Penetrating Cream",
    oldPrice: "₹131.25",
    newPrice: "₹90.56",
    discount: "31%",
  },
  {
    img: "https://assets.pharmeasy.in/images/products/xxxxx.png",
    title: "Enterogermina Probiotic Supplement For Diarrhea",
    oldPrice: "₹201.90",
    newPrice: "₹149.41",
    discount: "26%",
  },
  {
    img: "https://assets.pharmeasy.in/images/products/xxxxx.png",
    title: "Diatadl-D Multivitamin | Vit D & Ala | Sustained Release",
    oldPrice: "₹378.18",
    newPrice: "₹170.18",
    discount: "55%",
  },
  {
    img: "https://assets.pharmeasy.in/images/products/xxxxx.png",
    title: "Scalpe Plus Expert Anti-Dandruff Shampoo",
    oldPrice: "₹315.00",
    newPrice: "₹207.90",
    discount: "34%",
  },
  {
    img: "https://assets.pharmeasy.in/images/products/xxxxx.png",
    title: "Cetaphil Restoraderm Skin Restoring Body Lotion",
    oldPrice: "₹2561.00",
    newPrice: "₹2356.12",
    discount: "8%",
  },
   {
    img: "https://assets.pharmeasy.in/images/products/xxxxx.png",
    title: "Bontress Pro Plus Scalp Tetrapeptides | Serum",
    oldPrice: "₹1500.00",
    newPrice: "₹915.00",
    discount: "39%",
  },
  {
    img: "https://assets.pharmeasy.in/images/products/xxxxx.png",
    title: "Combiflam Ms Cream 30g | Deep Penetrating Cream",
    oldPrice: "₹131.25",
    newPrice: "₹90.56",
    discount: "31%",
  },
  {
    img: "https://assets.pharmeasy.in/images/products/xxxxx.png",
    title: "Enterogermina Probiotic Supplement For Diarrhea",
    oldPrice: "₹201.90",
    newPrice: "₹149.41",
    discount: "26%",
  },
  {
    img: "https://assets.pharmeasy.in/images/products/xxxxx.png",
    title: "Diatadl-D Multivitamin | Vit D & Ala | Sustained Release",
    oldPrice: "₹378.18",
    newPrice: "₹170.18",
    discount: "55%",
  },
  {
    img: "https://assets.pharmeasy.in/images/products/xxxxx.png",
    title: "Scalpe Plus Expert Anti-Dandruff Shampoo",
    oldPrice: "₹315.00",
    newPrice: "₹207.90",
    discount: "34%",
  },
  {
    img: "https://assets.pharmeasy.in/images/products/xxxxx.png",
    title: "Cetaphil Restoraderm Skin Restoring Body Lotion",
    oldPrice: "₹2561.00",
    newPrice: "₹2356.12",
    discount: "8%",
  },
];
// ✅ Utility function to create chunks of 2
const chunkArray = (arr, size) => {
  return Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
    arr.slice(i * size, i * size + size)
  );
};

const groupedProducts = chunkArray(products, 2); // ✅ Now each element contains 2 products

const WellnessEssentials = () => {
  return (
    <div className="max-w-[1300px] mx-auto mt-10 px-4">
      {/* Heading */}
      <h2 className="text-3xl font-semibold">Wellness Essentials of the Week</h2>
      <p className="text-gray-800 text-lg mt-1 mb-6">
        Super charge your immunity with us
      </p>

      {/* Scrollable Container */}
     <div className="relative">
  <div
    id="wellnessScroll"
    className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth snap-x whitespace-nowrap pr-16"
  >
    {groupedProducts.map((pair, index) => (
      <div
        key={index}
        className="min-w-[320px] flex flex-col gap-6 snap-start"
      >
        {pair.map((item, subIndex) => (
          <div
            key={subIndex}
            className="bg-white p-4 rounded-xl border shadow-sm hover:shadow-md cursor-pointer transition-all"
          >
            <div className="w-full h-32 flex items-center justify-center mb-3">
              <img
                src={item.img}
                alt={item.title}
                className="max-h-28 object-contain"
              />
            </div>

            <p className="text-sm font-medium line-clamp-2 mb-2">
              {item.title}
            </p>

            <p className="text-xs line-through text-gray-400">
              MRP {item.oldPrice}
            </p>

            <p className="text-[15px] font-semibold">
              {item.newPrice}{" "}
              <span className="text-red-500 font-semibold">
                ({item.discount})
              </span>
            </p>
          </div>
        ))}
      </div>
    ))}
  </div>

  {/* Scroll Button */}
   <button
            className="absolute right-0 top-1/3 -translate-y-1/2 bg-gray-800 shadow-md w-10 h-10 rounded-full flex items-center justify-center text-3xl   text-white hover:bg-gray-700"
            onClick={() => {
              const container = document.getElementById("wellnessScroll");
              container.scrollLeft += 300;
            }}
          >
             <span className="-mt-2 block">›</span>
          </button>
</div>

    </div>
  );
};

export default WellnessEssentials;
