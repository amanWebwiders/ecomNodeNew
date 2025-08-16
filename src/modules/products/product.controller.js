const productService = require('./product.service');

exports.create = async (req, res) => {
  try {
    const product = await productService.createProduct(req.body, req.user);
    res.json(product);
  } catch (err) {
    res.status(403).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const product = await productService.updateProduct(req.params.id, req.body, req.user);
    res.json(product);
  } catch (err) {
    res.status(403).json({ message: err.message });
  }
};

exports.delete = async (req, res) => {
  try {
    await productService.deleteProduct(req.params.id, req.user);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(403).json({ message: err.message });
  }
};

exports.list = async (req, res) => {
  try {
    const products = await productService.getProducts(req.user);
    res.json(products);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
