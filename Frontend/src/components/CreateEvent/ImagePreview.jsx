import React from "react";

const ImagePreview = ({ imagePreview, removeImage }) => {
  return (
    <div className="mt-2 relative">
      <img
        src={imagePreview}
        alt="Preview"
        className="w-full h-64 object-cover rounded-md border border-gray-700"
      />
      <button
        type="button"
        onClick={removeImage}
        className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors"
        aria-label="Remove image"
      >
        <svg
          className="w-5 h-5 text-gray-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  );
};

export default ImagePreview;
