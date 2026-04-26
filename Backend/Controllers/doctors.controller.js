import Doctor from "../Models/doctors.model.js";

export const AddDoctor = async (req, res) => {
  try {
    const {
      name,
      specialty,
      city,
      rating,
      experience,
      about,
      fees,
      availability,
      clinic,
      education,
      previousHospitals,
      languages,
      image
    } = req.body;


    if (!name || !specialty || !city || !rating || !experience || !about || !fees || !clinic || !image || !education || !languages) {
      return res.status(400).json({
        message: "Please fill all required fields",
        success: false,
      });
    }

    const doctor = await Doctor.create({
      name,
      specialty,
      city,
      rating,
      experience,
      about,
      fees,
      availability,
      clinic,
      education,
      previousHospitals,
      languages,
      image
    });

    return res.status(201).json({
      message: "Doctor added successfully",
      success: true,
      data: doctor,
    });

  } catch (error) {
    return res.status(500).json({
      message: "Failed to add doctor",
      success: false,
      error: error.message,
    });
  }
};





export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find();

    return res.status(200).json({
      success: true,
      count: doctors.length,
      data: doctors,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch doctors",
      error: error.message,
    });
  }
};






export const getDoctorById = async (req, res) => {
  try {
    const { id } = req.params;

    const doctor = await Doctor.findById(id);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: doctor,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error fetching doctor",
      error: error.message,
    });
  }
};