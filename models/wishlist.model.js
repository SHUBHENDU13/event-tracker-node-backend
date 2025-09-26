import { Schema, model } from 'mongoose';

const wishlistSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'user', required: true, unique: true },
  events: [{ type: Schema.Types.ObjectId, ref: 'event' }]
}, { timestamps: true });

export const Wishlist = model('wishlist', wishlistSchema);
export default Wishlist;
