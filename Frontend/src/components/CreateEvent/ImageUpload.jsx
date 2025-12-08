import React from "react";
import UploadPlaceholder from "./UploadPlaceholder";
import ImagePreview from "./ImagePreview";

const ImageUpload = ({ imagePreview, handleImageChange, removeImage }) => {
  return (
    <div className="mb-8">
      <h2 className="text-lg font-medium text-gray-900 mb-4 pb-2 border-b border-gray-200">
        Event Image
      </h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Upload Image
        </label>

        {!imagePreview ? (
          <UploadPlaceholder handleImageChange={handleImageChange} />
        ) : (
          <ImagePreview imagePreview={imagePreview} removeImage={removeImage} />
        )}
      </div>
    </div>
  );
};

export default ImageUpload;
