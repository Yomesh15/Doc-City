import User from "../Models/user.model.js"
import bcrypt from "bcrypt"


// regisert user 
export const RegisterUser = async (req, res) => {
    try {
        const { name, email, password, pin, role } = req.body

        if (!name || !email || !password || !pin || !role) {
            return res.status(400).json({ message: "All fields are required", success: false })
        }

        const existing = await User.findOne({ email })

        if (existing) {
            return res.status(400).json({ message: "Email Already Exists", success: false })
        }

        const hashpassword = await bcrypt.hash(password, 15)

        const hashPin = await bcrypt.hash(pin, 10)

        const newUser = await User.create({
            name,
            email,
            password: hashpassword,
            pin: hashPin,
            role
        })

        return res.status(200).json({ message: "Registered Successfully", success: true, user: newUser })
    } catch (error) {
        console.log(error);
        return res.status(400).json({ message: "Failed to Register", success: false })
    }
}


// login user
export const LoginUser = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        if (!email || !password || !role) {
            return res.status(400).json({
                message: "All fields are required",
                success: false
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "Invalid email",
                success: false
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid email or password",
                success: false
            });
        }

        if (user.role !== role) {
            return res.status(400).json({
                message: `You are registered as ${user.role}, not ${role}`,
                success: false
            });
        }

        return res.status(200).json({
            message: `Welcome Back ${user.name}`,
            success: true,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        return res.status(400).json({
            message: "Failed to Login",
            success: false
        });
    }
};




export const getMe = async (req, res) => {
  try {
    const { id } = req.params; 

    const user = await User.findById(id).select("name email role");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      success: true,
      user
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};