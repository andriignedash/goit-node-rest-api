const express = require("express");
const {
  getAllContacts,
  getContact,
  deleteContact,
  createContact,
  editContact,
  updateStatusContact,
} = require("../controllers/contactsControllers");

const {
  createContactSchema,
  updateContactSchema,
  updateFavoriteSchema,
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

// PATCH /api/contacts/:id/favorite
router.patch(
  "/:id/favorite",
  validateBody(updateFavoriteSchema),
  updateStatusContact
);

module.exports = router;
