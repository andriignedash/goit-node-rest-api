const { Contact } = require("../db/models");

const getAllContacts = async (req, res, next) => {
  try {
    const { page, limit, favorite } = req.query;
    const where = { owner: req.user.id };
    if (favorite !== undefined) where.favorite = favorite === "true";
    const opts = { where };
    if (page && limit) {
      const p = parseInt(page, 10) || 1;
      const l = parseInt(limit, 10) || 20;
      opts.limit = l;
      opts.offset = (p - 1) * l;
    }
    const contacts = await Contact.findAll(opts);
    res.json(contacts);
  } catch (err) {
    next(err);
  }
};

const getContactById = async (req, res, next) => {
  try {
    const contact = await Contact.findOne({
      where: { id: req.params.id, owner: req.user.id },
    });
    if (!contact) return res.status(404).json({ message: "Not found" });
    res.json(contact);
  } catch (err) {
    next(err);
  }
};

const addContact = async (req, res, next) => {
  try {
    const contact = await Contact.create({ ...req.body, owner: req.user.id });
    res.status(201).json(contact);
  } catch (err) {
    next(err);
  }
};

const updateContact = async (req, res, next) => {
  try {
    const contact = await Contact.findOne({
      where: { id: req.params.id, owner: req.user.id },
    });
    if (!contact) return res.status(404).json({ message: "Not found" });
    await contact.update(req.body);
    res.json(contact);
  } catch (err) {
    next(err);
  }
};

const deleteContact = async (req, res, next) => {
  try {
    const contact = await Contact.findOne({
      where: { id: req.params.id, owner: req.user.id },
    });
    if (!contact) return res.status(404).json({ message: "Not found" });
    await contact.destroy();
    res.json({ message: "contact deleted" });
  } catch (err) {
    next(err);
  }
};

const updateStatusContact = async (req, res, next) => {
  try {
    if (!("favorite" in req.body))
      return res.status(400).json({ message: "missing field favorite" });
    const contact = await Contact.findOne({
      where: { id: req.params.id, owner: req.user.id },
    });
    if (!contact) return res.status(404).json({ message: "Not found" });
    await contact.update({ favorite: !!req.body.favorite });
    res.json(contact);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllContacts,
  getContactById,
  addContact,
  updateContact,
  deleteContact,
  updateStatusContact,
};
