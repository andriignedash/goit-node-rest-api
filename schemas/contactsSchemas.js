const Joi = require("joi");

const createContactSchema = Joi.object({
  name: Joi.string().trim().min(1).required(),
  email: Joi.string().trim().email().required(),
  phone: Joi.string().trim().min(3).required(),
});

const updateContactSchema = Joi.object({
  name: Joi.string().trim().min(1),
  email: Joi.string().trim().email(),
  phone: Joi.string().trim().min(3),
}).min(1);

module.exports = {
  createContactSchema,
  updateContactSchema,
};
