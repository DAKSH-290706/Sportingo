const SportsFacility = require('../models/SportsFacility');

const getFacilities = async (req, res) => {
  try {
    const { city, sportType, minPrice, maxPrice, search, approvalStatus = 'APPROVED' } = req.query;

    const query = {};
    if (approvalStatus !== 'ALL') {
      query.approvalStatus = approvalStatus;
    }

    if (city) query.city = { $regex: new RegExp(`^${city}$`, 'i') };
    if (sportType) query.sportTypes = { $in: [new RegExp(`^${sportType}$`, 'i')] };

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { city: { $regex: search, $options: 'i' } },
        { address: { $regex: search, $options: 'i' } },
      ];
    }

    if (minPrice || maxPrice) {
      query.pricePerHour = {};
      if (minPrice) query.pricePerHour.$gte = Number(minPrice);
      if (maxPrice) query.pricePerHour.$lte = Number(maxPrice);
    }

    const facilities = await SportsFacility.find(query).sort({ rating: -1, createdAt: -1 });
    const cities = await SportsFacility.distinct('city');
    const sports = await SportsFacility.distinct('sportTypes');

    res.json({ facilities, filterOptions: { cities, sports } });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching sports facilities' });
  }
};

const getFacilityById = async (req, res) => {
  try {
    const facility = await SportsFacility.findById(req.params.id).populate('owner', 'name email phone');
    if (!facility) return res.status(404).json({ message: 'Sports facility not found' });
    res.json(facility);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching facility details' });
  }
};

const createFacility = async (req, res) => {
  try {
    const facilityData = {
      ...req.body,
      owner: req.user._id,
      approvalStatus: req.user.role === 'ADMIN' ? 'APPROVED' : 'PENDING',
    };

    const facility = await SportsFacility.create(facilityData);
    res.status(201).json(facility);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error creating sports facility' });
  }
};

const updateFacility = async (req, res) => {
  try {
    const facility = await SportsFacility.findById(req.params.id);
    if (!facility) return res.status(404).json({ message: 'Sports facility not found' });

    if (facility.owner.toString() !== req.user._id.toString() && req.user.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Not authorized to update this facility' });
    }

    const updated = await SportsFacility.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error updating facility' });
  }
};

const deleteFacility = async (req, res) => {
  try {
    const facility = await SportsFacility.findById(req.params.id);
    if (!facility) return res.status(404).json({ message: 'Sports facility not found' });

    if (facility.owner.toString() !== req.user._id.toString() && req.user.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Not authorized to delete this facility' });
    }

    await SportsFacility.findByIdAndDelete(req.params.id);
    res.json({ message: 'Facility deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error deleting facility' });
  }
};

const getOwnerFacilities = async (req, res) => {
  try {
    const facilities = await SportsFacility.find({ owner: req.user._id }).sort({ createdAt: -1 });
    res.json(facilities);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching owner facilities' });
  }
};

module.exports = {
  getFacilities,
  getFacilityById,
  createFacility,
  updateFacility,
  deleteFacility,
  getOwnerFacilities,
};
