
import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div
      className="w-5 h-5 border-2 border-white border-solid rounded-full border-t-transparent animate-spin"
      role="status"
    >
        <span className="sr-only">Loading...</span>
    </div>
  );
};
