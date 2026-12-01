const express = require("express");
const router = express.Router();
const {
  createStatus,
  getStatuses,
  deleteStatus,
} = require("../controllers/statusController");

router.post("/", createStatus);
router.get("/", getStatuses);
router.delete("/:id", deleteStatus);

module.exports = router;