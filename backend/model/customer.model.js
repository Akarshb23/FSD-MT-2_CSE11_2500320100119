
import mongoose from "mongoose";

const customerSchema = new mongoose.Schema(
    {
        customerName: String,
        email: String,
        phone: String,
        address: String,
        idProofType: String,

        createdAt: {
            type: Date,
            default: Date.now
        }
    }
);

const Customer = mongoose.model("Customer", customerSchema);

export default Customer;
