import React, { useState } from "react";
import { products } from "../data";
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";
import { HiMenu } from "react-icons/hi";
import { BsGrid3X3Gap } from "react-icons/bs";

const ProductGrid = () => {
  const [showSortBy, setShowSortBy] = useState(false);
  const [showShow, setShowShow] = useState(false);

  const handleGridClick = () => {
    setShowSortBy(!showSortBy);
    setShowShow(false); // hide other dropdown
  };

  const handleHamburgerClick = () => {
    setShowShow(!showShow);
    setShowSortBy(false); // hide other dropdown
  };

  return (
    <div className="flex-2 p-6 md:p-6">
      {/* Hero Banner */}
      <div className="bg-blue-400 text-white p-6 md:p-14 flex flex-col md:flex-row justify-between items-center">
        <div className="text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-semibold">Adidas Men Running</h2>
          <h2 className="text-2xl md:text-3xl font-semibold"><span>Sneakers</span></h2>
          <p className="mt-2 text-sm md:text-base">Performance and design. Taken right to the edge.</p>
          <button className="mt-4 font-semibold underline decoration-2 underline-offset-4 text-sm md:text-base">
            SHOP NOW
          </button>
        </div>
        <img
          src="/shoes.png"
          alt="Sneaker"
          className="h-40 md:h-60 mt-4 md:mt-0"
        />
      </div>

      {/* Filter Bar with Icons */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mt-4 bg-gray-100 rounded-sm p-4 shadow space-y-3 md:space-y-0">
        <p className="text-gray-700 font-medium mb-2 md:mb-0">13 Items</p>

        {/* Dropdowns */}
        <div className="flex flex-col md:flex-row items-start md:items-center space-y-2 md:space-y-0 md:space-x-4">
          {/* Sort By */}
          {showSortBy && (
            <div className="flex items-center space-x-2">
              <label className="text-gray-600">Sort By:</label>
              <select className="border rounded px-3 py-1 focus:outline-none">
                <option>Name</option>
                <option>Date</option>
                <option>Price</option>
              </select>
            </div>
          )}

          {/* Show */}
          {showShow && (
            <div className="flex items-center space-x-2">
              <label className="text-gray-600">Show:</label>
              <select className="border rounded px-3 py-1 focus:outline-none">
                <option>12</option>
                <option>24</option>
                <option>48</option>
              </select>
            </div>
          )}
        </div>
        

        {/* Icons */}
        <div className="flex items-center space-x-4 text-gray-700 text-2xl mt-2 md:mt-0">
          <BsGrid3X3Gap
            className="cursor-pointer"
            onClick={handleGridClick}
            title="Grid Menu"
          />
          <HiMenu
            className="cursor-pointer"
            onClick={handleHamburgerClick}
            title="Hamburger Menu"
          />
        </div>
      </div>

      {/* Product Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 md:gap-9 mt-6">
        {products.slice(0, 6).map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>

      {/* Pagination below cards */}
      <Pagination />
    </div>
  );
};

export default ProductGrid;
