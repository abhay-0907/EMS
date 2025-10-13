import { createContext, useState, useEffect } from "react";
import API from "../api/axios";

export const EventContext = createContext();

export const EventProvider = ({ children }) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);


  
  // Fetch all events once
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await API.get("/event/all");
        setEvents(res.data);
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  return (
    <EventContext.Provider value={{ events, loading }}>
      {children}
    </EventContext.Provider>
  );
};
