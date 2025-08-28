"use client";
import { useState, useRef, useEffect } from "react";

type FilterProps = {
  categories: string[]; // categories from API
  onSelectCategory?: (category: string) => void; // callback when user selects
};

const Filter: React.FC<FilterProps> = ({ categories, onSelectCategory }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All Category");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown if click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelect = (cat: string) => {
    setActiveFilter(cat);
    setIsOpen(false);
    onSelectCategory?.(cat); // notify parent
  };

  return (
    <div ref={dropdownRef} className="w-full md:w-40 relative">
      {/* Dropdown button */}
      <div
        className="bg-[#f5f3f5] cursor-pointer flex items-center justify-between px-2 py-2 w-full md:w-40 rounded"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-4 h-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z"
            />
          </svg>
        </span>

        <p className="text-xs">{activeFilter}</p>

        <span
          className={`transform transition-transform ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-3 h-3"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m19.5 8.25-7.5 7.5-7.5-7.5"
            />
          </svg>
        </span>
      </div>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="bg-[#f3f3f5] w-40 rounded mt-2 shadow-lg absolute z-20 p-2">
          <ul className="flex flex-col px-3 text-xs gap-y-1">
            {categories.map((cat) => (
              <li
                key={cat}
                className={`cursor-pointer flex justify-between items-center px-2 py-1 rounded hover:bg-gray-200 ${
                  activeFilter === cat ? "bg-gray-300 font-medium" : ""
                }`}
                onClick={() => handleSelect(cat)}
              >
                {cat}
                {activeFilter === cat && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-4 h-4 text-blue-600"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Filter;
