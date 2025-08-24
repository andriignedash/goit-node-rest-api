const {
  listContacts,
  getContactById,
  removeContact,
  addContact,
  updateContact,
} = require("../services/contactsServices");
const HttpError = require("../helpers/HttpError");

async function getAllContacts(req, res, next) {
  try {
    const contacts = await listContacts();
    return res.status(200).json(contacts);
  } catch (err) {
    next(err);
  }
}

async function getContact(req, res, next) {
  try {
    const { id } = req.params;
    const contact = await getContactById(id);
    if (!contact) {
      return res.status(404).json({ message: "Not found" });
    }
    return res.status(200).json(contact);
  } catch (err) {
    next(err);
  }
}

async function deleteContact(req, res, next) {
  try {
    const { id } = req.params;
    const removed = await removeContact(id);
    if (!removed) {
      return res.status(404).json({ message: "Not found" });
    }
    return res.status(200).json(removed);
  } catch (err) {
    next(err);
  }
}

async function createContact(req, res, next) {
  try {
    const { name, email, phone } = req.body;
    const created = await addContact(name, email, phone);
    return res.status(201).json(created);
  } catch (err) {
    next(err);
  }
}

async function editContact(req, res, next) {
  try {
    const { id } = req.params;

    if (!req.body || Object.keys(req.body).length === 0) {
      return res
        .status(400)
        .json({ message: "Body must have at least one field" });
    }

    const updated = await updateContact(id, req.body);
    if (!updated) {
      return res.status(404).json({ message: "Not found" });
    }
    return res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllContacts,
  getContact,
  deleteContact,
  createContact,
  editContact,
};
