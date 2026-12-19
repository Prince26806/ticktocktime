require("dotenv").config();
console.log("JWT_SECRET loaded:", !!process.env.JWT_SECRET);
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");

const productRoutes = require("./routes/Productroutes");
const orderRoutes = require("./routes/orderRoutes");
const adminAuthRoutes = require("./routes/adminAuthRoutes");

const app = express();


// Middleware
app.use(cors());

app.use(cors({
    origin: "https://ticktocktime-eight.vercel.app",
    credentials: true
}));

app.use(express.json());



// MongoDB Connection
mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error);
    });


// Product Routes
app.use("/api/products", productRoutes);

app.use("/api/orders", orderRoutes);

app.use("/api/auth", authRoutes);
app.use("/api/admin/auth", adminAuthRoutes);


// Home
app.get("/", (req, res) => {
    res.send("Tick Tock Time Backend Running");
});


// Server
const PORT = process.env.PORT ||  5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});