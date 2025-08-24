const fs = require("fs/promises");
const path = require("path");
const crypto = require("crypto");

const contactsPath = path.resolve("db", "contacts.json");

async function readContacts() {
  const data = await fs.readFile(contactsPath, "utf-8");
  return JSON.parse(data);
}

async function writeContacts(contacts) {
  await fs.writeFile(contactsPath, JSON.stringify(contacts, null, 2), "utf-8");
}

async function listContacts() {
  return await readContacts();
}

async function getContactById(contactId) {
  const contacts = await readContacts();
  const contact = contacts.find((c) => String(c.id) === String(contactId));
  return contact || null;
}

async function removeContact(contactId) {
  const contacts = await readContacts();
  const idx = contacts.findIndex((c) => String(c.id) === String(contactId));
  if (idx === -1) return null;
  const [removed] = contacts.splice(idx, 1);
  await writeContacts(contacts);
  return removed;
}

async function addContact(name, email, phone) {
  const contacts = await readContacts();
  const newContact = {
    id: crypto.randomUUID(),
    name,
    email,
    phone,
  };
  contacts.push(newContact);
  await writeContacts(contacts);
  return newContact;
}

async function updateContact(contactId, data) {
  const contacts = await readContacts();
  const idx = contacts.findIndex((c) => String(c.id) === String(contactId));
  if (idx === -1) return null;

  const updated = { ...contacts[idx], ...data };
  contacts[idx] = updated;
  await writeContacts(contacts);
  return updated;
}

module.exports = {
  listContacts,
  getContactById,
  removeContact,
  addContact,
  updateContact,
};
