import React, { useContext } from "react";
import { Calendar, MapPin, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext"; // import context

const EventCard = ({
  id,
  title,
  description,
  date,
  location,
  seatsAvailable,
  price,
  image,
  category,
}) => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext); 
  // const handleViewDetails = () => {
  // navigate(`/events/${id}`, { state: { event } }); // pass entire event object
  // };
  const handleViewDetails = () => {
    navigate(`/events/${id}`); 
  };

  return (
    <div className="max-w-sm rounded-2xl overflow-hidden shadow-lg bg-white">
      {/* Event Image */}
      <div className="relative">
        <img
          className="w-full h-48 object-cover"
          src={image || "/event-image.jpg"}
          alt={title || "Event"}
        />
        <span className="absolute top-3 left-3 bg-purple-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
          {category || "General"}
        </span>
      </div>

      {/* Card Content */}
      <div className="p-5">
        <h2 className="text-xl font-semibold text-gray-900 mb-1">
          {title || "Untitled Event"}
        </h2>
        <p className="text-gray-600 text-sm mb-4">
          {description || "No description available"}
        </p>

        {/* Details Section */}
        <div className="space-y-2 text-gray-700 text-sm mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-purple-600" />
            <span>{date || "TBD"}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-purple-600" />
            <span>{location || "Online / TBD"}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-purple-600" />
            <span>{seatsAvailable || 0} seats available</span>
          </div>
        </div>

        {/* Price and Button */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-purple-700">
            ${price || 0}
          </span>
          {user ? (
            <button
              onClick={handleViewDetails}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition"
            >
              View Details
            </button>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="bg-gray-400 text-white px-4 py-2 rounded-lg font-medium cursor-not-allowed"
            >
              Login to View
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventCard;
