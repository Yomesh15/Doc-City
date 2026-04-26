import Contact from "../Models/contact.model.js"

export const ContactUs = async (req , res) =>{
    try {
        const {name, email, message} = req.body
        if(!name || !email || !message){
            return res.status(400).json({message:"All fields are required" , success:false})
        }
        const newcontact = await Contact.create({name, email, message})
        return res.status(200).json({message:"Message sent Successfully", success:true})
    } catch (error) {
        return res.status(400).json({message:"Failed to Message", success:false})
    }
}