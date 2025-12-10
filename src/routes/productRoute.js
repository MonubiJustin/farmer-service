import express from "express";
import {
    getProducts,
    getSingleProduct,
    addProduct,
    deleteProduct,
    updateProduct
} from "../controllers/productsController.js"

const router = express.Router();

// retrieve all products
router.get("/", getProducts);

// retrieve single product
router.get("/:id", getSingleProduct);

// add product
router.post("/", addProduct);

// update product
router.patch("/:id", updateProduct);

// delete product
router.delete("/:id", deleteProduct);

export default router;