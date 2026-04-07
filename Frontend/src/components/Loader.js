import React from "react";

const Loader = ({ message }) => (
  <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-[100] flex items-center justify-center">
    <div className="text-center">
      <div className="relative w-20 h-20 mx-auto mb-4">
        <div className="absolute inset-0 border-4 border-blue-100 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
      </div>
      <h2 className="text-lg font-bold text-slate-800 animate-pulse">
        {message || "Authenticating..."}
      </h2>
      <p className="text-slate-400 text-xs mt-2 font-medium tracking-widest uppercase">
        Mekdela Amba University
      </p>
    </div>
  </div>
);

export default Loader;
