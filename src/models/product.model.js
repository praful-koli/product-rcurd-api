const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Product Name Required"],
  },

  price: {
    type: Number,
    required: [true, "Product price is required"],
    min: [0, "Price must be a postive number"],
  },
  description: {
    type: String,
    required: [true, "Product description is required"],
  },
  category: {
    type: String,
    required: [true, "Category is required"],
  },
  stock: {
    type: Number,
    required: [true, "Stock is required"],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const productModel = mongoose.model('products', productSchema)

module.exports = productModel
