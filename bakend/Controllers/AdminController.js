import bcrypt from "bcryptjs";
import { Admin } from "../models/Admin.js";
import { Dish } from "../models/Dish.js";
import jwt from "jsonwebtoken"

//login route
export const login = async (req, res) => {
    const { email, password } = req.body;
    console.log(email, password)
    try {
        const admin = await Admin.findOne({ email })
        if (!admin) {
            res.status(300).json({ message: "User Doesn't exists" })
        } else {
            const checkpassword = await bcrypt.compare(password, admin.password)
            if (!checkpassword) {
                res.status(402).json({ message: "Password Didn't match" })
            } else {
                const token = jwt.sign({adminid: admin._id},process.env.JWT_SECRET,{expiresIn:'2h'})
                res.cookie("token",token);
                res.status(201).json({ success: true, message: "Login Successfully" })
            }
        }
    } catch (error) {

    }
}

//create dish
export const CreateDish = async (req, res) => {
    const formdata = req.body;
    console.log(req);
    try {
        const dish = new Dish({
            name: formdata.name,
            description: formdata.description,
            Price: {
                half: formdata.half,
                full: formdata.full,
            },
            image: req.file.path,
            isVegetarian: formdata.isVegetarian,
            category: formdata.category,
        })
        const savedish = await dish.save();
        if (savedish) {
            res.status(201).json({ success: true, message: "Create Dish Successfully" })
        }
    } catch (error) {
        console.log(error)
    }
}


//all dish
export const AllDish = async (req, res) => {
    const dishes = await Dish.find({});
    res.status(201).json({ dishes });
}


//dish detail
export const DishDetail = async (req, res) => {
    const { id } = req.params;
    console.log(id)
    const dish = await Dish.findOne({ _id: id });
    res.status(201).json({ dish });
}

//update dish
export const UpdateDish = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, category, isVegetarian, half, full } = req.body;
        const updateData = {
            name,
            description,
            category,
            isVegetarian,
            Price: {
                half: half,
                full: full
            }
        };
        if (req.file) {
            updateData.image = req.file.path;
        }
        const updateDish = await Dish.findByIdAndUpdate(id, updateData, { new: true })
        console.log(req)
        if (!updateDish) {
            return res.status(404).json({ success: false, message: "Dish not found" });
        }
        res.status(201).json({ success: true, message: "Update Successfully" })
    } catch (error) {
        res.status(500).json({ success: false, message: 'server error' })
    }
}


//delete dish
export const DeleteDish = async (req, res) => {
    const { id } = req.params;
    const dish = await Dish.findByIdAndDelete({ _id: id });
    res.status(201).json({ success: true, message: "Dish Delete successfully" });
}