import React from "react";

const OrganizerPricing = ({ formData, handleInputChange }) => {
  return (
    <div className="mb-8">
      <h2 className="text-lg font-medium text-gray-900 mb-4 pb-2 border-b border-gray-200">
        Organizer & Pricing
      </h2>

      <div className="space-y-5">
        {/* Organizer */}
        <div>
          <label htmlFor="organizer" className="block text-sm font-medium text-gray-700 mb-1.5">
            Organizer Name
          </label>
          <input
            id="organizer"
            type="text"
            placeholder="Enter organizer name"
            value={formData.organizer}
            onChange={(e) => handleInputChange("organizer", e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-700 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Price */}
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1.5">
              Ticket Price (₹)
            </label>
            <input
              id="price"
              type="number"
              placeholder="0"
              value={formData.price}
              onChange={(e) => handleInputChange("price", e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-700 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-sm"
              min="0"
            />
          </div>

          {/* Seats Available */}
          <div>
            <label htmlFor="seats" className="block text-sm font-medium text-gray-700 mb-1.5">
              Available Seats
            </label>
            <input
              id="seats"
              type="number"
              placeholder="0"
              value={formData.seatsAvailable}
              onChange={(e) => handleInputChange("seatsAvailable", e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-700 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-sm"
              min="0"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizerPricing;
