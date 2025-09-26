import express from 'express'
import {Event} from '../models/event.model.js'
import {Wishlist} from '../models/wishlist.model.js'
import {authenticationMiddleware} from '../middlewares/auth.middleware.js'
import { getEvents } from '../controllers/event.controller.js';
import {addWishlistEvents, getWishlistEvents, removeWishlistEvents} from '../controllers/event.controller.js'

const router = express.Router();

router.get('/', getEvents)

router.post('/wishlist/add', authenticationMiddleware, addWishlistEvents)

router.post('/wishlist/remove', authenticationMiddleware, removeWishlistEvents)

router.get('/wishlist', authenticationMiddleware, getWishlistEvents)

export default router;