const router = require("express").Router();
const auth = require("../middleware/auth");
const {
  createLink,
  getLinks,
  toggleLink,
  deleteLink
} = require("../controllers/linkController");

router.post("/", auth, createLink);
router.get("/", auth, getLinks);
router.patch("/:id", auth, toggleLink);
router.delete("/:id", auth, deleteLink);

module.exports = router;