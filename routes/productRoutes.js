const express = require("express");

const router = express.Router();

const productController = require("../controllers/productController");

router.post("/", productController.addProduct);

router.get("/", productController.getAllProducts);

router.get("/search", productController.searchProduct);

router.get("/category", productController.categoryFilter);

router.get("/:id", productController.getProductById);

router.put("/:id", productController.updateProduct);

router.delete("/:id", productController.deleteProduct);

module.exports = router;