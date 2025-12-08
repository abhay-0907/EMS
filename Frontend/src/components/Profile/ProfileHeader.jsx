import React from "react";
import { User } from "lucide-react";

const ProfileHeader = ({ username }) => {
  return (
    <div className="mb-8 bg-white rounded-lg shadow-sm p-6 border border-gray-200">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-blue-700 text-white flex items-center justify-center text-2xl font-bold">
          {username ? username[0].toUpperCase() : <User className="w-8 h-8" />}
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{username}'s Profile</h1>
          <p className="text-gray-600 mt-1">Manage your events and registrations</p>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
