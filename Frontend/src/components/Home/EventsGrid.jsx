import React from "react";
import { motion } from "framer-motion";
import EventCard from "../../components/EventCard";

const EventsGrid = ({ events }) => {
  if (events.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 text-lg">No events available at the moment.</p>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="flex flex-col md:grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-center md:items-stretch"
    >
      {events.map((event) => (
        <motion.div key={event._id} variants={itemVariants}>
          <EventCard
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
        </motion.div>
      ))}
    </motion.div>
  );
};

export default EventsGrid;
