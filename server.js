
const express = require("express");

const app = express();

// Custom Middleware
function gadgetHubLogger(req, res, next) {

    console.log("GadgetHub API Request");

    console.log("Method:", req.method);

    console.log("URL:", req.url);

    next();

}

// Register Middleware
app.use(gadgetHubLogger);

// Serve static files(built-in middleware)
app.use(express.static("public"));


const products = [
    {
        id: 1,
        name: "Laptop",
        price: 800,
        image: "assets/laptop.png"
    },
    {
        id: 2,
        name: "Mouse",
        price: 30,
        image: "assets/mouse.png"
    },
    {
        id: 3,
        name: "Keyboard",
        price: 70,
        image: "assets/keyboard.png"
    },
    {
        id: 4,
        name: "Monitor",
        price: 250,
        image: "assets/monitor.png"
    },
    {
        id: 5,
        name: "Headphones",
        price: 90,
        image: "assets/headphone.png"
    }
];

app.get("/api/products", (req, res) => {

    res.json(products);

});


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});
