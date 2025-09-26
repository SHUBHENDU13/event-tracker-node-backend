import 'dotenv/config'
import {User} from '../models/user.model.js'
import jwt from 'jsonwebtoken'
import { randomBytes, createHmac } from 'node:crypto'

export const signupController = async (req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body;

        const existingUser = await User.findOne({
            email: { $regex: new RegExp(`^${email}$`, 'i') }
        })

        if(existingUser){
            return res.status(400).json({
                error: `User aleady signed up!`
            })
        }

        const salt = randomBytes(256).toString('hex');
        const hashedPassword = createHmac('sha256', salt)
                                .update(password)
                                .digest('hex');

        const user = await User.insertOne({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            salt
        })

        return res.status(201).json({
            status: 'success',
            data: { id: user._id }
        })
                
    } catch (error) {
        console.log(error);
    }
}

export const loginController = async (req, res) => {
    const { email, password } = req.body;

    const existingUser = await User.findOne({
        email: { $regex: new RegExp(`^${email}$`, 'i') }
    })

    if(!existingUser){
        return res.status(404).json({
            error: `User does not exist`
        })
    }

    const salt = existingUser.salt;
    const hashedPassword = existingUser.hashedPassword;
    const newHashedPassword = createHmac('sha256', salt).update(password).digest('hex');

    if(!hashedPassword === newHashedPassword){
        return res.status(400).json({
            error: `Password incorrect`
        })
    }

    const payload = {
        _id: existingUser._id,
        firstName: existingUser.firstName,
        lastName: existingUser.lastName,
        email
    }

    const token = jwt.sign(payload, process.env.JWT_SECRET);

    return res.status(200).json({
        status: 'success',
        token,
        data: {
            firstName: existingUser.firstName, 
            lastName: existingUser.lastName,
            email,
        }
    })
}