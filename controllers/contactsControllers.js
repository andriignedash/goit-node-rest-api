const Contact = require("../models/contact");

// GET /api/contacts
async function getAllContacts(req, res, next) {
  try {
    const contacts = await Contact.findAll();
    res.json(contacts);
  } catch (e) {
    next(e);
  }
}

// GET /api/contacts/:id
async function getContact(req, res, next) {
  try {
    const { id } = req.params;
    const contact = await Contact.findByPk(id);
    if (!contact) return res.status(404).json({ message: "Not found" });
    res.json(contact);
  } catch (e) {
    next(e);
  }
}

// POST /api/contacts
async function createContact(req, res, next) {
  try {
    const { name, email, phone, favorite } = req.body;
    const created = await Contact.create({ name, email, phone, favorite });
    res.status(201).json(created);
  } catch (e) {
    next(e);
  }
}

// PUT /api/contacts/:id
async function editContact(req, res, next) {
  try {
    const { id } = req.params;
    const contact = await Contact.findByPk(id);
    if (!contact) return res.status(404).json({ message: "Not found" });

    const { name, email, phone, favorite } = req.body;
    contact.name = name ?? contact.name;
    contact.email = email ?? contact.email;
    contact.phone = phone ?? contact.phone;
    if (typeof favorite !== "undefined") contact.favorite = favorite;

    await contact.save();
    res.json(contact);
  } catch (e) {
    next(e);
  }
}

// DELETE /api/contacts/:id
async function deleteContact(req, res, next) {
  try {
    const { id } = req.params;
    const contact = await Contact.findByPk(id);
    if (!contact) return res.status(404).json({ message: "Not found" });
    await contact.destroy();
    res.json({ message: "contact deleted" });
  } catch (e) {
    next(e);
  }
}

// PATCH /api/contacts/:id/favorite
async function updateStatusContact(req, res, next) {
  try {
    const { id } = req.params;
    const { favorite } = req.body;
    if (typeof favorite === "undefined") {
      return res.status(400).json({ message: "Missing field favorite" });
    }
    const contact = await Contact.findByPk(id);
    if (!contact) return res.status(404).json({ message: "Not found" });
    contact.favorite = Boolean(favorite);
    await contact.save();
    res.json(contact);
  } catch (e) {
    next(e);
  }
}

module.exports = {
  getAllContacts,
  getContact,
  createContact,
  editContact,
  deleteContact,
  updateStatusContact,
};
