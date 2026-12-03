const { Router } = require('express');
const {
  getFacilities,
  getFacilityById,
  createFacility,
  updateFacility,
  deleteFacility,
  getOwnerFacilities,
} = require('../controllers/facilityController');
const { protect, authorize } = require('../middleware/auth');

const router = Router();

router.get('/', getFacilities);
router.get('/owner/my-facilities', protect, authorize('FACILITY_OWNER', 'ADMIN'), getOwnerFacilities);
router.get('/:id', getFacilityById);
router.post('/', protect, authorize('FACILITY_OWNER', 'ADMIN'), createFacility);
router.put('/:id', protect, authorize('FACILITY_OWNER', 'ADMIN'), updateFacility);
router.delete('/:id', protect, authorize('FACILITY_OWNER', 'ADMIN'), deleteFacility);

module.exports = router;
