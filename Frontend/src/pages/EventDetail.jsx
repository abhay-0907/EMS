import { useParams, Link, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";

import Footer from "../components/Footer"; 
import { Calendar, MapPin, Users, Clock } from "lucide-react";
import { AuthContext } from "../contexts/AuthContext";
import API from "../api/axios";
import Navbar from "../components/Navbar/Index";


const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [event, setEvent] = useState(null); // fixed variable name
  const [joining, setJoining] = useState(false); // to track joining status
  const timestamp = Date.now();
  const date = new Date(timestamp);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await API.get(`/event/${id}`);
        // Ensure attendees is always an array
        console.log(res.data);
        setEvent({
          ...res.data,
          
        });
      } catch (err) {
        console.error("Error fetching event:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id]);
  console.log("Event",event)


  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-600 text-lg">Loading event...</p>
      </div>
    );
  }


  if (!event) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-32 text-center">
          <h1 className="text-4xl font-bold mb-4">Event Not Found</h1>
          <p className="text-muted-foreground mb-8">
            The event you're looking for doesn't exist.
          </p>
          <Link
            to="/events"
            className="inline-block px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition"
          >
            Browse All Events
          </Link>
        </div>
        <Footer />
      </div>
    );
  }


  // ✅ Handle Join Event
  const handleJoinEvent = async () => {

    setJoining(true);
    try {
      const res = await API.post(`/event/join/${event._id}`, {}, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      alert(res.data.message);
      // update local attendee count
      setEvent((prev) => ({ ...prev, attendees: [...prev.attendees, user._id] }));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to join event");
    } finally {
      setJoining(false);
    }
  };

  const isEventPassed = (eventDate) => {
    const event = new Date(eventDate);
    const today = new Date();
    // Reset time to compare only dates
    event.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    return event < today;
  };
  return (
    <div className="min-h-screen font-[poppinsRegular]">
      <Navbar />

      <div className="pb-20">
        {/* Hero Image */}
        <div className="relative h-96 mb-12">
          {/* <img src={event.image} alt={event.title} className="w-full h-full object-cover" /> */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0">
            <div className="container mx-auto px-4 pb-8">
              <h1 className="text-6xl font-black mb-4">{event.title}</h1>
              <p className="text-xl text-muted-foreground max-w-3xl">{event.description}</p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <section>
                <h2 className="text-3xl font-bold mb-4">About This Event</h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {event.fullDescription}
                </p>
              </section>

              <section>
                <h2 className="text-3xl font-bold mb-4">Event Details</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <Calendar className="w-6 h-6 text-primary mt-1" />
                    <div>
                      <p className="font-semibold">Date</p>
                      <p className="text-muted-foreground">
                        {new Date(event.date).toLocaleDateString("en-US", {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Clock className="w-6 h-6 text-primary mt-1" />
                    <div>
                      <p className="font-semibold">Time</p>
                      <p className="text-muted-foreground">{event.time}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-primary mt-1" />
                    <div>
                      <p className="font-semibold">Location</p>
                      <p className="text-muted-foreground">{event.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Users className="w-6 h-6 text-primary mt-1" />
                    <div>
                      <p className="font-semibold">Expected Attendees</p>
                      <p className="text-muted-foreground">{event.seatsAvailable} people</p>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Sidebar - Join Event Card */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-card border border-border rounded-xl p-6 shadow-card">
                <div className="space-y-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Price</p>
                    <p className="text-4xl font-bold text-primary">
                      {event.price === 0 ? "Free" : `$${event.price}`}
                    </p>
                  </div>

                  <button
                    onClick={handleJoinEvent}
                    disabled={
                      joining ||
                      event.attendees?.includes(user?._id) ||
                      isEventPassed(event.date)
                    }
                    className={`w-full py-3 rounded-lg font-semibold ${event.participants?.includes(user?._id) || isEventPassed(event.date)
                        ? "bg-red-800/90 text-white cursor-not-allowed"
                        : "bg-blue-700 text-white font-black hover:bg-blue-600"
                      }`}
                  >
                    {event.participants?.includes(user?._id)
                      ? "Registered"
                      : isEventPassed(event.date)
                        ? "Event Ended"
                        : joining
                          ? "Joining..."
                          : "Register"}
                  </button>

                  <div className="pt-6 border-t border-border space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Organized by</span>
                      <span className="font-semibold">{event.organizer}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Category</span>
                      <span className="font-semibold">{event.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Registered</span>
                      <span className="font-semibold">{event.participants?.length || 0} people</span>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground text-center pt-6 border-t">
                    By joining, you agree to our terms and conditions
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};


export default EventDetail;
