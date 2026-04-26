
import express from "express";
import { createAppointment, getDoctorAppointments, getPatientAppointments, updateAppointmentStatus } from "../Controllers/appointment.controller.js";


const appointment_router = express.Router();

appointment_router.post("/book", createAppointment);
appointment_router.get("/doctor/:doctorId", getDoctorAppointments);
appointment_router.put("/update/:id", updateAppointmentStatus);
appointment_router.get("/patient/:patientId", getPatientAppointments);

export default appointment_router;