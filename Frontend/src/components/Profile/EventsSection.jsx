import React from "react";
import EventsGrid from "./EventsGrid";
import EmptyState from "./EmptyState";

const EventsSection = ({ title, events, emptyMessage }) => {
  return (
    <section className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
      <h2 className="text-2xl font-semibold mb-6 text-gray-900 border-b pb-3">
        {title}
        <span className="ml-2 text-sm font-normal text-gray-500">
          ({events.length})
        </span>
      </h2>

      {events.length === 0 ? (
        <EmptyState message={emptyMessage} />
      ) : (
        <EventsGrid events={events} />
      )}
    </section>
  );
};

export default EventsSection;
