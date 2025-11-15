import {User} from '../models/user.model.js'
import bcryptjs from 'bcryptjs'
import { generateTokenAndSetCookie } from '../utils/generateTokenAndSetCookie.js'
import { sendPasswordResetEmail, sendResetSuccessEmail, sendVerificationEmail, sendWelcomeEmail } from '../mailtrap/emails.js'
import crypto from  'crypto';
import { rmSync } from 'fs';

export const singup = async (req,res) =>{
    const {email,password,name} = req.body
    try {
        if(!email || !password || !name){
            throw new Error("All fields are Required")
        }
        const userAlreadyExists = await User.findOne({email});
        if(userAlreadyExists){
            return res.status(400).json({success:false, message: "User already exists"})
        }
    const hashedPassword = await bcryptjs.hash(password, 10);
    const verificationToken = Math.floor(100000 + Math.random() * 900000).toString();
    const user = new User({
        email,
        password: hashedPassword,
        name,
        verificationToken,
        verificationTokenExpiresAt: Date.now() + 24 * 60 * 60 * 1000
    })
    await user.save();

    // JWT

    generateTokenAndSetCookie(res, user._id)
    await sendVerificationEmail(user.email, verificationToken)
    res.status(201).json({
        success: true,
        message: "user Created successfully",
        user : {
            ...user._doc,
            password: undefined
        }
    })

    } catch (error) {
        res.status(400).json({success:false, message: error.message})
    }
}

export const verifyEmail = async (req, res) => {
    const { code } = req.body;

    if (!code) {
        return res.status(400).json({
            success: false,
            message: "Verification code is required",
        });
    }

    try {
        // Use a descriptive name for the variable to avoid conflicts
        const foundUser = await User.findOne({
            verificationToken: code,
            verificationTokenExpiresAt: { $gt: Date.now() },
        });

        if (!foundUser) {
            return res.status(400).json({
                success: false,
                message: "Invalid or expired verification code",
            });
        }

        // Update user fields
        foundUser.isVerified = true;
        foundUser.verificationToken = undefined;
        foundUser.verificationTokenExpiresAt = undefined;

        await foundUser.save();

        try {
            await sendWelcomeEmail(foundUser.email, foundUser.name);
        } catch (emailError) {
            console.error("Error sending welcome email:", emailError);
        }

        // Send response without sensitive data
        const { _id, name, email, isVerified } = foundUser;

        res.status(200).json({
            success: true,
            message: "Email verified successfully",
            user: { _id, name, email, isVerified },
        });
    } catch (error) {
        console.error("Verification Error:", error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

export const login = async (req, res) =>{
    const {email, password}   = req.body;
    try {
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({success: false, message: "Invalid Credentials"});

        }
        const isPasswordValid = await bcryptjs.compare(password, user.password)
       if(!isPasswordValid){
        return res.status(400).json({success: false, message: "Invalid Credentials"});
       }
       generateTokenAndSetCookie(res, user._id);

       user.lastLogin = new Date();
       await user.save();

       res.status(200).json({
        success: true,
        message: 'Logged in successfully',
        user:{
            ...user._doc,
            password: undefined
        }
       })
    } catch (error) {
        console.log(error, "login error")
        return res.status(400).json({success: false, message: error.message});
    }
}

export const logout = async (req, res) =>{
    res.clearCookie("token")
    res.status(200).json({success: true, message: "Logout sucssfully"})
}

export const forgotPassword = async (req, res) =>{
     const {email} = req.body;

     try {
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({sucess: false, message: "User not found"})
        }
        // Generate Reset Token
        const resetToken = crypto.randomBytes(20).toString("hex");
        const resetTokenExpiresAt = Date.now() + 1 * 60 * 60 * 1000;

        user.resetPasswordToken = resetToken;
        user.resetPasswordExpiresAt = resetTokenExpiresAt
        
        await user.save();

        //send email
        await sendPasswordResetEmail(user.email, `${process.env.CLIENT_URL}/reset-password/${resetToken}`)
        res.status(200).json({sucess: true, message: "Password reset link sent to yuor email"})
    } catch (error) {
        console.log("Error in  forgotPassword", error);
        res.status(400).json({success: false, mssage: error.message})
     }
}

export const resetPassword =  async (req, res) => {
    try {
        const {token} = req.params;
        const {password} = req.body;

        const user = await User.findOne ({
            resetPasswordToken: token,
            resetPasswordExpiresAt: {$gt: Date.now()},

        })
        if(!user){
            return res.status(400).json({success: false, message: 'Invalid or expired reset token' })
        }

        // update password
        const hashedPassword = await bcryptjs.hash(password, 10);
        user.password = hashedPassword;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpiresAt = undefined;
        await user.save();

        await sendResetSuccessEmail(user.email)

        res.status(200).json({sucess: true, message: "Password reset sucessful"})

    } catch (error) {
        console.log("Error in resetPassword", error);
        return res.status(400).json({success: false, message: error.message })

    }
}

export const checkAuth = async (req, res) =>{
    try {
        const user = await User.findById(req.userId).select("-password")
        if(!user){
            return res.status(400).json({sucess:  false, message: "Iser not found"})
            }
            res.status(200).json({sucess: true, user})
    } catch (error) {
        console.log('Error in checkAuth', error)
    }
}