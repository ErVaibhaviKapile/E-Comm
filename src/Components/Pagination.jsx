import React from "react";

const Pagination = () => {
  return (
    <div className="flex justify-center bg-gray-100 p-0.5 mt-11 ">
      <div className="flex space-x-2">
        {Array(5)
          .fill(0)
          .map((_, i) => (
            <button
              key={i}
              className="w-14 h-14 flex items-center font-medium justify-center bg-gray-100 text-gray-700 hover:bg-blue-400">
              {i + 1}
            </button>
          ))}
      </div>
    </div>
  );
};

export default Pagination;
