const Product = require("../models/productModel");
const { v4: uuidv4 } = require("uuid");
const fs = require("fs");

exports.index = async (req, res) => {
  const data = await Product.getAll();
  res.render("index", { products: data.Items });
};

exports.detail = async (req, res) => {
  const data = await Product.getById(req.params.id);
  res.render("detail", { product: data.Item });
};

exports.createForm = (req, res) => {
  res.render("create");
};

exports.create = async (req, res) => {
  const product = {
    id: uuidv4(),
    name: req.body.name,
    price: Number(req.body.price),
    unit_in_stock: Number(req.body.unit_in_stock),
    url_image: req.file ? "/uploads/" + req.file.filename : "",
  };

  await Product.create(product);
  res.redirect("/");
};

exports.editForm = async (req, res) => {
  const data = await Product.getById(req.params.id);
  res.render("edit", { product: data.Item });
};

exports.update = async (req, res) => {
  const old = await Product.getById(req.params.id);

  let image = old.Item.url_image;

  if (req.file) {
    if (image && fs.existsSync("public" + image)) {
      fs.unlinkSync("public" + image);
    }
    image = "/uploads/" + req.file.filename;
  }

  const product = {
    id: req.params.id,
    name: req.body.name,
    price: Number(req.body.price),
    unit_in_stock: Number(req.body.unit_in_stock),
    url_image: image,
  };

  await Product.update(product);
  res.redirect("/");
};

exports.delete = async (req, res) => {
  const old = await Product.getById(req.params.id);

  if (old.Item.url_image) {
    const path = "public" + old.Item.url_image;
    if (fs.existsSync(path)) fs.unlinkSync(path);
  }

  await Product.delete(req.params.id);
  res.redirect("/");
};