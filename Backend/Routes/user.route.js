import express from "express"
import { getMe, LoginUser, RegisterUser } from "../Controllers/user.controller.js"
import { authMiddleware } from "../Middlewares/auth.js"

const user_router = express.Router()

user_router.post("/register", RegisterUser)
user_router.post("/login", LoginUser)
user_router.get("/me/:id", getMe);


export default user_router