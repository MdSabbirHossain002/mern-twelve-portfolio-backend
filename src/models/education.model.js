import {Schema, model} from "mongoose"

const educationSchema = new Schema({
    title:{
        type: String,
        required: true,
        minlength: 2,
    },
    institute:{
        type: String,
        required: true
    },
    description: String,
    time: Number
});

const Education = model("Education", educationSchema);
export default Education;