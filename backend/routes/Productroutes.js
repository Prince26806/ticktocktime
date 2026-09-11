const express = require("express");
const router = express.Router();

const Product = require("../models/Product");

// ================================
// GET ALL PRODUCTS
// ================================
router.get("/", async (req, res) => {
    try {
        const products = await Product.find();

        res.json(products);

    } catch (error) {
        console.log("GET PRODUCTS ERROR:", error);

        res.status(500).json({
            message: "Error fetching products",
            error: error.message
        });
    }
});


// ================================
// GET PRODUCTS BY CATEGORY
// ================================
router.get("/category/:category", async (req, res) => {
    try {

        const category = req.params.category.trim();

        console.log("CATEGORY REQUEST:", category);

        const products = await Product.find({
            category: {
                $regex: new RegExp(`^${category}$`, "i")
            }
        });

        console.log("CATEGORY PRODUCTS:", products.length);

        res.status(200).json(products);

    } catch (error) {

        console.log("CATEGORY ERROR:", error);

        res.status(500).json({
            message: "Error fetching category products",
            error: error.message
        });
    }
});


// ================================
// POST - ADD PRODUCT
// ================================
router.post("/", async (req, res) => {
    try {

        const product = new Product(req.body);

        const savedProduct = await product.save();

        res.status(201).json({
            message: "Product added successfully",
            product: savedProduct
        });

    } catch (error) {

        console.log("ADD PRODUCT ERROR:", error);

        res.status(500).json({
            message: "Error adding product",
            error: error.message
        });
    }
});
router.get("/category/:category", async (req, res) => {
    try {
        const category = req.params.category;

        console.log("Requested category:", category);

        const products = await Product.find({
            category: {
                $regex: `^${category}$`,
                $options: "i"
            }
        });

        console.log("Products found:", products.length);

        res.json(products);

    } catch (error) {
        console.log("CATEGORY ERROR:", error);

        res.status(500).json({
            message: "Error fetching category products",
            error: error.message
        });
    }
});

// ================================
// PUT - UPDATE PRODUCT
// ================================
router.put("/:id", async (req, res) => {
    try {

        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product updated successfully",
            product: updatedProduct
        });

    } catch (error) {

        console.log("UPDATE ERROR:", error);

        res.status(500).json({
            message: "Error updating product",
            error: error.message
        });
    }
});


// ================================
// DELETE PRODUCT
// ================================
router.delete("/:id", async (req, res) => {
    try {

        const deletedProduct =
            await Product.findByIdAndDelete(req.params.id);

        if (!deletedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({
            message: "Product deleted successfully"
        });

    } catch (error) {

        console.log("DELETE ERROR:", error);

        res.status(500).json({
            message: "Error deleting product",
            error: error.message
        });
    }
});


module.exports = router;