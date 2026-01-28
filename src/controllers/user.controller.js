import User from '../models/user.model.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import authConfig from '../configs/auth.config.js';

const register = async (req, res)=>{
    try{
        const {email, password} = req.body;
    
        const user = await User.create({email, password});
        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: user
        })
    }catch(error){
        res.status(500).json({
            success: false,
            message: `Something went wrong: ${error.message}`,
            data: null
        })
    }
}

const login = async (req, res)=>{
    const {email, password} = req.body;
    try{
        const user = await User.findOne({email});
        if(!user){
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }
        const isMatched = await bcrypt.compare(password, user.password);
        if(!isMatched){
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            })
        }else{
            const token = authConfig.encodeToken(user?.email, user?._id?.toString());
            
            res.cookie("user-token", token);
            
            res.status(200).json({
                success: true,
                message: "Login successful",
                user: {
                    id: user._id,
                    email: user.email 
                },
                token: token
            });
        }
        
    }catch(error){
        res.status(500).json({
            success: false,
            message: "Something went wrong",
            error: error.message.toString()
        })
    }
}

const userControllers = {register, login};
export default userControllers;