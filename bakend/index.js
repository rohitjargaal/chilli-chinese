import express, { json } from "express";
import dotenv from "dotenv"
dotenv.config()
import cors from "cors"
import mongoose from "mongoose";
import cookieParser from "cookie-parser";

import { Admin } from "./models/Admin.js";
import admin from "./routes/AdminRoute.js"

const app = express();

app.use(cookieParser())
app.use(express.json());
app.use(cors({
    origin: ['http://localhost:5173',"http://localhost:5174"],
    credentials: true
}));


app.use("/admin",admin)


// register admin
app.post("/admin/register", async (req, res) => {
    const { username, email, password } = req.body;
    const checkadmin = await Admin.findOne({ email })
    if (checkadmin) {
        res.status(400).json({ message: false, message: "User Already exists" })
    } else {
        const admin = new Admin({
            username: username,
            email: email,
            password: password
        })
        await admin.save();
        res.status(201).json({success:true,message:"User Register Successfully"})
    }
})



app.listen(process.env.PORT, () => {
    console.log(`server is listening you at port ${process.env.PORT}`)
    mongoose.connect(process.env.MONGODB_URL).then(() => {
        console.log("mongodb connect successful");
    }).catch((err) => {
        console.log(err)
    })
})