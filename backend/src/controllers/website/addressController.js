import Address from "../../models/Address.js"

/**
 * 📍 Get all addresses of logged-in user
 */
export const getAddresses = async (req, res) => {
    const addresses = await Address.find({ user: req.user.id }).sort({ createdAt: -1 })
    res.json(addresses)
}

/**
 * ➕ Add new address
 */
export const addAddress = async (req, res) => {
    const {
        name,
        phone,
        addressLine,
        city,
        area,
        postalCode,
        country,
        isDefault
    } = req.body

    // if setting default → unset others
    if (isDefault) {
        await Address.updateMany(
            { user: req.user.id },
            { isDefault: false }
        )
    }

    const address = await Address.create({
        user: req.user.id,
        name,
        phone,
        addressLine,
        city,
        area,
        postalCode,
        country,
        isDefault: isDefault || false
    })

    res.status(201).json(address)
}

/**
 * ✏️ Update address
 */
export const updateAddress = async (req, res) => {
    const { id } = req.params
    const updateData = req.body

    if (updateData.isDefault) {
        await Address.updateMany(
            { user: req.user.id },
            { isDefault: false }
        )
    }

    const address = await Address.findOneAndUpdate(
        { _id: id, user: req.user.id },
        updateData,
        { new: true }
    )

    if (!address) {
        return res.status(404).json({ message: "Address not found" })
    }

    res.json(address)
}

/**
 * ❌ Delete address
 */
export const deleteAddress = async (req, res) => {
    const { id } = req.params

    const address = await Address.findOneAndDelete({
        _id: id,
        user: req.user.id
    })

    if (!address) {
        return res.status(404).json({ message: "Address not found" })
    }

    res.json({ message: "Address deleted" })
}

/**
 * ⭐ Set default address
 */
export const setDefaultAddress = async (req, res) => {
    const { id } = req.params

    await Address.updateMany(
        { user: req.user.id },
        { isDefault: false }
    )

    const address = await Address.findOneAndUpdate(
        { _id: id, user: req.user.id },
        { isDefault: true },
        { new: true }
    )

    res.json(address)
}
