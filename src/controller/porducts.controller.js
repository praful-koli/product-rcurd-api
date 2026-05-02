const productModel = require("../models/product.model.js");

//#region //*============ create-product ========
const createProductController = async (req, res) => {
  try {
    let { name, price, description, category, stock } = req.body;
    if (!name || !price || !description || !category || !stock) {
      return res.status(400).json({
        message: "All filde required ...",
      });
    }

    let product = await productModel.create({
      name,
      price,
      description,
      category,
      stock,
    });

    res.status(201).json({
      message: "Product created...",
      product: product,
    });
  } catch (error) {
    return res.status(500).json({
      message: "server error....",
    });
  }
};

// #endregion //*=========== create-product =========

//#region //*========= get all product ========
const getAllProductController = async (req, res) => {
  try {
    let products = await productModel.find();
    return res.status(200).json({
      message: "Get Product successfuly...",
      products: products,
    });
  } catch (error) {
    return res.status(500).json({
      message: "server error ...",
    });
  }
};
//#endregion //*========= get all product ========

const getProductController = async (req, res) => {
  try {
    let { id } = req.params;

    let product = await productModel.findById(id);
    if (!product) {
      return res.status(404).json({
        message: "Product Not Found",
      });
    }
    return res.status(200).json({
      message: "product fetch sucessfuly..",
      product: product,
    });
  } catch (error) {
    return res.status(500).json({
      message: "server error",
    });
  }
};

const updateProductController = async (req, res) => {
  try {
    let { id } = req.params;
    let { name, price, description, category, stock } = req.body;

    if (!name || !price || !description || !category || !stock) {
      return res.status(400).json({
        message: "All filde required ...",
      });
    }

    let product = await productModel.findByIdAndUpdate(
      id,
      { name, price, description, category, stock },
      {
        new: true,
      },
    );

    return res.status(200).json({
      message: "product update sucessfuly..",
      product: product,
    });
  } catch (error) {
    return res.status(500).json({
      message: "server error",
    });
  }
};

const deleteProductController = async (req, res) => {
  try {
    let { id } = req.params;

    let product = await productModel.findByIdAndDelete(id);
    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }
    return res.status(200).json({
      message: "product delete sucessfuly..",
      product: product,
    });
  } catch (error) {
    return res.status(500).json({
      message: "server error",
    });
  }
};

module.exports = {
  createProductController,
  getAllProductController,
  getProductController,
  updateProductController,
  deleteProductController,
};
