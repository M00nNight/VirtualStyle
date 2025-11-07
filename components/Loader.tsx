
import React from 'react';

const Loader = ({ message }: { message: string }) => (
  <div className="flex flex-col justify-center items-center p-8 space-y-4">
    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600"></div>
    <p className="text-lg text-gray-600 animate-pulse">{message}</p>
  </div>
);

export default Loader;
