import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  time: {
    type: String, // you can merge date and time if you prefer
    required: true
  },
  location: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ["Conference", "Workshop", "Meetup", "Webinar", "Festival", "Other"],
    default: "Other"
  },
  image: {
    type: String, // URL to the event image
    default: ""
  },
  organizer: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    default: 0 // 0 means free
  },
  seatsAvailable: {
    type: Number,
    min: [0, 'Seats available cannot be negative'],
    validate: {
      validator: function(value) {
        return value >= 0;
      },
      message: 'No seats available'
    }
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", 
    required: true
  },
  participants: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  ] 
}, { timestamps: true }); 

const Event =  mongoose.model("Event", eventSchema);
export default Event