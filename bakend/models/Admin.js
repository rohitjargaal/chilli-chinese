import mongoose from "mongoose";
import bcrypt from "bcryptjs"

const AdminSchema = new mongoose.Schema({
    username: {
        type: String
    },
    email:{
        type:String
    },
    password:{
        type:String
    }
})

AdminSchema.pre('save', async function(next){
    if(this.isModified("password")){
        this.password = await bcrypt.hash(this.password, 12) 
    }
    next()
})

export const Admin = mongoose.model("Admin",AdminSchema);