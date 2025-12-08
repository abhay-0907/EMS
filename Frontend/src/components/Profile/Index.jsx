import React from "react";
import { motion } from "framer-motion";
import useProfile from "../../hooks/useProfile";
import ProfileHeader from "./ProfileHeader";
import EventsSection from "./EventsSection";

const Index = () => {
  const { profileData, loading, error } = useProfile();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <p className="text-red-600 text-lg">{error}</p>
        </motion.div>
      </div>
    );
  }

  if (!profileData) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 font-[poppinsRegular]"
    >
      <div className="max-w-7xl mx-auto">
        <ProfileHeader username={profileData.user.username} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-12"
        >
          <EventsSection
            title="Created Events"
            events={profileData.createdEvents}
            emptyMessage="You haven't created any events yet."
          />

          <EventsSection
            title="Joined Events"
            events={profileData.joinedEvents}
            emptyMessage="You haven't joined any events yet."
          />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Index;
