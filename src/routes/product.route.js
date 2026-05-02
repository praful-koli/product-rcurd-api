const express = require('express')
const productRoute = express.Router()
const controller = require('../controller/porducts.controller')

/**
 * @route /api/product/create-product
 * @description create the product 
 */


productRoute.post('/create-product' , controller.createProductController )

/**
 * @route /api/product/all-products
 * @description get all product 
 */


productRoute.get('/all-products' , controller.getAllProductController)



/**
 * @route /api/product/get-product/:id
 * @description get one products by id
 */
productRoute.get('/get-product/:id' , controller.getProductController)


/**
 * @route /api/product/update-product/:id
 * @description update one products by id
 */
productRoute.put('/update-product/:id' , controller.updateProductController)

/**
 * @route /api/product/delete-product/:id
 * @description delete one products by id
 */
productRoute.delete('/delete-product/:id' , controller.deleteProductController)


module.exports = productRoute