const { Router } = require('express');
const {
  getProducts,
  getProductById,
  recommendGear,
  createProduct,
  updateProduct,
  deleteProduct,
  getCategories,
} = require('../controllers/productController');
const { protect, authorize } = require('../middleware/auth');

const router = Router();

router.get('/', getProducts);
router.get('/categories', getCategories);
router.post('/recommend', recommendGear);
router.get('/:id', getProductById);
router.post('/', protect, authorize('ADMIN'), createProduct);
router.put('/:id', protect, authorize('ADMIN'), updateProduct);
router.delete('/:id', protect, authorize('ADMIN'), deleteProduct);

module.exports = router;
