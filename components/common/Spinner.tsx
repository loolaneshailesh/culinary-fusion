
import React from 'react';

interface SpinnerProps {
  message?: string;
}

const Spinner: React.FC<SpinnerProps> = ({ message = 'Loading...' }) => {
  return (
    <div className="text-center p-8 flex flex-col items-center justify-center">
      <div className="w-12 h-12 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin mb-4"></div>
      <p className="text-lg font-semibold text-gray-700">{message}</p>
    </div>
  );
};

export default Spinner;
   