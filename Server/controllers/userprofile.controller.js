import User from "../models/user.model.js";
import Event from "../models/event.model.js";
import Booking from "../models/booking.js";

// export const getUserProfile = async (req, res) => {
//   try {
//     const userId = req.user.id;

//     const user = await User.findById(userId).select("-password"); // exclude password

//     // Events created by user
//     const createdEvents = await Event.find({ createdBy: userId }).sort({ createdAt: -1 });

//     // Events joined/booked by user
//     const joinedBookings = await Booking.find({ user: userId }).populate("event");
//     const joinedEvents = joinedBookings.map(b => b.event);

//     res.status(200).json({
//       user,
//       createdEvents,
//       joinedEvents
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching profile", error });
//   }
// };
export const getUserProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId).select("-password"); // exclude password

    // Events created by user
    const createdEvents = await Event.find({ createdBy: userId }).sort({ createdAt: -1 });

    // Events joined by user - Query events where userId is in participants array
    const joinedEvents = await Event.find({ participants: userId }).sort({ createdAt: -1 });

    res.status(200).json({
      user,
      createdEvents,
      joinedEvents
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching profile", error });
  }
};
