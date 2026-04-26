import express from "express"
import dotenv from "dotenv"
import cors from "cors"
dotenv.config()

import connectDB from "./Config/connectDB.js"
import UserRoute from "./Routes/user.route.js"
import ContactRoute from "./Routes/contact.route.js"
import DoctorRoute from "./Routes/doctors.route.js"
import AppointmentRoute from "./Routes/appointment.route.js"


const app = express()

// use
app.use(express.json())
app.use(cors())

connectDB()

// routes
app.use("/api/user", UserRoute)
app.use("/api/user", ContactRoute)

app.use("/api/doctor", DoctorRoute)

app.use("/api/appointments", AppointmentRoute)


const PORT = process.env.PORT || 2005

app.listen(PORT, () => {
    console.log(`Server is runnnning at http://localhost:${PORT}`)
})