const express = require("express")

const router = express.Router()

const productController = require("../controllers/productController")

router.post("/product/create", productController.createProduct)
router.get("/product/getall", productController.getAllProduct)
router.get("/product/getone/:id", productController.getSingleProduct)

router.put("/product/update/:id", productController.updateProduct)
router.delete("/product/delete/:id", productController.deleteProduct)





module.exports = router

