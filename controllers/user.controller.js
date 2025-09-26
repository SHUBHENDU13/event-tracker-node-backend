import 'dotenv/config'
import { User } from '../models/user.model.js'

// get user details at app startup post jwt token validation
export const getUserDetails = async (req, res) => {

    try {
        const { email } = req.user;
        // console.log('email:  ', email);
    
        const userData = await User.findOne({
            email: { $regex: new RegExp(`^${email}$`, 'i') }
        },
        'firstName lastName email'
    )
        return res.status(200).json({ userData })
    } catch (error) {
        console.log(error);
    }

}
