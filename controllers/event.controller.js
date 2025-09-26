import express from 'express'
import {Event} from '../models/event.model.js'
import {Wishlist} from '../models/wishlist.model.js'
import {User} from '../models/user.model.js' // Add this import

// export const getEvents = async (req, res) => {
//     try {
//             let events = await Event.find()
        
//         return res.status(200).json({ status: 'success', events })
//     } catch (error) {
//         return res.status(500).json({
//             status: 'error',
//             message: 'Failed to fetch events',
//             error: error.message
//         });
//     }
// }
export const getEvents = async (req, res) => {
    try {

        const searchTerm = req.query.search;
        let events;
        if(searchTerm){
            events = await Event.find({
                $or: [
                    { name: { $regex: searchTerm, $options: 'i' } },
                    { description: { $regex: searchTerm, $options: 'i' } },
                    { artist: {$regex: searchTerm, $options: 'i'} }
                ]
            });
        } else{
            events = await Event.find()
        }
        
        return res.status(200).json({ status: 'success', events })
    } catch (error) {
        return res.status(500).json({
            status: 'error',
            message: 'Failed to fetch events',
            error: error.message
        });
    }
}

export const addWishlistEvents = async(req, res) => {
    try { 
        const { userId, eventId } = req.body;
        
        if(!userId || !eventId){
            return res.status(400).json({
                status: 'error',
                message: 'userId and eventId are required'
            })
        }

        const existingWishlist = await Wishlist.findOne({userId})
        if(existingWishlist){
            // Data exists - update the events array with new eventId
            if(!existingWishlist.events.includes(eventId)){
                existingWishlist.events.push(eventId);
                await existingWishlist.save();
            }
            // Step 2: Find wishlist for that userId
            const wishlist = await Wishlist.findOne({ userId });

            // Step 3: Find all events using the eventIds from wishlist
            const events = await Event.find({ _id: { $in: wishlist.events } });
            
            return res.status(200).json({
                status: 'success',
                message: 'Event added to wishlist',
                wishlist: existingWishlist,
                events
            }); 
        } else {
            // No data found - create new record in Wishlist collection
            const newWishlist = new Wishlist({
                userId,
                events: [eventId]
            });
            
            await newWishlist.save();

            // Step 2: Find wishlist for that userId
            const wishlist = await Wishlist.findOne({ userId });

            // Step 3: Find all events using the eventIds from wishlist
            const events = await Event.find({ _id: { $in: wishlist.events } });
            
            return res.status(201).json({
                status: 'success',
                message: 'New wishlist created with event',
                wishlist: newWishlist,
                events
            });
        }
    } catch (error) {
        return res.status(500).json({
            status: 'error',
            message: 'Internal server error',
            error: error.message
        });
    }
}

export const removeWishlistEvents = async (req, res) => {
    try {
        const { userId, eventId } = req.body;

        if(!userId || !eventId){
            return res.status(400).json({
                status: 'error',
                message: 'userId and eventId are required'
            })
        }

        const existingWishlist = await Wishlist.findOne({userId})
        existingWishlist.events = existingWishlist.events.filter(id => id.toString() !== eventId.toString())
        await existingWishlist.save();

        // Step 2: Find wishlist for that userId
        const wishlist = await Wishlist.findOne({ userId });
        if (!wishlist || !wishlist.events || wishlist.events.length === 0) {
            return res.status(200).json({
                status: 'success',
                message: 'No events in wishlist',
                wishlist: existingWishlist,
                events: []
            });
        }

        // Step 3: Find all events using the eventIds from wishlist
        const events = await Event.find({ _id: { $in: wishlist.events } });

        return res.status(200).json({
            status: 'success',
            message: 'Event removed from wishlist',
            wishlist: existingWishlist,
            events
        })
    } catch (error) {
        return res.status(500).json({
            status: 'error',
            message: 'Internal server error',
            error: error.message
        })
    }
}

export const getWishlistEvents = async (req, res) => {
    try {
        const { email } = req.query; // or req.params.email if using path parameter
        console.log('email from query: ', email);
        
        
        if (!email) {
            return res.status(400).json({
                status: 'error',
                message: 'Email is required'
            });
        }

        // Step 1: Find userId from Users collection using email
        const user = await User.findOne({ email: { $regex: new RegExp(`^${email}$`, 'i') } });
        if (!user) {
            return res.status(404).json({
                status: 'error',
                message: 'User not found'
            });
        }

        // Step 2: Find wishlist for that userId
        const wishlist = await Wishlist.findOne({ userId: user._id });
        if (!wishlist || !wishlist.events || wishlist.events.length === 0) {
            return res.status(200).json({
                status: 'success',
                message: 'No events in wishlist',
                events: []
            });
        }

        // Step 3: Find all events using the eventIds from wishlist
        const events = await Event.find({ _id: { $in: wishlist.events } });

        return res.status(200).json({
            status: 'success',
            events,
            count: events.length
        });

    } catch (error) {
        return res.status(500).json({
            status: 'error',
            message: 'Internal server error',
            error: error.message
        });
    }
};

