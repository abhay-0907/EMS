import React from "react";
import EventCard from "../../components/EventCard";

const EventsGrid = ({ events }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {events.map((event) => (
        <EventCard
          key={event._id}
          id={event._id}
          title={event.title}
          description={event.description}
          date={event.date}
          location={event.location}
          seatsAvailable={event.seatsAvailable}
          price={event.price}
          image={event.image}
          category={event.category}
        />
      ))}
    </div>
  );
};

export default EventsGrid;
