import React from "react";

/* ------------ Product Data Array ------------ */
const products = [
  {
    img: "https://cdn01.pharmeasy.in/dam/products_otc/001084/cetaphil-gentle-skin-cleanser-250ml-1-1671747802.jpg",
    title: "Cetaphil Gentle Skin Cleanser | Dry To Normal",
    mrp: 429,
    price: 377.52,
    discount: 12,
  },
  {
    img: "https://cdn01.pharmeasy.in/dam/products_otc/V40694/supradyn-daily-multivitamin-tablets-strip-of-15-1-1654249837.jpg",
    title: "Supradyn Daily Multivitamin For Men & Women",
    mrp: 68.39,
    price: 52.66,
    discount: 23,
  },
  {
    img: "https://cdn01.pharmeasy.in/dam/products_otc/250293/venusiamax-intensive-moisturizing-lotion-500ml-2-1659697243.jpg",
    title: "Venusia Max Intensive Moisturizing Lotion",
    mrp: 1317,
    price: 882.39,
    discount: 33,
  },
  {
    img: "https://cdn01.pharmeasy.in/dam/products_otc/I09712/shelcal-500mg-strip-of-15-tablets-2-1669714430.jpg",
    title: "Shelcal 500mg Calcium Vitamin D3 Tablets",
    mrp: 162,
    price: 145,
    discount: 10,
  },
  {
    img: "https://cdn01.pharmeasy.in/dam/products_otc/329563/purna-good-morning-sunshine-powder-400g-2-1661189429.jpg",
    title: "Purna Good Morning Sunshine Nutrition Shake",
    mrp: 999,
    price: 799,
    discount: 20,
  },
  {
    img: "https://cdn01.pharmeasy.in/dam/products_otc/V33011/on-gold-standard-100-whey-protein-powder-2-lbs-1-1654857509.jpg",
    title: "ON Gold Standard Whey Protein Powder",
    mrp: 3799,
    price: 3049,
    discount: 20,
  }
];

/* ------------ Product Card Component ------------ */
const ProductCard = ({ img, title, mrp, price, discount }) => {
  return (
    <div className="bg-white rounded-xl border shadow-sm hover:shadow-md transition p-4 cursor-pointer">
      {/* Product Image */}
      <div className="h-40 flex items-center justify-center mb-3">
        <img src={img} alt={title} className="max-h-full object-contain" />
      </div>

      {/* Title */}
      <h3 className="font-semibold text-[15px] text-gray-800 line-clamp-2 mb-1">
        {title}
      </h3>

      {/* Pricing */}
      <p className="text-sm text-gray-500">
        MRP <span className="line-through">₹{mrp}</span>
      </p>

      <div className="flex items-center gap-2">
        <span className="text-sm bg-red-100 text-red-600 font-semibold px-2 rounded">
          {discount}% OFF
        </span>
      </div>

      <p className="text-lg font-bold text-gray-800 mt-1">₹{price}</p>
    </div>
  );
};

/* ------------ Main Page ------------ */
const AllProducts = () => {
  return (
    <div className="max-w-[1300px] mx-auto px-4 my-10">
      <h2 className="text-2xl font-bold mb-6">Top Selling Products</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((item, i) => (
          <ProductCard key={i} {...item} />
        ))}
      </div>
    </div>
  );
};

export default AllProducts;
