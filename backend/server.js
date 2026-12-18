
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Room from "./model/room.model.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// 1. Add Room
app.post("/api/rooms", async (req, res) => {
    try {
        const room = new Room(req.body);
        await room.save();

        res.status(201).json({
            message: "Room added successfully",
            data: room
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to add room",
            error: error.message
        });
    }
});

// 2. Get All Rooms
app.get("/api/rooms", async (req, res) => {
    try {
        const rooms = await Room.find();

        res.status(200).json({
            count: rooms.length,
            data: rooms
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch rooms",
            error: error.message
        });
    }
});

// 3. Get Room By ID
app.get("/api/rooms/:id", async (req, res) => {
    try {
        const room = await Room.findById(req.params.id);

        if (!room) {
            return res.status(404).json({
                message: "Room not found"
            });
        }

        res.status(200).json({
            data: room
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch room",
            error: error.message
        });
    }
});

// 4. Update Room
app.put("/api/rooms/:id", async (req, res) => {
    try {
        const room = await Room.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!room) {
            return res.status(404).json({
                message: "Room not found"
            });
        }

        res.status(200).json({
            message: "Room updated successfully",
            data: room
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to update room",
            error: error.message
        });
    }
});

// 5. Delete Room
app.delete("/api/rooms/:id", async (req, res) => {
    try {
        const room = await Room.findByIdAndDelete(req.params.id);

        if (!room) {
            return res.status(404).json({
                message: "Room not found"
            });
        }

        res.status(200).json({
            message: "Room deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete room",
            error: error.message
        });
    }
});

// Start Server
const PORT = process.env.PORT || 3000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});
