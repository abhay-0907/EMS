import Event from "../models/event.model.js";
export const createEvent = async (req, res) => {
  try {
    const { title, description, date, time, location, category, organizer, price, seatsAvailable } = req.body;
    
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;


    const newEvent = await Event.create({
      title,
      description,
      date,
      time,
      location,
      category,
      image: imageUrl,
      organizer,
      price,
      seatsAvailable,
      createdBy: req.user._id, // logged-in user
      participants: []        // initialize participants array
    });

    res.status(201).json({ message: "Event created successfully", event: newEvent });
  } catch (error) {
    res.status(500).json({ message: "Error creating event", error });
  }
};

// ✅ Get All Events
export const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ message: "Error fetching events", error });
  }
};

// ✅ Get Event By ID
export const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.status(200).json(event);
  } catch (error) {
    res.status(500).json({ message: "Error fetching event", error });
  }
};

// ✅ Update Event (only creator can update)
export const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    if (event.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: "You can only update your own events" });
    }

    Object.assign(event, req.body); // update fields
    await event.save();

    res.status(200).json({ message: "Event updated successfully", event });
  } catch (error) {
    res.status(500).json({ message: "Error updating event", error });
  }
};

// ✅ Delete Event (only creator can delete)
export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    if (event.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: "You can only delete your own events" });
    }

    await event.deleteOne();
    res.status(200).json({ message: "Event deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting event", error });
  }
};

// ✅ Join Event (any logged-in user)
export const joinEvent = async (req, res) => {
  try {
    const event = await Event.findOneAndUpdate(
      {
        _id: req.params.id,
        seatsAvailable: { $gt: 0 }, // Check seats are available
        participants: { $ne: req.user.id } // Prevent duplicate joining
      },
      {
        $push: { participants: req.user.id },
        $inc: { seatsAvailable: -1 } // Decrease seats by 1
      },
      { new: true } // Return updated document
    );

    if (!event) {
      return res.status(400).json({ 
        message: "No seats available or you have already joined this event" 
      });
    }

    res.status(200).json({ message: "Joined event successfully", event });
  } catch (error) {
    res.status(500).json({ message: "Error joining event", error });
  }
};



