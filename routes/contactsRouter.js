const express = require("express");
const {
  getAllContacts,
  getContact,
  deleteContact,
  createContact,
  editContact,
} = require("../controllers/contactsControllers");

const {
  createContactSchema,
  updateContactSchema,
} = require("../schemas/contactsSchemas");
const validateBody = require("../helpers/validateBody");

const router = express.Router();

// GET /api/contacts
router.get("/", getAllContacts);

// GET /api/contacts/:id
router.get("/:id", getContact);

// DELETE /api/contacts/:id
router.delete("/:id", deleteContact);

// POST /api/contacts
router.post("/", validateBody(createContactSchema), createContact);

// PUT /api/contacts/:id
router.put("/:id", validateBody(updateContactSchema), editContact);

module.exports = router;
