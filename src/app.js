let express = require("express");

let app = express();

// middleware
app.use(express.json());

// require route
const productRoute = require("./routes/product.route.js");


//api
app.use("/api/products", productRoute);




module.exports = app;
