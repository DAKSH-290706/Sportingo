const { Router } = require('express');
const { getWishlist, toggleWishlist } = require('../controllers/cartWishlistController');
const { protect } = require('../middleware/auth');

const router = Router();

router.use(protect);
router.get('/', getWishlist);
router.post('/:productId', toggleWishlist);

module.exports = router;
