import { Product } from "../models/Product.js";
import { asyncErrorHandler } from "../middleware/asyncErrorHandler.js";
import { User } from "../models/User.js";


// GET /products  List all products
export const getProducts = asyncErrorHandler(async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const products = await Product.find()
        .limit(limit)
        .skip(offset)
        .select("-__v -updatedAt");
    
    const totalItems = await Product.countDocuments();
    const totalPages = Math.ceil(totalItems / limit)
    res.status(200).json({
        success: true,
        date: products,
        totalItems,
        page,
        totalPages
    })

})

// GET /products/:id: Get single product by ID
export const getSingleProduct = asyncErrorHandler(async (req, res) => {
    const id = req.params.id;
    const product = await Product.findById(id).select("-__v");
    if (!product) return res.status(404).json({
        success: false,
        message: "product with the given id not found"
    });

    res.status(200).json({
        success: true,
        data: product
    })
})

// POST /products: Create new product
export const addProduct = asyncErrorHandler(async (req, res) => {
    const { name, description, quantity, price, unit, location, farmer } = req.body;
    const farmer_exists = await User.findById(farmer);
    if (!farmer_exists) return res.status(404).json({
        success: false,
        message: "Invalid farmerid, cannot add product"
    });

    const product = await Product.create({
        name,
        description,
        quantity,
        price,
        unit,
        location,
        farmer
    });
    res.status(201).json({
        success: true,
        message: "product added successfully",
        data: product
    })
});

// PATCH /products/:id
export const updateProduct = asyncErrorHandler(async (req, res) => {
    const id = req.params.id;
    

    const { name, description, quantity, price, unit, location, farmer } = req.body;
    const farmer_exists = await User.findById(farmer);
    if (farmer) {
        if (!farmer_exists) return res.status(404).json({
            success: false,
            message: "User not found"
        })
    }
    
    const existingProduct = await Product.findById(id);
    if (!existingProduct) return res.status(404).json({
        success: false,
        message: "Product with the given id not found"
    });

    const product = await Product.findByIdAndUpdate(id, {
        name: name || existingProduct.name,
        description: description || existingProduct.description,
        quantity: (quantity !== undefined) ? quantity : existingProduct.quantity,
        price: price || existingProduct.price,
        unit: unit || existingProduct.unit,
        location: location || existingProduct.location,
        farmer: farmer || existingProduct.farmer
    }, { new: true });
    
    if (!product) return res.status(404).json({
        success: false,
        message: "Product with the given id not found"
    });

    res.status(200).json({
        success: true,
        message: "Product updated successfully",
        data: product
    })

});

// DELETE product/:id
export const deleteProduct = asyncErrorHandler(async (req, res) => {
    const id = req.params.id;
    const product = await Product.findByIdAndDelete(id);
    if (!product) return res.status(404).json({
        success: true,
        message: "Product with the given ID not found"
    });

    res.sendStatus(204);
})