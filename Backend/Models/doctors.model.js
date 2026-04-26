import mongoose from "mongoose";

const DoctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    specialty: {  
      type: String,
      required: true,
    },

    city: {
      type: String,
      required: true,
    },

    rating: {
      type: Number,
      required: true,
      min: 0,
      max: 5,
    },

    experience: {
      type: String,
      required: true,
    },

    about: {
      type: String,
      required: true,
    },

    fees: {
      type: Number,
      required: true,
    },

    availability: {
      days: {
        type: [String], 
        required: true,
      },
      timing: {
        type: String,
        required: true,
      },
    },

    clinic: {
      name: {
        type: String,
        required: true,
      },
      address: {
        type: String,
        required: true,
      },
    },

    education: {
      type: [String],
      required: true,
    },

    previousHospitals: {
      type: [String],
      default: [],
    },

    languages: {
      type: [String],
      default: [],
    },

    image: {
      type: String,
      default: "https://th.bing.com/th/id/OIP.7czAsFCTiqvehR1B85fLbQHaHa?w=199&h=199&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    },
  },
  { timestamps: true } // ✅ adds createdAt & updatedAt
);

const Doctor = mongoose.model("Doctors", DoctorSchema)
export default Doctor