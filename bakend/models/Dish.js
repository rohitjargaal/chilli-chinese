import mongoose from "mongoose";

const DishSchema = new mongoose.Schema({
    name: {
        type: String
    },
    image:{
        type:String
    },
    description:{
        type:String
    },
    Price: {
        half: {
            type: Number
        },
        full: {
            type: Number
        }
    },
    isAvailable:{
        type:Boolean,
        default:true
    },
    isVegetarian:{
        type:String,
        enum:["Vegetarian","nonVegetarian"]
    },
    category:{ 
        type:String,
        enum:["","Momos","Roll","Rice","Snack","Soup","Chaap","Noodle"]
    }
})

export const Dish = mongoose.model("Dish",DishSchema);