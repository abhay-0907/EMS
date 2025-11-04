import 'dotenv/config'
import express from "express"
import connectDB  from './db/connection.js';
import userRoute from './routes/user.route.js'
import eventRoute from './routes/event.route.js'
import profileRoute from "./routes/profile.route.js";



import cors from 'cors';
const PORT = process.env.PORT || 5000

const app  = express();
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(cors(
    {
        // origin: "*", // your React app URL 
        origin: "http://localhost:5173",
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true,
    }
))

app.use('/user',userRoute)
app.use("/event", eventRoute);
app.use("/uploads", express.static("uploads"));
app.use("/profile", profileRoute);

const start = async() => {
    try {
        connectDB()
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`)
        })
    } catch (error) {
        console.log(error)
    }
}
start();

