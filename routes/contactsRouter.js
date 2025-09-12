const express = require("express");
const ctrl = require("../controllers/contactsControllers");
const auth = require("../middlewares/auth");

const router = express.Router();

router.use(auth);

router.get("/", ctrl.getAllContacts);
router.get("/:id", ctrl.getContactById);
router.post("/", ctrl.addContact);
router.put("/:id", ctrl.updateContact);
router.delete("/:id", ctrl.deleteContact);

module.exports = router;
