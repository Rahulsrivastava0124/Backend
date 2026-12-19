const mongoose = require("mongoose");

// Site-wide settings (logo, contact details, social links). Single document.
const masterSchema = new mongoose.Schema(
  {
    logo: { type: String, default: "" },
    email: { type: String, trim: true, default: "" },
    address: {
      registeredOffice: { type: String, default: "" },
      marketingOffice: { type: String, default: "" },
    },
    rera: { type: String, default: "" },
    privyarApi: { type: String, default: "" },
    phone: { type: [String], default: [] },
    facebook: { type: String, default: "" },
    instagram: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    youtube: { type: String, default: "" },
  },
  { timestamps: true, collection: "masters" }
);

module.exports = mongoose.model("Master", masterSchema);
