import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        lowercase: true,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    price: {
        type: Number,
        required: true,
        trim: true
    },
    quantity: {
        type: Number,
        required: true,
        validate: {
            validator: function (value) {
                return value >= 0
            },
            message: "Quantity cannot be less than 0"
        }
    },
    unit: {
        type: String,
        trim: true,
        required: true
    },
    location: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    farmer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, {timestamps: true});

const Product = mongoose.model("Product", productSchema);

export { Product };