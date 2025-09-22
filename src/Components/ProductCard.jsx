import React from "react";


const ProductCard = ({ product }) => {
  return (
    <div className="relative bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300">
      
      {/* HOT badge */}
      <span className="absolute top-0 left-0 bg-red-500 text-white text-[15px] font-semibold px-3 py-1 uppercase tracking-wide">
        HOT
      </span>

      {/* Product Image touching top, left, right */}
      <div className="w-full h-52 bg-gray-100 overflow-hidden">
        <img
          src={product.image} // should be "/shoe.png" from public
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-0.8 text-center">
        <h3 className="text-xl font-bold text-gray-800">{product.name}</h3>

        <div className="flex items-center justify-center space-x-1.5">
          {Array(product.rating).fill().map((_, i) => (
            <span key={i} className="text-yellow-400 text-xl">★</span>
          ))}
          {Array(5 - product.rating).fill().map((_, i) => (
            <span key={i} className="text-gray-300 text-xl">★</span>
          ))}
        </div>

        <div className="flex items-center justify-center space-x-2.5">
          <span className="text-blue-600 font-bold text-xl">${product.price.toFixed(2)}</span>
          <span className="text-gray-400 line-through text-md">${product.oldPrice.toFixed(2)}</span>
          <span className="text-red-500 text-xl font-semibold">{product.discount}% Off</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
