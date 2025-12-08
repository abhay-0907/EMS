import React from "react";

const LocationSection = ({ location, handleInputChange }) => {
  return (
    <div className="mb-8">
      <h2 className="text-lg font-medium text-gray-900 mb-4 pb-2 border-b border-gray-200">
        Location
      </h2>

      <div>
        <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1.5">
          Venue Address *
        </label>
        <input
          id="location"
          type="text"
          placeholder="Enter venue address"
          value={location}
          onChange={(e) => handleInputChange("location", e.target.value)}
          className="w-full px-4 py-2.5 border border-gray-700 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-sm"
          required
        />
      </div>
    </div>
  );
};

export default LocationSection;
