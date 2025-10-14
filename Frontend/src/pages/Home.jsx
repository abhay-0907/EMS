import { Link,  } from "react-router-dom";
import { Calendar, Users, Sparkles, TrendingUp } from "lucide-react";
import heroImage from '../assets/hero-events.jpg'
import corporateImage from "../assets/event-corporate.jpg";
import musicImage from "../assets/event-music.jpg";
import techImage from "../assets/event-tech.jpg";
import EventCard from "../components/EventCard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import API from "../api/axios";
import { useContext, useEffect, useState } from "react";
import { EventContext } from "../contexts/EventContext";

const Home = () => {

  const { events, loading } = useContext(EventContext);
  

  // const [events, setEvents] = useState([]);
  // console.log(events);
  // useEffect(() => {
  //   fetchEvents();
  // }, []);

  // const fetchEvents = async () => {
  //   try {
  //     const res = await API.get("http://localhost:5000/event/all");
  //     console.log(res);
  //     setEvents(res.data);
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };

  // // Mock featured events
  // const featuredEvents = [
  //   {
  //     id: "1",
  //     title: "Tech Innovation Summit 2025",
  //     description: "Join industry leaders for the biggest tech conference of the year. Network, learn, and innovate.",
  //     date: "2025-03-15",
  //     location: "San Francisco, CA",
  //     category: "Technology",
  //     attendees: 500,
  //     price: 299,
  //     image: techImage,
  //   },
  //   {
  //     id: "2",
  //     title: "Summer Music Festival",
  //     description: "Experience an unforgettable night with top artists and amazing performances.",
  //     date: "2025-06-20",
  //     location: "Los Angeles, CA",
  //     category: "Music",
  //     attendees: 2000,
  //     price: 89,
  //     image: musicImage,
  //   },
  //   {
  //     id: "3",
  //     title: "Business Leadership Conference",
  //     description: "Learn from successful CEOs and entrepreneurs about scaling your business.",
  //     date: "2025-04-10",
  //     location: "New York, NY",
  //     category: "Business",
  //     attendees: 350,
  //     price: 199,
  //     image: corporateImage,
  //   },
  // ];

  const features = [
    {
      icon: Calendar,
      title: "Easy Event Management",
      description: "Create and manage events effortlessly with our intuitive platform",
    },
    {
      icon: Users,
      title: "Seamless Registration",
      description: "Simple booking process for attendees with instant confirmation",
    },
    {
      icon: Sparkles,
      title: "Professional Tools",
      description: "Access powerful features to make your events truly memorable",
    },
    {
      icon: TrendingUp,
      title: "Analytics & Insights",
      description: "Track performance and understand your audience better",
    },
  ];

  return (
    <div className="min-h-screen">
      <div className="">
        <Navbar />
      </div>
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden font-[poppinsRegular] pt-16">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          {/* <img 
            src={heroImage} 
            alt="Events" 
            className="w-full h-full object-cover opacity-40"
          /> */}
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-4 relative z-10 ">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Create <span className="">Unforgettable</span> Events
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              Professional event management platform for creating, managing, and experiencing amazing events.
            </p>
            <div className="flex justify-center sm:justify-start sm:flex-row gap-4">
              <button className=" text-white py-2 px-4 text-md font-black rounded-md bg-blue-700">
                <Link to="/events">Browse Events</Link>
              </button>
              <button className="px-4 py-2 text-md font-black rounded-md hover:bg-blue-700 hover:text-white">
                <Link to="/createevent">Create Event</Link>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20  font-[poppinsRegular]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose EventFlow?</h2>
            <p className="text-xl ">
              Everything you need to create successful events
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 font-[poppinsRegular]">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-card p-6 rounded-xl border border-border hover:shadow-card transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-lg  flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events Section */}
      <section className="py-20  font-[poppinsRegular]">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-4">Featured Events</h2>
              <p className="text-xl ">
                Discover upcoming events happening near you
              </p>
            </div>
            <button className="hidden md:flex">
              <Link to="/events">View All Events</Link>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.slice(0,3).map((event) => (
              <EventCard
              key={event._id}              // ✅ use _id instead of id
              id={event._id}               // ✅ explicitly pass id prop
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

          <div className="text-center mt-8 md:hidden">
            <button className="hover:text-blue-700">
              <Link to="/events">View All Events</Link>
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="font-[poppinsRegular] py-20  relative overflow-hidden">
        <div className="absolute inset-0 ] " />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center ">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Create Your Next Event?
            </h2>
            <p className="text-xl mb-8 ">
              Join thousands of event organizers who trust EventFlow
            </p>
            <button >
              <Link to="/login">Get Started Free</Link>
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
