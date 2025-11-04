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
  const imageUrl = image 
  ? `http://localhost:5000${image}` 
  : null;
  return (
    <div className="max-w-sm rounded-2xl overflow-hidden shadow-lg bg-transparent border border-gray-500 font-[poppinsRegular]">
      {/* Event Image */}
      <div className="relative">
        <img
          className="w-full h-48 object-cover"
          src={imageUrl}
          alt={title || "Event"}
        />
        <span className="absolute top-3 left-3 bg-white/70 text-gray-600 text-xs font-semibold px-3 py-1 rounded-full">
          {category || "General"}
        </span>
      </div>

      {/* Card Content */}
      <div className="p-5">
        <h2 className="text-xl font-black mb-1">
          {title || "Untitled Event"}
        </h2>
        <p className="font-gray-600 text-sm mb-4">
          {description || "No description available"}
        </p>

        {/* Details Section */}
        <div className="space-y-2 text-gray-700 text-sm mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 " />
            <span>{new Date(date).toLocaleDateString("en-US", {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 " />
            <span>{location || "Online / TBD"}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 " />
            <span>{seatsAvailable || 0} seats available</span>
          </div>
        </div>

        {/* Price and Button */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-blue-800">
            ${price || 0}
          </span>
          {user ? (
            <button
              onClick={handleViewDetails}
              className="bg-blue-700 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-6x00 transition"
            >
              View Details
            </button>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="px-4 py-2 rounded-lg font-medium cursor-not-allowed"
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
