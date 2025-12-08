import React from "react";
import { Link } from "react-router-dom";
import EventsGrid from "./EventsGrid";

const FeaturedEventsSection = ({ events, loading }) => {
  return (
    <section className="py-20 font-[poppinsRegular]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-4">
          <div>
            <h2 className="text-4xl font-bold mb-4">Featured Events</h2>
            <p className="text-xl text-gray-600">
              Discover upcoming events happening near you
            </p>
          </div>
          <Link to="/events" className="hidden md:block">
            <button className="px-6 py-2.5 bg-blue-700 text-white font-medium rounded-md hover:bg-blue-800 transition-colors">
              View All Events
            </button>
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading events...</p>
          </div>
        ) : (
          <>
            <EventsGrid events={events.slice(0, 3)} />

            <div className="text-center mt-8 md:hidden">
              <Link to="/events">
                <button className="px-6 py-2.5 bg-blue-700 text-white font-medium rounded-md hover:bg-blue-800 transition-colors">
                  View All Events
                </button>
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default FeaturedEventsSection;
