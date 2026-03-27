const Joi = require('@hapi/joi');

const schema = Joi.object({
    id: Joi.string().hex().length(24).required()
});

module.exports = {
    schema
};