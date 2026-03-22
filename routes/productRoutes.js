const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/productController");
const upload = require("../middlewares/upload");

router.get("/", ctrl.index);
router.get("/product/:id", ctrl.detail);

router.get("/create", ctrl.createForm);
router.post("/create", upload.single("image"), ctrl.create);

router.get("/edit/:id", ctrl.editForm);
router.post("/edit/:id", upload.single("image"), ctrl.update);

router.post("/delete/:id", ctrl.delete);

module.exports = router;