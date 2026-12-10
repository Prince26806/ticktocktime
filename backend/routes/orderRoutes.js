
const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const { protect } = require("../middleware/authMiddleware");

// =====================================
// CREATE ORDER
// =====================================

router.post("/", protect, async (req, res) => {
    try {
        const order = new Order({
            ...req.body,
            user: req.user.userId
        });

        const savedOrder = await order.save();

        res.status(201).json({
            message: "Order placed successfully",
            order: savedOrder
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Error creating order",
            error: error.message
        });
    }
});


// =====================================
// GET MY ORDERS - CUSTOMER
// =====================================

router.get("/my-orders", protect, async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user.userId
        }).sort({ createdAt: -1 });

        res.status(200).json(orders);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching your orders",
            error: error.message
        });
    }
});


// =====================================
// GET ALL ORDERS - ADMIN
// =====================================

router.get("/", async (req, res) => {
    try {
        const orders = await Order.find()
            .sort({ createdAt: -1 });

        res.json(orders);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching orders",
            error: error.message
        });
    }
});


// =====================================
// UPDATE ORDER STATUS
// =====================================

router.put("/:id", async (req, res) => {
    try {
        const updatedOrder = await Order.findByIdAndUpdate(
            req.params.id,
            {
                orderStatus: req.body.orderStatus
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedOrder) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.json(updatedOrder);

    } catch (error) {
        res.status(500).json({
            message: "Error updating order",
            error: error.message
        });
    }
});

module.exports = router;
