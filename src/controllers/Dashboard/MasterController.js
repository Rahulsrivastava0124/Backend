const Master = require("../../models/Master");

// Get the single master entry; data is null until one is created.
exports.getMaster = async (req, res) => {
  try {
    const master = await Master.findOne();
    res.json({ success: true, data: master });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Create the master entry (only one may exist).
exports.addMaster = async (req, res) => {
  try {
    if (await Master.exists({})) {
      return res.status(409).json({
        success: false,
        message: "Master data already exists. Use the edit endpoint to update.",
      });
    }
    const master = await Master.create(req.body);
    res.status(201).json({ success: true, data: master });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// Update the master entry.
exports.editMaster = async (req, res) => {
  try {
    const master = await Master.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!master) {
      return res.status(404).json({ success: false, message: "Master data not found" });
    }
    res.json({ success: true, data: master });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};
