"use client"

import { useState } from "react";
import { FiSearch } from 'react-icons/fi';

export default function InputsAndSearch() {
  const [platform, setPlatform] = useState("");
  const [category, setCategory] = useState("");

  return (
    <div className="flex items-center w-[75%]">
      {/* First Input Field */}
      <div className="w-full px-7 py-5 rounded-s-2xl bg-white flex flex-col gap-[2px]">
        <span className="block font-semibold text-black">Platform</span>
        <span className="block text-sm font-semibold text-gray-400">Choose Platform</span>
      </div>  

      {/* Second Input Field */}
      <div className="relative w-full justify-center py-5 bg-white">
        <div className="pl-7 border-l-[1px] border-black flex flex-col gap-[2px]">

          <label className="block font-semibold text-black">Category</label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full focus:outline-none text-sm font-semibold"
            placeholder="Enter any keyword, niches or categories"
          />

        </div>
      </div>

      <button className="bg-primary px-5 h-full py-[1.55rem] rounded-e-2xl hover:bg-purple-600 transition">
        <FiSearch className="text-white text-3xl" />
      </button>
    </div>
  )
}
