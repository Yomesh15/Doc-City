import mongoose from "mongoose";

const UserSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    pin: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["Doctor", "Patient", "Admin"],
        required: true,
        default: "Patient"
    }
})


const User = mongoose.model("User", UserSchema)
export default User;