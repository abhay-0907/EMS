import React from "react";
import { Calendar, Plus } from "lucide-react";
import { Link } from "react-router-dom";

const EmptyState = ({ message }) => {
  const isCreatedEvents = message.includes("created");

  return (
    <div className="text-center py-12">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
        <Calendar className="w-8 h-8 text-gray-400" />
      </div>
      <p className="text-gray-600 text-lg mb-4">{message}</p>
      {isCreatedEvents && (
        <Link to="/createevent">
          <button className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-700 text-white font-medium rounded-md hover:bg-blue-800 transition-colors">
            <Plus className="w-5 h-5" />
            Create Your First Event
          </button>
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
