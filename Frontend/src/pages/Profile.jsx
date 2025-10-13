import React, { useEffect, useState, useContext } from "react";
import EventCard from "../components/EventCard.jsx";
import API from "../api/axios.js";
import { AuthContext } from "../contexts/AuthContext.jsx";
import { EventContext } from "../contexts/EventContext.jsx";


const Profile = () => {
  const { user } = useContext(AuthContext);
  
  
  
  const [profileData, setProfileData] = useState(null)
  console.log("Profile Data-  ",profileData);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;
      try {
        const res = await API.get("/profile", {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        setProfileData(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchProfile();
  }, [user]);

  if (!profileData) return <p>Loading...</p>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">{profileData.user.username}'s Profile</h1>
      
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">Created Events</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profileData.createdEvents.length === 0 
            ? "You haven't created any events yet."
            : profileData.createdEvents.map(event => (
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
              ))
          }
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2">Joined Events</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profileData.joinedEvents.length === 0 
            ? "You haven't joined any events yet."
            : profileData.joinedEvents.map(event => (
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
              ))
          }
        </div>
      </section>
    </div>
  );
};

export default Profile;
