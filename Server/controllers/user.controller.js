import User from "../models/user.model.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import 'dotenv/config'
import { sendEmail } from "../lib/email.js";
import crypto from 'crypto'
export const register = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const user = await User.findOne({ email });

        if (user) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            username, email, password: hashedPassword,
        });

        // Convert Mongoose doc to plain JS object
        const userObj = newUser.toObject();
        delete userObj.password;

        res.status(201).json({ user: userObj });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal Server Error" });
    }


}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const existingUser = await User.findOne({ email }).select("+password")

        if (!existingUser) {
            return res.status(400).json({ message: "User does not exist" });
        }

        const isMatch = await bcrypt.compare(password, existingUser.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid Password" });
        }
        const payload = {
            id: existingUser._id,
            email: existingUser.email,
            user:existingUser.username,
        }

        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });
        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                _id: existingUser._id,
                email: existingUser.email,
            },
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}


export const forgotPassword = async (req,res) => {
    try {
        const {email} = req.body;
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        
        const token = crypto.randomBytes(32).toString("hex");

        user.resetPasswordToken = token;
        user.resetPasswordExpires = Date.now() + 10 * 60 * 1000; // 10 min
        await user.save();

        const resetPasswordLink = `${process.env.CLIENT_URL}/reset-password/?token=${token}`;

        const emailBody = `
        <p>Click the link below to reset your password:</p>
        <a href="${resetPasswordLink}">${resetPasswordLink}</a>
        `;
        const emailSubject = "Password Reset Request";
        const isEmailSent = await sendEmail(email, emailSubject, emailBody);

        if(!isEmailSent){
            return res.status(500).json({ message: "Failed to send password reset email" });
        }
            
        res.status(200).json({ message: "Password reset email sent" });
    } 
    
    catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
  

}

export const resetPassword = async (req, res) => {
    const { token } = req.params;
    const { password } = req.body;

    const user = await User.findOne({ resetPasswordToken: token, resetPasswordExpires: { $gt: Date.now() } });

    if(!user){
        return res.status(400).json({ message: "Invalid or expired token" })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    user.password = hashedPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;

    await user.save();

    res.status(200).json({ message: "Password reset successful" });
}