import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
    {
        roomNo: Number,
        roomType: String,
        priceperNight: Number,
        capacity: Number,
        amenities: String,
        status: String,
        createdAT: Date,
    }
);

const Room = mongoose.model("Room", roomSchema);

export default Room;