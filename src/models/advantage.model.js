import {Schema, model} from "mongoose"

const advantageSchema = new Schema({
    title: String,
    category: String,
    percent: {
        type: Number,
        min: 0,
        max: 100
    },
    time:{
        type: Number,
        default: Date.now
    }
},  {timestamps: true, versionKey: false});

const Advantage = model("Advantage", advantageSchema);
export default Advantage;