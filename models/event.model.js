import { Schema, model } from 'mongoose'

const eventSchema = new Schema(
    {
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
        unique: true,
    },
    place: {
        type: String,
        required: true,
    },
    city: {
        type: String,
        required: true,
    },
    state: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    thumbnail: {
        type: String,
        required: true
    }
    },
    {timestamps: true}
)

export const Event = model('event', eventSchema);
export default Event;