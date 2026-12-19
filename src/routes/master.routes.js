const express = require("express");
const router = express.Router();
const { getMaster, addMaster, editMaster } = require("../controllers/Dashboard/MasterController");

router.get("/master", getMaster);
router.post("/master", addMaster);
router.put("/master/:id", editMaster);

module.exports = router;
