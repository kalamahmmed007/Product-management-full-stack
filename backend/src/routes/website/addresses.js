// backend/src/routes/website/addresses.js

const express = require('express');
const router = express.Router();

// mock database or model import (replace with your real DB model)
let addresses = [
    { id: 1, userId: 101, street: '123 Main St', city: 'Dhaka', postalCode: '1200' },
    { id: 2, userId: 102, street: '456 Lake Rd', city: 'Chittagong', postalCode: '4000' },
];

// ==================== GET ALL ADDRESSES ====================
router.get('/', (req, res) => {
    res.json({
        success: true,
        data: addresses,
    });
});

// ==================== GET ADDRESS BY ID ====================
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const address = addresses.find(a => a.id === id);
    if (!address) {
        return res.status(404).json({ success: false, message: 'Address not found' });
    }
    res.json({ success: true, data: address });
});

// ==================== CREATE NEW ADDRESS ====================
router.post('/', (req, res) => {
    const { userId, street, city, postalCode } = req.body;
    const newAddress = {
        id: addresses.length + 1,
        userId,
        street,
        city,
        postalCode,
    };
    addresses.push(newAddress);
    res.status(201).json({ success: true, data: newAddress });
});

// ==================== UPDATE ADDRESS ====================
router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = addresses.findIndex(a => a.id === id);
    if (index === -1) {
        return res.status(404).json({ success: false, message: 'Address not found' });
    }
    const { street, city, postalCode } = req.body;
    addresses[index] = { ...addresses[index], street, city, postalCode };
    res.json({ success: true, data: addresses[index] });
});

// ==================== DELETE ADDRESS ====================
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = addresses.findIndex(a => a.id === id);
    if (index === -1) {
        return res.status(404).json({ success: false, message: 'Address not found' });
    }
    const deleted = addresses.splice(index, 1);
    res.json({ success: true, data: deleted[0] });
});

module.exports = router;

