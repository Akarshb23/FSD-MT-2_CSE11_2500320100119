
import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
    {
        customerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Customer"
        },

        roomId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Room"
        },

        checkInDate: Date,
        checkOutDate: Date,
        numberOfGuests: Number,
        totalAmount: Number,

        bookingStatus: {
            type: String,
            enum: ["Confirmed", "Cancelled"],
            default: "Confirmed"
        },

        bookingDate: {
            type: Date,
            default: Date.now
        }
    }
);

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;
