import React, { useState } from "react";

function Sidebar() {
  const [price, setPrice] = useState(20);
  const colors = ["blue", "red", "black","yellow", "magenta", "peachpuff"];
const [selectedColor, setSelectedColor] = useState(null);
  

  return (
    <aside className="w-72 p-5.5 bg-white hidden lg:block">
       <div className="bg-gray-100 p-8 rounded-sm">
      {/* Hot Deals */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-5">Hot Deals</h2>
        <ul className="space-y-6">
  <li>
    <button className="w-full flex justify-between items-center text-left hover:text-blue-600">
      <span>Nike</span>
      <span>2</span>
    </button>
  </li>
  <li>
    <button className="w-full flex justify-between items-center text-left hover:text-blue-600">
      <span>Airmax</span>
      <span>48</span>
    </button>
  </li>
  <li>
    <button className="w-full flex justify-between items-center text-left hover:text-blue-600">
      <span>Nike</span>
      <span>14</span>
    </button>
  </li>
   <li>
    <button className="w-full flex justify-between items-center text-left hover:text-blue-600">
      <span>Adidas</span>
      <span>15</span>
    </button>
  </li>
  <li>
    <button className="w-full flex justify-between items-center text-left hover:text-blue-600">
      <span>Vans</span>
      <span>23</span>
    </button>
  </li>
  <li>
    <button className="w-full flex justify-between items-center text-left hover:text-blue-600">
      <span>All Stars</span>
      <span>1</span>
    </button>
  </li>
  <li>
    <button className="w-full flex justify-between items-center text-left hover:text-blue-600">
      <span>Adidas</span>
      <span>95</span>
    </button>
  </li>
</ul>
</div>
</div>

      <br></br>
      {/* Prices */}
      <div className="bg-gray-100 p-8 rounded-sm">
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-5">PRICES</h2>
       <div className="flex justify-between text-gray-700">
  <span>Range:</span>
  <span>$13.99 - $20.00</span>
</div>
</div>
<input type="range" min="13" max="50" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full accent-blue-600"/>
  </div><br></br>

{/*Color*/}
   <div className="bg-gray-100 p-8 rounded-sm">
  <div className="mb-6">
    <h2 className="text-lg font-semibold mb-3">COLOR</h2>
    <div className="flex space-x-3">
      {colors.map((c) => (
        <div
          key={c}
          onClick={() => setSelectedColor(c)}
          className={`w-6 h-5 rounded-full flex items-center justify-center cursor-pointer
            ${selectedColor === c ? "border-1" : ""}`}
          style={selectedColor === c ? { borderColor: c } : {}}
        >
          <div
            className="w-4 h-4 rounded-full"
            style={{ backgroundColor: c }}
          ></div>
        </div>
      ))}
    </div>
  </div>
</div>
<br></br>

      {/* Brand */}
      <div className="bg-gray-100 p-8 rounded-sm">
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-5">BRAND</h2>
        <ul className="space-y-6">
  <li>
    <button className="w-full flex justify-between items-center text-left hover:text-blue-600">
      <span>Nike</span>
      <span>99</span>
    </button>
  </li>
  <li>
    <button className="w-full flex justify-between items-center text-left hover:text-blue-600">
      <span>Nike</span>
      <span>99</span>
    </button>
  </li>
  <li>
    <button className="w-full flex justify-between items-center text-left hover:text-blue-600">
      <span>Adidas</span>
      <span>99</span>
    </button>
  </li>
   <li>
    <button className="w-full flex justify-between items-center text-left hover:text-blue-600">
      <span>Siemens</span>
      <span>99</span>
    </button>
  </li>
  </ul>
  </div>
  </div><br></br>

{/*More*/}
  <div className="bg-gray-100 p-2.5 rounded-sm">
      <div className="mb-2">
        <h2 className="text-lg font-semibold justify-between text-center relative top-[2px] mb-3">MORE</h2>
        </div>
        </div>

  </aside>
  );
}

export default Sidebar;
