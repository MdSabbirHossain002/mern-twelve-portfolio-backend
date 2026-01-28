import {Schema, model} from "mongoose"

const commentSchema = new Schema({
  blogId: {
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Blog' 
  },
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    unique: true,
    required: true,
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Invalid email format']
  },
  comment:{
    type: String,
    required: true,
    minlength: 2,
    maxlength: 500
  }
},{
  timestamps:true,
  versionKey: false
}, {timestamps: true, versionKey: false});

const Comment = model("Comment", commentSchema);

export default Comment;