
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import Room from "./model/room.model.js";
import Customer from "./model/customer.model.js";
import Booking from "./model/booking.model.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());


// =====================================
// MODULE 1: ROOM MANAGEMENT
// =====================================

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


// =====================================
// MODULE 2: CUSTOMER MANAGEMENT
// =====================================

// 1. Register Customer
app.post("/api/customers", async (req, res) => {
    try {
        const customer = new Customer(req.body);
        await customer.save();

        res.status(201).json({
            message: "Customer registered successfully",
            data: customer
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to register customer",
            error: error.message
        });
    }
});


// 2. Get All Customers
app.get("/api/customers", async (req, res) => {
    try {
        const customers = await Customer.find();

        res.status(200).json({
            count: customers.length,
            data: customers
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch customers",
            error: error.message
        });
    }
});


// 3. Get Customer By ID
app.get("/api/customers/:id", async (req, res) => {
    try {
        const customer = await Customer.findById(req.params.id);

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(200).json({
            data: customer
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch customer",
            error: error.message
        });
    }
});


// 4. Update Customer
app.put("/api/customers/:id", async (req, res) => {
    try {
        const customer = await Customer.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(200).json({
            message: "Customer updated successfully",
            data: customer
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to update customer",
            error: error.message
        });
    }
});


// 5. Delete Customer
app.delete("/api/customers/:id", async (req, res) => {
    try {
        const customer = await Customer.findByIdAndDelete(req.params.id);

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(200).json({
            message: "Customer deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete customer",
            error: error.message
        });
    }
});


// =====================================
// MODULE 3: BOOKING MANAGEMENT
// =====================================

// 1. Create Booking
app.post("/api/bookings", async (req, res) => {
    try {
        const booking = new Booking(req.body);
        await booking.save();

        res.status(201).json({
            message: "Booking created successfully",
            data: booking
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to create booking",
            error: error.message
        });
    }
});


// 2. Get All Bookings
app.get("/api/bookings", async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("customerId")
            .populate("roomId");

        res.status(200).json({
            count: bookings.length,
            data: bookings
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch bookings",
            error: error.message
        });
    }
});


// 3. Get Booking By ID
app.get("/api/bookings/:id", async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate("customerId")
            .populate("roomId");

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        res.status(200).json({
            data: booking
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch booking",
            error: error.message
        });
    }
});


// 4. Get Bookings By Customer ID
app.get("/api/bookings/customer/:customerId", async (req, res) => {
    try {
        const bookings = await Booking.find({
            customerId: req.params.customerId
        })
        .populate("customerId")
        .populate("roomId");

        res.status(200).json({
            count: bookings.length,
            data: bookings
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch customer bookings",
            error: error.message
        });
    }
});


// 5. Cancel Booking
app.put("/api/bookings/:id/cancel", async (req, res) => {
    try {
        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { bookingStatus: "Cancelled" },
            { new: true, runValidators: true }
        );

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        res.status(200).json({
            message: "Booking cancelled successfully",
            data: booking
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to cancel booking",
            error: error.message
        });
    }
});


// =====================================
// START SERVER
// =====================================

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});
