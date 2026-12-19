const express = require("express");
const dashboardRouter = express.Router();
const masterRoutes = require("./master.routes");

// Public site reads /dashboard/master
dashboardRouter.use(masterRoutes);

dashboardRouter.get("/home", (req, res) => {
  res.send("hello friend");
});


module.exports = dashboardRouter;
