

import React from "react";
import acidImage from "./react.svg";         
import table from "./specifications.png"

export default function Description() {
  return (
    <section className="w-full max-w-5xl mx-auto px-4 py-6 sm:py-10">
      <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
        
        <div className="flex justify-center w-full sm:w-1/12">
          <img
            src={acidImage}
            alt="Chemical bottles"
            className="w-full max-w-xs max-sm:w-16 sm:max-w-sm md:max-w-md h-auto object-contain rounded-lg transition-all duration-300 animate-[spin360_1s_linear_infinite]"
            loading="lazy"
          />
        </div>

        <div className="w-full sm:w-1/2 text-center sm:text-left border-slate-50 shadow-lg p-3 rounded-md">
          <h1 className="text-2xl sm:text-3xl text-slate-600 font-bold">
            Acid and Base Standizer
          </h1>

          <div className="mt-3 flex justify-center sm:justify-start">
            <img
              src={table}
              alt="Standardizer overview"
              className="w-full max-w-full min-w-full sm:w-56 md:w-72 lg:w-80 h-auto object-contain rounded-md shadow-md"
              style={{ maxWidth: "100%" }}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
