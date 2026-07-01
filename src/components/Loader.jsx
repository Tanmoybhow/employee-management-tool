import React from "react";

const Loader = () => {
  return (
    <div className="w-full h-full fixed bg-black/55 top-0 left-0 flex items-center justify-center z-50">
      <div class="w-10 h-10 border-4 border-t-blue-500 border-gray-300 rounded-full animate-spin"></div>
    </div>
  );
};

export default Loader;
