const Product = require('../models/Product');
const Category = require('../models/Category');

const getProducts = async (req, res) => {
  try {
    const {
      search,
      category,
      brand,
      sportType,
      skillLevel,
      minPrice,
      maxPrice,
      rating,
      sort,
      isTrending,
      limit = 50,
      page = 1,
    } = req.query;

    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } },
        { sportType: { $regex: search, $options: 'i' } },
      ];
    }

    if (category) query.category = { $regex: new RegExp(`^${category}$`, 'i') };
    if (brand) query.brand = { $regex: new RegExp(`^${brand}$`, 'i') };
    if (sportType) query.sportType = { $regex: new RegExp(`^${sportType}$`, 'i') };
    if (skillLevel) query.skillLevel = skillLevel;
    if (isTrending === 'true') query.isTrending = true;

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    if (rating) {
      query.rating = { $gte: Number(rating) };
    }

    let sortOptions = { createdAt: -1 };
    if (sort === 'price_asc') sortOptions = { price: 1 };
    if (sort === 'price_desc') sortOptions = { price: -1 };
    if (sort === 'popularity') sortOptions = { reviewCount: -1, rating: -1 };
    if (sort === 'rating') sortOptions = { rating: -1 };

    const pageNum = Number(page);
    const limitNum = Number(limit);
    const skip = (pageNum - 1) * limitNum;

    const products = await Product.find(query).sort(sortOptions).skip(skip).limit(limitNum);
    const total = await Product.countDocuments(query);

    const brands = await Product.distinct('brand');
    const categories = await Product.distinct('category');
    const sports = await Product.distinct('sportType');

    res.json({
      products,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      total,
      filterOptions: { brands, categories, sports },
    });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching products' });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const relatedProducts = await Product.find({
      sportType: product.sportType,
      _id: { $ne: product._id },
    }).limit(4);

    res.json({ product, relatedProducts });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching product details' });
  }
};

const recommendGear = async (req, res) => {
  try {
    const { sport, skillLevel, budgetMin, budgetMax, productType } = req.body;

    const query = {};
    if (sport) query.sportType = { $regex: new RegExp(`^${sport}$`, 'i') };
    if (skillLevel && skillLevel !== 'All Levels') query.skillLevel = { $in: [skillLevel, 'All Levels'] };
    if (productType && productType !== 'All') query.productType = { $regex: new RegExp(`^${productType}$`, 'i') };

    if (budgetMin || budgetMax) {
      query.price = {};
      if (budgetMin) query.price.$gte = Number(budgetMin);
      if (budgetMax) query.price.$lte = Number(budgetMax);
    }

    const recommendations = await Product.find(query).sort({ rating: -1 }).limit(8);

    res.json({ recommendations, count: recommendations.length });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error generating gear recommendations' });
  }
};

const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error creating product' });
  }
};

const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error updating product' });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error deleting product' });
  }
};

const getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching categories' });
  }
};

module.exports = {
  getProducts,
  getProductById,
  recommendGear,
  createProduct,
  updateProduct,
  deleteProduct,
  getCategories,
};
