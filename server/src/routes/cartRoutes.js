const { Router } = require('express');
const { getCart, addToCart, updateCartItem, removeFromCart } = require('../controllers/cartWishlistController');
const { protect } = require('../middleware/auth');

const router = Router();

router.use(protect);
router.get('/', getCart);
router.post('/', addToCart);
router.put('/:itemId', updateCartItem);
router.delete('/:itemId', removeFromCart);

module.exports = router;
