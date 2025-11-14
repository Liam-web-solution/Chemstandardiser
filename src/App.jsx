import React from "react";
import ConcentrationCalculator from "./Stock";
import DilutionCalculator from "./Dilute";

import Description from "./Description";
 function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-6 flex flex-col items-center">
      <Description /> 
      <ConcentrationCalculator />
      <DilutionCalculator />
     
    </div>
  );
} 
export default App