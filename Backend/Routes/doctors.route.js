import express from "express";
import {
  AddDoctor,
  getAllDoctors,
  getDoctorById,
} from "../Controllers/doctors.controller.js";

const doctor_router = express.Router();

doctor_router.post("/adddoctor", AddDoctor);

doctor_router.get("/alldoctors", getAllDoctors);

doctor_router.get("/doctor/:id", getDoctorById);



export default doctor_router;